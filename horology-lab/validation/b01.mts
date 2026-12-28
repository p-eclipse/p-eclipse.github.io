import { advance, energy, locate } from '../dynamics/pendulum.mts'
import { writeFileSync } from 'node:fs'

const g = 9.81
const length = g / Math.PI ** 2
const inertia = 0.2 * length ** 2
const gravityTorque = 0.2 * g * length
const Q = 2000
const delta = Math.PI / Math.sqrt(Q ** 2 - 0.25)
const steps = [0.001, 0.0005, 0.00025, 0.00025]

function period(angle: number) {
  let a = 1
  let b = Math.cos(angle / 2)
  for (let i = 0; i < 8; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]
  return 2 * Math.PI * Math.sqrt(length / g) / a
}

function run(degrees: number, level: number, damped: boolean) {
  const angle = degrees * Math.PI / 180
  const dt = steps[level]
  const tol = level === 3 ? 1e-9 : 1e-8
  const m = { inertia, gravityTorque, damping: damped ? inertia * Math.PI / Q : 0 }
  let state = { angle, speed: 0 }
  const initial = energy(m, state)
  const centers: number[] = []
  const peaks = [angle]
  const events: string[] = []
  let loss = 0, maxError = 0, worstTime = 0, maxBalance = 0
  const cycles = damped ? 100 : 1000
  for (let tick = 0; peaks.length <= cycles; tick++) {
    if (tick * dt > 2.1 * cycles) throw new Error('Missing peak')
    let elapsed = dt
    let next = advance(m, state, dt)
    const field = state.angle !== 0 && state.angle * next.angle <= 0 ? 'angle' :
      state.speed !== 0 && state.speed * next.speed <= 0 ? 'speed' : null
    if (field) {
      const root = locate(m, state, dt, field, tol, (field === 'angle' ? tol : 10 * tol) / length)
      elapsed = root.elapsed
      next = root.state
      const direction = field === 'angle' ? next.speed : next.angle
      events.push(field + Math.sign(direction))
      if (field === 'angle' && next.speed < 0) centers.push(tick * dt + elapsed)
      if (field === 'speed' && next.angle > 0) peaks.push(next.angle)
    }
    let offset = 0
    for (;;) {
      loss += m.damping * ((next.speed + state.speed) / 2) ** 2 * elapsed
      state = next
      const change = energy(m, state) - initial
      maxBalance = Math.max(maxBalance, Math.abs(change + loss) / initial)
      if (Math.abs(change) / initial > maxError) {
        maxError = Math.abs(change) / initial
        worstTime = tick * dt + offset + elapsed
      }
      if (offset > 0 || elapsed === dt || peaks.length > cycles) break
      offset = elapsed
      elapsed = dt - offset
      next = advance(m, state, elapsed)
    }
  }
  const reference = period(angle)
  const count = damped ? 99 : 100
  const mean = (centers[count] - centers[0]) / count
  const errors = centers.slice(1, count + 1).map((t, i) => Math.abs((t - centers[i]) / reference - 1) * 1e6)
  const decrements = peaks.slice(1).map((p, i) => Math.log(peaks[i] / p))
  const measured = Math.log(angle / peaks[cycles]) / cycles
  const ordered = events.join('') === 'angle-1speed-1angle1speed1'.repeat(cycles)
  const ppm = Math.abs(mean / reference - 1) * 1e6
  const deviation = Math.abs(measured / delta - 1) * 100
  const pass = ordered && Number.isFinite(maxBalance) &&
    (damped ? deviation <= 0.5 : ppm <= 10 && maxError <= 1e-4)
  return { degrees, level: level + 1, dt, cycles, ordered, mean, maxBalance, pass,
    ...(damped ? { measured, deviation, loss, decrements, ratio: peaks[cycles] / angle } :
      { reference, ppm, firstOffset: centers[0] - reference / 4, worstPeriod: Math.max(...errors), maxError, worstTime }) }
}

