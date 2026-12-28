import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {zipSync,unzipSync,strToU8,strFromU8} from 'fflate'
import {create,run,nominal} from '../dynamics/clock.mjs'
import {withDisplay} from '../dynamics/assembly.mjs'
import {rad} from '../dynamics/train.mjs'
import {scene} from './scene.js'

const modes={lock:'잠금',chase:'충격면 접근',push:'동력 전달',drop:'자유 낙하',impulse:'충격면'}
let clock=create(), playing=false, rate=1, spread=false, support=true
let history=[],samples=[],camera,bench=null,worker=null
function capture(){
  history.push({...clock.s})
  if(history.length>500)history.shift()
}
function save(){
  const bytes=zipSync({'project.json':strToU8(JSON.stringify({version:'M1.1',clock,history,samples,support}))})
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([bytes]));link.download='HL-G01.hlab';link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
async function openFile(file){
  if(!file||file.size>2000000)throw Error()
  const files=unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:f=>f.name==='project.json'&&f.originalSize<2000000})
  const data=JSON.parse(strFromU8(files['project.json']))
  if(data.version!=='M1.1'||data.history.length>500||data.samples.length>300)throw Error()
  const {p,s}=data.clock
  create(p)
  if(![.001].includes(p.dt)||p.tol!==undefined||p.inertias.some(x=>x<1e-7)||p.Q<100||p.bob<.9||p.bob>1.1||p.mass>2)throw Error()
  for(const z of [s,...data.history]){
    if(![z.a,z.v,z.x,z.w,z.t,z.step,z.loss,z.beats,z.work,z.peak].every(Number.isFinite)||
      !Object.hasOwn(modes,z.mode)||![1,-1].includes(z.side)||typeof z.stop!=='string'||
      z.t<0||z.t>1e6||Math.abs(z.a)>.07||Math.abs(z.v)>1||Math.abs(z.w)>100||z.x<0)throw Error()
    if(z.minimum===null)z.minimum=Infinity
  }
  if(!data.samples.every(Number.isFinite))throw Error()
  clock=data.clock;history=data.history;samples=data.samples;support=data.support===true
}
function App(){
  const host=useRef()
  const [frame,update]=useState(0)
  const redraw=()=>update(n=>n+1)
  const [draft,setDraft]=useState({mass:250,amplitude:3,bob:994,Q:2000,display:false})
  const [message,notify]=useState('')
  const [full,setFull]=useState(false)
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
    let prev=performance.now(),pending=0
    function loop(now){
      if(document.hidden)playing=false
      if(playing){
        pending+=Math.min(now-prev,100)*rate
        while(pending>=10&&playing){move();pending-=10}
        redraw()
      }else pending=0
      prev=now
      camera.draw(bench?{s:bench,p:nominal}:clock,spread)
      requestAnimationFrame(loop)
    }
    document.addEventListener('visibilitychange',()=>{playing=false;redraw()})
    requestAnimationFrame(loop)
  },[])
  function closeBench(){
    worker?.terminate();worker=null;bench=null;notify('');redraw()
  }
  function inspect(){
    playing=false
    bench={...create().s}
    worker=new Worker('./bench.js')
    worker.onmessage=({data})=>{
      if(data.error)notify(data.error)
      else if(data.done)notify('조립 시험 종료')
      else {bench=data;redraw()}
    }
    worker.onerror=()=>{closeBench();notify('HTTP 서버에서 조립 시험을 열어 주세요')}
    worker.postMessage({backlash:.00005,fork:.00005,display:true})
  }
  function reset(){
    playing=false;history=[];samples=[];notify('')
    clock=create({...draft,mass:draft.mass/1000,bob:draft.bob/1000,
      inertias:draft.display?withDisplay(nominal.inertias):nominal.inertias})
    capture();redraw()
  }
  const s=bench??clock.s, p=bench?nominal:clock.p
  const disabled=!!bench||!support||!!s.stop
  return <><header><strong>Horology Lab</strong><small>HL-G01　/　중력추식 진자시계</small>
    <div style={{flex:1}}/><button disabled={!!bench} onClick={save}>기록 저장</button>
    <label className="file">열기<input disabled={!!bench} hidden type="file" accept=".hlab" onChange={async e=>{
      playing=false
      try{await openFile(e.target.files[0]);notify('복원 완료')
        const p=clock.p;setDraft({mass:p.mass*1000,bob:p.bob*1000,amplitude:p.amplitude,Q:p.Q,display:!!p.display})
      }catch{notify('호환되는 .hlab 파일을 확인하세요')}
      e.target.value='';redraw()
    }}/></label></header>
    <main><section><div className="stage" ref={host}/>
    <div className="flag">{p.mass*1000} g · {p.bob*1000} mm · {bench?'M3 조립 시험':p.display?'표시 부하 포함':'M1'}　/　{support?s.stop||modes[s.mode]:'축 지지 해제'}</div>
    <div className="bar">
    <button className="primary" disabled={disabled} onClick={()=>{playing=!playing;redraw()}}>{playing?'일시정지':'재생'}</button>
    <button disabled={disabled} onClick={()=>{playing=false;move(true);redraw()}}>다음 비트</button>
    <select aria-label="배속" defaultValue="1" onChange={e=>rate=+e.target.value}>{[.1,.5,1,5,20,100].map(n=><option key={n} value={n}>×{n}</option>)}</select>
    <button onClick={()=>{camera.view(!full);setFull(!full)}}>{full?'윤열':'진자 전체'}</button>
    <button onClick={()=>{spread=!spread;redraw()}}>{spread?'조립 보기':'분해 보기'}</button>
    </div></section>
    <aside><small>시뮬레이션 경과</small><time>{s.t.toFixed(3)} s</time>
    <label>교대 잠금 <b>{s.beats}회</b></label>
    <label>표시 오차 <b>{(s.x/(6*rad)-s.t).toFixed(3)} s</b></label>
    <label>{bench?'순간 각도':'최근 반진폭'} <b>{(bench?s.a/rad:s.peak).toFixed(4)}°</b></label>
    <label>추 하강 <b>{((s.fall??s.x*.0098/480)*1000).toFixed(4)} mm</b></label>
    {!bench&&<><h2>진자 각도　±3.5°</h2>
    <svg viewBox="0 0 300 82"><path d="M0 41H300" stroke="#43524f"/>
    <polyline points={samples.map((a,i)=>(300-samples.length+i)+','+(41-a*11)).join(' ')} fill="none" stroke="#edc280" strokeWidth="2"/></svg>
    <div className="row"><small>최근 잠금 기록</small>
    <button disabled={history.length<2} onClick={()=>{
      playing=false
      if(history.at(-1).t>=s.t-1e-8)history.pop()
      clock.s={...history.at(-1)};samples=[];redraw()
    }}>이전 잠금 복원</button></div>
    </>}
    <hr/><button disabled={!support} onClick={bench?closeBench:inspect}>{bench?'M1 실험으로 복귀':'M3 조립 시험 · 12초'}</button>
    {bench&&<p>250 g · 3° · 윤열 유격과 포크 간극 각각 0.05 mm · 바늘 부하 포함<br/>최소 포착 여유 {Number.isFinite(s.margin)?s.margin.toFixed(4)+'°':'측정 중'}</p>}
    <output>{message}</output>{!bench&&<>
    <hr/><h2>새 실험</h2>
    {[['mass','동력추','g',100,2000,50],['amplitude','초기 반진폭','°',1,3.5,.1],['bob','진자추 중심','mm',980,1020,1],['Q','품질 계수','',1000,4000,100]].map(([key,title,unit,min,max,step])=>
      <label key={key}>{title}<b>{draft[key]} {unit}</b><input type="range" min={min} max={max} step={step} value={draft[key]} onChange={e=>setDraft({...draft,[key]:+e.target.value})}/></label>)}
    <label><input type="checkbox" checked={draft.display} onChange={e=>setDraft({...draft,display:e.target.checked})}/> 바늘 관성 부하</label>
    <div className="row"><button className="primary" onClick={reset}>조건 적용 · 초기화</button>
    <button onClick={()=>{playing=false;support=!support;redraw()}}>{support?'축 지지 해제':'지지 복구'}</button></div>
    </>}<p>드래그로 회전하고 휠로 확대합니다. 기어와 바늘은 관찰용 형상입니다. 복원 후 진행하면 이후 기록을 대체합니다.</p>
    </aside></main></>
}
capture()
createRoot(document.getElementById('app')).render(<App/>)
