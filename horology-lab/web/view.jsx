import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Recorder} from './recorder.js'
import {design} from '../cad/design.mjs'
import {download,decode,encode} from './archive.js'
import {changeMass,wind,fall} from '../dynamics/service.mjs'
import {create,run,nominal} from '../dynamics/clock.mjs'
import {withDisplay} from '../dynamics/assembly.mjs'
import {rad} from '../dynamics/train.mjs'
import {tuned} from '../dynamics/movement.mjs'
import {scene} from './scene.js'

const modes={lock:'잠금',chase:'충격면 접근',push:'동력 전달',drop:'자유 낙하',impulse:'충격면'}
let clock=create(), playing=false, rate=1, spread=false, support=true
let history=[],samples=[],camera,bench=null,worker=null
function capture(){
  history.push({...clock.s})
  if(history.length>500)history.shift()
}
let branches=[],actions=[],loadId=0,asset=design,motion=null
let recorder
function records(){
  if(!recorder||recorder.closed)recorder=new Recorder()
  return recorder
}
const tabId=crypto.randomUUID?.()??String(Date.now())
function snapshot(){return {clock,history,samples,support,actions}}
function project(){return {version:'M1.2',active:snapshot(),branches,design:asset,motion}}
function preserve(){branches.push(structuredClone(snapshot()))}
function save(){download('HL-G01.hlab',encode(project()))}
function restore(data){
  playing=false
  branches=data.branches
  asset=data.design??asset
  motion=data.motion??null
  ;({clock,history,samples,support,actions}=data.active)
}
async function openFile(file){
  const id=++loadId
  if(!file||file.size>16001000)throw Error()
  const data=decode(new Uint8Array(await file.arrayBuffer()))
  if(id!==loadId)return
  restore(data)
  return data.damaged?.length?'손상된 분기 제외 · '+data.damaged.join(', '):'복원 완료'
}
const parts=['GW-01 · A01','GW-02 · A02','GW-03 · A03','EW-01 · A04','AN-01 · A05','P01','표시계']
function App(){
  const host=useRef()
  const [english,language]=useState(false)
  const tr=(ko,en)=>english?en:ko
  const [frame,update]=useState(0)
  const redraw=()=>update(n=>n+1)
  const [draft,setDraft]=useState({mass:250,amplitude:3,bob:994,Q:2000,display:false})
  const [message,notify]=useState('')
  const [full,setFull]=useState(false)
  const [part,select]=useState(3)
  const [hidden,hide]=useState(false)
  const [speed,setSpeed]=useState(0)
  function sync(){
    const p=clock.p
    setDraft({mass:p.mass*1000,bob:p.bob*1000,amplitude:p.amplitude,Q:p.Q,display:!!p.display})
    redraw()
  }
  async function recover(){
    playing=false
    try{
      const key=sessionStorage.getItem('horology.owner')||localStorage.getItem('horology.last')
      const data=await records().request('restore',key)
      restore(data);sync();notify(data.previous?'이전 세대 복구 완료':'자동 저장 복원 완료')
    }catch{notify('복구 가능한 자동 저장이 없습니다.')}
  }
  function modify(action){
    playing=false
    const copy=structuredClone(clock)
    try{
      const record=action(copy)
      preserve();clock=copy
      actions=[...actions,record];history=[];capture()
      notify(record.type==='wind'?'래칫 '+record.count+'칸 · 입력 '+record.input.toPrecision(4)+' J · 상승 '+record.joules.toPrecision(4)+' J':'외부 일 '+record.joules.toPrecision(5)+' J');sync()
    }catch(e){notify(e.message)}
  }
  async function exportFile(type){
    try{
      if(type==='CAD')download('HL-G01-assembly.json',JSON.stringify(asset))
      else if(type==='CSV')download('HL-G01.csv',['time_s,angle_rad,escape_rad,locks,loss_J',...history.map(z=>[z.t,z.a,z.x,z.beats,z.loss].join(','))].join('\n'))
      else if(type==='JSON')download('HL-G01.json',JSON.stringify(project()))
      else download(parts[part].split(' ')[0]+'.'+type.toLowerCase(),await camera.exportPart(type))
    }catch(e){notify(e.message)}
  }
  function move(next=false){
    try{
      const limit=clock.s.beats+1
      for(let i=0;i<(next?500:1);i++){
        run(clock,.01,(name,s)=>{if(name==='lock')capture()},next?limit:Infinity)
        samples.push(clock.s.a/rad)
        if(samples.length>300)samples.shift()
        if(clock.s.stop||next&&clock.s.beats===limit)break
      }
      if(next&&clock.s.beats<limit&&!clock.s.stop)notify('5초 동안 잠금 없음')
      if(clock.s.stop)playing=false
    }catch(e){playing=false;notify(e.message)}
  }
  useEffect(()=>{
    camera=scene(host.current)
    const canvas=host.current.querySelector('canvas')
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();playing=false;notify('그래픽 복구 대기')})
    canvas.addEventListener('webglcontextrestored',()=>notify('그래픽 복원 완료'))
    let saving=false,previousStamp=''
    setInterval(async()=>{
      const stamp=[motion?.t,clock.s.step,actions.length,branches.length,support,clock.p.mass,clock.p.Q,clock.p.bob,loadId].join('/')
      if(bench||saving||(!clock.s.step&&!motion)||previousStamp===stamp)return
      saving=true
      try{
        const generation=loadId
        await records().request('autosave',tabId,{project:project()})
        if(generation!==loadId)return
        sessionStorage.setItem('horology.owner',tabId)
        localStorage.setItem('horology.last',tabId)
        previousStamp=stamp
      }catch{playing=false;notify('자동 저장 실패 · 파일로 저장하세요')}
      finally{saving=false}
    },5000)
    let prev=performance.now(),pending=0,wall=prev,sim=0
    function loop(now){
      if(document.hidden)playing=false
      if(playing){
        pending+=Math.min(now-prev,100)*rate
        while(pending>=10&&playing){move();pending-=10}
        redraw()
      }else pending=0
      if(now-wall>=1000){
        setSpeed(playing?Math.max(0,(clock.s.t-sim)*1000/(now-wall)):0)
        sim=clock.s.t;wall=now
      }
      prev=now
      camera.draw(bench?{s:bench,p:{...nominal,...tuned}}:clock,spread)
      requestAnimationFrame(loop)
    }
    document.addEventListener('visibilitychange',()=>{playing=false;redraw()})
    requestAnimationFrame(loop)
  },[])
  function closeBench(){
    worker?.terminate();worker=null;bench=null;notify('');redraw()
  }
  function inspect(resume=false){
    if(JSON.stringify(asset)!==JSON.stringify(design)){
      notify('다른 조립 버전입니다. 보관된 CAD를 내보낼 수 있습니다.');return
    }
    playing=false
    bench={...create().s}
    worker=new Worker('./bench.js')
    worker.onmessage=({data})=>{
      if(data.error)notify(data.error)
      else if(data.done){motion=data.model;notify('조립 시험 종료');redraw()}
      else {bench=data;redraw()}
    }
    worker.onerror=()=>{closeBench();notify('HTTP 서버에서 조립 시험을 열어 주세요')}
    worker.postMessage({parameters:tuned,resume:resume===true?motion:null})
  }
  function reset(){
    if(clock.s.step)preserve()
    actions=[];playing=false;history=[];samples=[];notify('')
    clock=create({...draft,mass:draft.mass/1000,bob:draft.bob/1000,
      inertias:draft.display?withDisplay(nominal.inertias):nominal.inertias})
    capture();redraw()
  }
  const s=bench??clock.s, p=bench?{...nominal,...tuned}:clock.p
  const disabled=!!bench||!support||!!s.stop
  return <><header><strong>Horology Lab</strong><button onClick={()=>language(!english)}>{english?'한국어':'EN'}</button><small>HL-G01　/　{tr('중력추식 진자시계','Gravity pendulum clock')}</small>
    <div style={{flex:1}}/><button disabled={!!bench} onClick={()=>{try{save()}catch(e){notify(e.message)}}}>{tr('기록 저장','Save')}</button>
    <label className="file">{tr('열기','Open')}<input disabled={!!bench} hidden type="file" accept=".hlab" onChange={async e=>{
      playing=false
      try{notify(await openFile(e.target.files[0]))
        const p=clock.p;setDraft({mass:p.mass*1000,bob:p.bob*1000,amplitude:p.amplitude,Q:p.Q,display:!!p.display})
      }catch{notify('호환되는 .hlab 파일을 확인하세요')}
      e.target.value='';redraw()
    }}/></label></header>
    <main><section><div className="stage" ref={host}/>
    <div className="flag">{p.mass*1000} g · {p.bob*1000} mm · {bench?'M3 조립 시험':p.display?'표시 부하 포함':'M1'}　/　{support?s.stop||(english?s.mode:modes[s.mode]):tr('축 지지 해제','Remove support')}</div>
    <div className="bar">
    <button className="primary" disabled={disabled} onClick={()=>{playing=!playing;redraw()}}>{playing?tr('일시정지','Pause'):tr('재생','Play')}</button>
    <button disabled={disabled} onClick={()=>{playing=false;move(true);redraw()}}>{tr('다음 비트','Next beat')}</button>
    <select aria-label="배속" defaultValue="1" onChange={e=>rate=+e.target.value}>{[.1,.5,1,5,20,100].map(n=><option key={n} value={n}>×{n}</option>)}</select>
    <button onClick={()=>{camera.view(!full);setFull(!full)}}>{full?tr('윤열','Train'):tr('진자 전체','Full view')}</button>
    <button onClick={()=>{spread=!spread;redraw()}}>{spread?tr('조립 보기','Assemble'):tr('분해 보기','Explode')}</button>
    </div></section>
    <aside><small>{tr('시뮬레이션 경과','Elapsed time')}</small><time>{s.t.toFixed(3)} s</time>
    <label>{tr('교대 잠금','Locks')} <b>{s.beats}회</b></label>
    <label>{tr('표시 오차','Time error')} <b>{(s.x/(6*rad)-s.t).toFixed(3)} s</b></label>
    <label>{bench?tr('순간 각도','Angle'):tr('최근 반진폭','Peak angle')} <b>{(bench?s.a/rad:s.peak).toFixed(4)}°</b></label>
    <label>{tr('추 하강','Fall')} <b>{((s.fall??fall(s))*1000).toFixed(4)} mm</b></label>
    {!bench&&<><h2>{tr('진자 각도　±3.5°','Pendulum angle ±3.5°')}</h2>
    <svg viewBox="0 0 300 82"><path d="M0 41H300" stroke="#43524f"/>
    <polyline points={samples.map((a,i)=>(300-samples.length+i)+','+(41-a*11)).join(' ')} fill="none" stroke="#edc280" strokeWidth="2"/></svg>
    <div className="row"><small>{tr('최근 잠금 기록','Recent locks')}</small>
    <button disabled={history.length<2} onClick={()=>{
      playing=false
      preserve()
      if(history.at(-1).t>=s.t-1e-8)history.pop()
      clock.s={...history.at(-1)};samples=[];redraw()
    }}>{tr('이전 잠금 복원','Previous lock')}</button></div>
    </>}
    <hr/><button disabled={!support} onClick={bench?closeBench:inspect}>{bench?tr('M1 실험으로 복귀','Return to M1'):tr('M3 조립 시험 · 12초','M3 test · 12 s')}</button>
    {!bench&&motion?.a&&!motion.stop&&<button onClick={()=>inspect(true)}>M3 {motion.t.toFixed(1)} s에서 이어가기</button>}
    {bench&&<p>250 g · 3° · Q 998.35 · 윤열 유격과 포크 간극 각각 0.05 mm · 바늘 부하 포함<br/>최소 포착 여유 {Number.isFinite(s.margin)?s.margin.toFixed(4)+'°':'측정 중'}</p>}
    <output>{message}</output>{!bench&&<>
    <details><summary>{tr('실험 기록 · 부품 · 내보내기','Records · Parts · Export')}</summary>
    <p>실제 배속 ×{speed.toFixed(2)} · 탈진차 {(s.x/rad).toFixed(2)}°<br/>손실 {(s.loss*1e6).toFixed(2)} μJ · 공급 전력 {(p.mass*9.81*.0098*s.w/480*1e6).toFixed(3)} μW</p>
    <button onClick={recover}>{tr('자동 저장 복원','Restore autosave')}</button>
    <select aria-label="실험 분기" value="" onChange={e=>{
      const i=+e.target.value
      const data=branches[i];branches[i]=structuredClone(snapshot())
      restore({active:data,branches});sync()
    }}><option value="" disabled>분기 {branches.length}개</option>
    {branches.map((b,i)=><option key={i} value={i}>{i+1} · {b.clock.p.mass*1000}g · {b.clock.s.t.toFixed(3)}s</option>)}</select>
    <label>부품 <select value={part} onChange={e=>{
      camera.hide(false);hide(false);select(+e.target.value);camera.select(+e.target.value)
    }}>{parts.map((name,i)=><option key={name} value={i}>{name}</option>)}</select></label>
    {part===3&&<p>EW-01 · 황동 · 30치<br/>회전축 A04 · 외경 60 mm</p>}
    <label><input type="checkbox" checked={hidden} onChange={e=>{hide(e.target.checked);camera.hide(e.target.checked)}}/>{tr('선택 숨김','Hide selection')}</label>
    <label><input type="checkbox" onChange={e=>camera.section(e.target.checked)}/>{tr('중심 단면','Cross section')}</label>
    <div className="row">{['CSV','JSON','PNG','STL','GLB','CAD'].map(t=><button key={t} onClick={()=>exportFile(t)}>{t}</button>)}</div>
    </details>
    <hr/><h2>{tr('새 실험','New experiment')}</h2>
    {[['mass',tr('동력추','Weight'),'g',100,2000,50],['amplitude',tr('초기 반진폭','Initial angle'),'°',1,3.5,.1],['bob',tr('진자추 중심','Bob distance'),'mm',980,1020,1],['Q',tr('품질 계수','Quality factor'),'',1000,4000,100]].map(([key,title,unit,min,max,step])=>
      <label key={key}>{title}<b>{draft[key]} {unit}</b><input type="number" aria-label={title} min={min} max={max} step={step} key={draft[key]} defaultValue={draft[key]} onKeyDown={e=>{
      if(e.key==='Escape')e.target.value=draft[key]
      if(['Enter','Escape'].includes(e.key))e.target.blur()
    }} onBlur={e=>{
      if(e.target.value!==''&&e.target.checkValidity())setDraft({...draft,[key]:+e.target.value})
      else e.target.value=draft[key]
    }}/><input type="range" min={min} max={max} step={step} value={draft[key]} onChange={e=>setDraft({...draft,[key]:+e.target.value})}/></label>)}
    <label><input type="checkbox" checked={draft.display} onChange={e=>setDraft({...draft,display:e.target.checked})}/> {tr('바늘 관성 부하','Hand inertia')}</label>
    <div className="row"><button disabled={!support} onClick={()=>modify(c=>changeMass(c,draft.mass/1000))}>{tr('질량만 분기','Branch mass')}</button>
    <button disabled={!support} onClick={()=>modify(c=>wind(c))}>{tr('감기 · 최대 1회전','Wind up to 1 turn')}</button></div>
    <div className="row"><button className="primary" onClick={reset}>{tr('조건 적용 · 초기화','Apply and restart')}</button>
    <button onClick={()=>{playing=false;support=!support;redraw()}}>{support?tr('축 지지 해제','Remove support'):tr('지지 복구','Restore support')}</button></div>
    </>}<p>{tr('드래그로 회전하고 휠로 확대합니다. 잠금 복원과 질량 변경 시 원래 실험은 분기로 보관합니다.','Drag to orbit, scroll to zoom. Rewinding or changing mass keeps the original branch.')}</p>
    </aside></main></>
}
capture()
createRoot(document.getElementById('app')).render(<App/>)