const rows: string[] = []
const comparisons: string[] = []
const results = []
let success = true
for (const degrees of [0.1, 2, 5, 0]) {
  const group = steps.map((_, i) => run(degrees || 0.1, i, degrees === 0))
  results.push(...group)
  for (const r of group) {
    success &&= r.pass
    const data = 'ppm' in r
      ? [r.mean.toFixed(12), r.ppm.toFixed(6), r.worstPeriod.toFixed(6), (100 * r.maxError).toExponential(5), r.worstTime.toFixed(6)]
      : [r.measured.toFixed(12), r.deviation.toExponential(5), r.ratio.toFixed(10), r.loss.toExponential(6), r.maxBalance.toExponential(5)]
    rows.push('| ' + [r.degrees, 'S' + r.level, ...data, r.pass ? '통과' : '실패'].join(' | ') + ' |')
  }
  for (const i of [1, 2]) {
    const diff = Math.abs(group[i].mean / group[i+1].mean - 1) * 1e6
    success &&= diff <= 10
    comparisons.push(diff.toFixed(6))
  }
}
const report = [
  '# B01 · 자유 진자 M0 검증 결과',
  '', '종합 판정 **' + (success ? '통과' : '실패') + '** · Node ' + process.version + ' · ' + process.platform + ' ' + process.arch,
  '', 'horology-lab에서 Node.js 24 이상으로 `node validation/b01.mts`를 실행하면 이 보고서를 갱신한다. 실패 시 종료 코드는 1이다. `--details`를 붙이면 첫 중심 통과 시각 오차(s)와 주기별 로그 감소량을 포함한 JSON을 표준 출력으로 보낸다.',
  '', '입력은 [D10](D10-v0.1.md)의 200 g 점질량, g=9.81 m/s², L=g/π², 정지 출발이다. 암시적 중점법과 사건 구간 재적분을 사용했다. S1~S4 최대 간격은 1, 0.5, 0.25, 0.25 ms다. S4에서 사건 시간과 위치·속도 허용치를 1/10로 줄였다. 중점 속도 방정식의 절대 잔차 한계는 전 조건 2×10⁻¹⁶ rad/s다.',
  '', '## V01 주기와 V02 에너지',
  '', '같은 무감쇠 실행에서 음의 방향 중심 통과 101회로 첫 100주기를 평가하고 1,000왕복까지 모든 확정 스텝과 사건의 에너지를 확인했다. 진폭별 AGM 이론 주기 대비 평균 오차 한계는 10 ppm, 초기 에너지 대비 최대 편차 한계는 0.01%다.',
  '', '| 진폭 ° | 조건 | 평균 주기 s | 평균 오차 ppm | 최대 단일 주기 오차 ppm | 최대 에너지 편차 % | 발생 시각 s | 판정 |',
  '|---:|---|---:|---:|---:|---:|---:|---|', ...rows.slice(0,12),
  '', '## V03 점성감쇠',
  '', 'Q=2000에서 양의 극점 100왕복을 비교했다. 이론 로그 감소량은 ' + delta.toFixed(12) + ', 상대오차 한계는 0.5%다. 손실은 중점 각속도로 적분했고 최대 수지 잔차는 초기 에너지로 나눴다.',
  '', '| 진폭 ° | 조건 | 평균 로그 감소량 | 상대오차 % | 최종/초기 진폭 | 손실 J | 최대 수지 잔차 비율 | 판정 |',
  '|---:|---|---:|---:|---:|---:|---:|---|', ...rows.slice(12),
  '', '## 수렴과 사건 순서',
  '', '주기 차이는 정밀한 쪽을 기준으로 계산했다. 감쇠 조건은 음의 방향 중심 통과 100개 사이의 99주기를 사용했다. 한계는 10 ppm이다.',
  '', '| 조건 | S2↔S3 ppm | S3↔S4 ppm |', '|---|---:|---:|',
  ...['0.1°','2°','5°','0.1° 감쇠'].map((name,i) => '| ' + name + ' | ' + comparisons.slice(i*2,i*2+2).join(' | ') + ' |'),
  '', '매 왕복의 사건 순서(하향 중심 통과, 음의 극점, 상향 중심 통과, 양의 극점) 검사 결과는 ' + (results.every(r => r.ordered) ? '전 조건 일치' : '불일치') + '다. M0는 접촉 전달 일 비교 대상에서 제외한다. D08/A01 중 M0 무화면 실행 범위를 확인했다.', ''
].join('\n')
writeFileSync(new URL('../B01-results.md', import.meta.url), report)
console.log(process.argv.includes('--details') ? JSON.stringify(results) : report)
if (!success) process.exitCode = 1
