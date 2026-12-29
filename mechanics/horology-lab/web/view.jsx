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
import {scene,catalog,categories} from './scene.js'

const modes={lock:'잠금',chase:'충격면 접근',push:'동력 전달',drop:'자유 낙하',impulse:'충격면'}
let clock=create(), playing=false, rate=1, spread=0, support=true
let history=[],samples=[],camera,bench=null,worker=null
function capture(){
  history.push({...clock.s})
  if(history.length>500)history.shift()
}
let branches=[],actions=[],loadId=0,asset=design,motion=null
let frames=[],cursor=0,replay=false,ready=false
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
const wheel=catalog.findIndex(p=>p.id==='EW-01')
const baseLayers=[0,1,2,3]
const views=[['iso','사시도','Orbit'],['front','정면','Front'],['side','측면','Side'],['rear','후면','Rear'],['contact','탈진기','Escapement'],['full','시계 전체','Full clock']]
function App(){
  const host=useRef()
  const [english,language]=useState(false)
  const tr=(ko,en)=>english?en:ko
  const [,update]=useState(0)
  const redraw=()=>update(n=>n+1)
  const [draft,setDraft]=useState({mass:250,amplitude:3,bob:994,Q:2000,display:false})
  const [message,notify]=useState('')
  const [tags,mark]=useState(true)
  const [part,select]=useState(wheel)
  const [hidden,hide]=useState([])
  const [layers,setLayers]=useState(baseLayers)
  const [solo,isolate]=useState(false)
  const [section,cut]=useState(false)
  const [query,search]=useState('')
  const [expanded,expand]=useState([0,1])
  const [tab,panel]=useState(0)
  const [drawer,toggle]=useState('')
  const [angle,orient]=useState('iso')
  const [graph,plot]=useState('angle')
  const [status,setStatus]=useState('')
  const item=catalog[part]
  const flip=(a,i)=>a.includes(i)?a.filter(x=>x!==i):[...a,i]
  function choose(i){
    select(i);panel(0)
    const group=catalog[i].group
    setLayers(a=>a.includes(group)?a:[...a,group])
    expand(a=>a.includes(group)?a:[...a,group])
    hide(a=>a.filter(x=>x!==i))
  }
  function view(v){
    if(v==='full'){isolate(false);setLayers(baseLayers);hide([]);spread=0;cut(false)}
    if(v==='contact'){setLayers(baseLayers);isolate(false);hide([]);cut(false);spread=0;choose(wheel)}
    camera.view(v);orient(v);redraw()
  }
  function home(){
    spread=0;isolate(false);cut(false);hide([]);setLayers(baseLayers);choose(wheel);view('iso')
  }
  function seek(i){
    playing=false
    if(bench){replay=false;cursor=i;bench=frames[i]}
    else if(history[i]&&history[i].t<clock.s.t){
      preserve();clock.s={...history[i]};history=history.slice(0,i+1);samples=[]
    }
    redraw()
  }
  function play(){
    if(bench){
      if(!ready)return
      if(cursor>=frames.length-1){cursor=0;bench=frames[0]}
      replay=!replay
    }else if(support&&!clock.s.stop)playing=!playing
    redraw()
  }
  function step(next){
    if(bench){
      if(!ready)return
      replay=false
      let i=cursor+1
      if(next)while(i<frames.length-1&&frames[i].beats===bench.beats)i++
      seek(Math.min(i,frames.length-1))
    }else if(support&&!clock.s.stop){playing=false;move(next,next ? .01 : clock.p.dt);redraw()}
  }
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
      else download(item.id+'.'+type.toLowerCase(),await camera.exportPart(type))
    }catch(e){notify(e.message)}
  }
  function move(next=false,duration=.01){
    try{
      const limit=clock.s.beats+1
      for(let i=0;i<(next?500:1);i++){
        run(clock,duration,(name,s)=>{if(name==='lock')capture()},next?limit:Infinity)
        samples.push(clock.s.a/rad)
        if(samples.length>300)samples.shift()
        if(clock.s.stop||next&&clock.s.beats===limit)break
      }
      if(next&&clock.s.beats<limit&&!clock.s.stop)notify('5초 동안 잠금 없음')
      if(clock.s.stop)playing=false
    }catch(e){playing=false;notify(e.message)}
  }
  useEffect(()=>{
    camera=scene(host.current,choose)
    document.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,button,summary,textarea'))return
      const fn={Space:play,ArrowRight:()=>step(e.shiftKey),KeyF:()=>view('focus'),KeyR:home,Escape:()=>toggle('')}[e.code]
      if(fn){e.preventDefault();fn()}
    })
    const canvas=host.current.querySelector('canvas')
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();playing=false;notify('그래픽 복구 대기')})
    canvas.addEventListener('webglcontextrestored',()=>notify('그래픽 복원 완료'))
    let saving=false,previousStamp=''
    setInterval(async()=>{
      const stamp=[motion?.t,clock.s.step,actions.length,branches.length,support,clock.p.mass,clock.p.Q,clock.p.bob,loadId].join('/')
      if(bench||saving||(!clock.s.step&&!motion&&!branches.length&&!actions.length&&support)||previousStamp===stamp)return
      saving=true
      try{
        const generation=loadId
        await records().request('autosave',tabId,{project:project()})
        if(generation!==loadId)return
        sessionStorage.setItem('horology.owner',tabId)
        localStorage.setItem('horology.last',tabId)
        previousStamp=stamp;setStatus(new Date().toLocaleTimeString())
      }catch{playing=false;notify('자동 저장 실패 · 파일로 저장하세요')}
      finally{saving=false}
    },5000)
    let prev=performance.now(),pending=0,wall=prev,sim=0
    function loop(now){
      if(document.hidden)playing=replay=false
      if(replay){
        pending+=Math.min(now-prev,100)*rate
        while(cursor<frames.length-1){
          const dt=(frames[cursor+1].t-bench.t)*1000
          if(pending<dt)break
          pending-=dt;bench=frames[++cursor]
        }
        if(cursor===frames.length-1)replay=false
        redraw()
      }else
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
    document.addEventListener('visibilitychange',()=>{playing=replay=false;redraw()})
    requestAnimationFrame(loop)
  },[])
  useEffect(()=>camera.labels(tags&&!solo&&!['contact','full','focus'].includes(angle),english),[tags,angle,solo,english])
  useEffect(()=>{camera.configure({part,hidden,solo,layers,section})},[part,hidden,solo,layers,section])
  function exportFrames(){
    const header='time_s,drum_rad,second_axis_rad,third_axis_rad,escape_rad,anchor_rad,pendulum_rad,fall_m,locks,mode,min_margin_deg'
    const lines=frames.map(z=>[z.t,...z.axes,z.anchor,z.a,z.fall,z.beats,z.mode,Number.isFinite(z.margin)?z.margin:''].join(','))
    download('HL-G01-M3.csv',[header,...lines].join('\n'))
  }
  function closeBench(){
    worker?.terminate();worker=null;bench=null;frames=[];replay=ready=false;notify('');redraw()
  }
  function inspect(resume=false){
    if(JSON.stringify(asset)!==JSON.stringify(design)){
      notify('다른 조립 버전입니다. 보관된 CAD를 내보낼 수 있습니다.');return
    }
    playing=false
    notify('');plot('angle');frames=[];ready=replay=false;cursor=0;bench={...create().s};redraw()
    worker=new Worker('./bench.js')
    worker.onmessage=({data})=>{
      if(data.error){closeBench();notify(data.error)}
      else if(data.done){motion=data.model;ready=true;notify('M3 · 기록 재생 가능');redraw()}
      else {frames.push(data);cursor=frames.length-1;bench=data;redraw()}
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
  const disabled=bench?!ready:!support||!!s.stop
  const running=bench?replay:playing
  const rows=bench?frames:history
  const data=graph==='angle'?(bench?frames.slice(0,cursor+1).map(z=>z.a/rad):samples):
    rows.slice(0,bench?cursor+1:rows.length).map(z=>graph==='error'?z.x/(6*rad)-z.t:graph==='fall'?(z.fall??fall(z))*1000:z.loss*1e6)
  const lo=graph==='angle'?-3.5:Math.min(0,...data),hi=graph==='angle'?3.5:Math.max(.0001,...data)
  const previous=bench?cursor-1:history.length-(history.at(-1)?.t>=s.t-1e-8?2:1)
  const found=catalog.map((p,i)=>({...p,i})).filter(p=>(p.id+' '+p.ko+' '+p.en).toLowerCase().includes(query.trim().toLowerCase()))

  return <><header><strong><i>⚙</i> Horology Lab</strong><button onClick={()=>language(!english)}>{english?'한국어':'EN'}</button><small>HL-G01　/　{tr('중력추식 진자시계','Gravity pendulum clock')}</small>
    <div style={{flex:1}}/><small>{status&&tr("자동 저장 ","Saved ")+status}</small><button disabled={!!bench} onClick={()=>{try{save()}catch(e){notify(e.message)}}}>{tr('기록 저장','Save')}</button>
    <label className="file">{tr('열기','Open')}<input disabled={!!bench} hidden type="file" accept=".hlab" onChange={async e=>{
      playing=false
      try{notify(await openFile(e.target.files[0]))
        const p=clock.p;setDraft({mass:p.mass*1000,bob:p.bob*1000,amplitude:p.amplitude,Q:p.Q,display:!!p.display})
      }catch{notify('호환되는 .hlab 파일을 확인하세요')}
      e.target.value='';redraw()
    }}/></label></header>
    <main>
    <nav className={drawer==='tree'?'open':''}>
      <div className="row"><h2>{tr('조립 트리','Assembly')}</h2><small>{found.length} / 69</small><button className="mobile" aria-label={tr("닫기","Close")} onClick={()=>toggle('')}>×</button></div>
      <input type="search" placeholder={tr('부품명 또는 ID 검색','Find part or ID')} value={query} onChange={e=>search(e.target.value)}/>
      <div className="row"><button onClick={()=>{setLayers([0,1,2,3,4,5]);hide([]);isolate(false)}}>{tr('전체 표시','Show all')}</button><button onClick={home}>{tr('기본 보기','Default')}</button></div>
      {categories.map((c,g)=>{
        const list=found.filter(p=>p.group===g)
        return list.length>0&&<div key={g}>
          <div className="group"><input aria-label={c[0]} type="checkbox" checked={layers.includes(g)} onChange={()=>{isolate(false);setLayers(flip(layers,g))}}/>
          <button onClick={()=>expand(flip(expanded,g))}>{expanded.includes(g)||query?'⌄':'›'}　{c[+english]}<small>{list.length}</small></button></div>
          {(expanded.includes(g)||query)&&list.map(p=><button className={'leaf '+(part===p.i?'active':'')} key={p.id} onClick={()=>choose(p.i)} onDoubleClick={()=>view('focus')}><span>{english?p.en:p.ko}</span><small>{p.id}</small></button>)}
        </div>
      })}
      {!found.length&&<p>{tr('검색 결과 없음','No matches')}</p>}
    </nav>
    <section>
      <div className="tools">
        <button className="treeToggle" aria-label={tr("부품","Parts")} onClick={()=>toggle(drawer==='tree'?'':'tree')}>☰ {tr('부품','Parts')}</button>
        <select aria-label="카메라" value={angle} onChange={e=>view(e.target.value)}>{views.map(([id,k,e])=><option key={id} value={id}>{tr(k,e)}</option>)}<option value="focus">{tr('선택 확대','Focus')}</option></select>
        <button title="F" onClick={()=>view('focus')}>◎ {tr('확대','Focus')}</button>
        <button aria-pressed={section} onClick={()=>cut(!section)}>{tr('단면','Cut')}</button>
        <button aria-pressed={!!spread} onClick={()=>{spread=spread?0:1;if(spread)view('iso');redraw()}}>{spread?tr('조립 보기','Assemble'):tr('분해 보기','Explode')}</button>
        <button className="labelToggle" aria-pressed={tags} onClick={()=>mark(!tags)}>{tr('명칭','Labels')}</button>
        <button aria-label={tr("보기 초기화","Reset view")} title="R" onClick={home}>↺</button>
        <button className="mobile" onClick={()=>toggle('info')}>{tr('제어','Panel')}</button>
      </div>
      <div className="viewport">
        <div className="stage" ref={host}/>
        <div className="flag"><em/> {bench?'M3':'M1'}　{support?s.stop||(english?s.mode:modes[s.mode]):tr('축 지지 해제','Unsupported')}<br/><small>{p.mass*1000} g · {+(p.bob*1000).toFixed(3)} mm</small></div>
        <div className="zoom"><button onClick={()=>camera.zoom(1.3)}>＋</button><button onClick={()=>camera.zoom(1/1.3)}>−</button></div>
        <div className="caption">{item.id}　{english?item.en:item.ko}{!!spread&&<input aria-label="분해 간격" type="range" min="0" max="1.5" step=".05" value={spread} onChange={e=>{spread=+e.target.value;redraw()}}/>}</div>
      </div>
      <div className="bar">
        <button className="primary" title="Space" disabled={disabled} onClick={play}>{running?tr('일시정지','Pause'):tr('재생','Play')}</button>
        <button disabled={disabled} title="→" onClick={()=>step(false)}>{bench?tr('한 프레임','Frame'):tr('1 ms','1 ms')}</button>
        <button disabled={disabled} title="Shift + →" onClick={()=>step(true)}>{tr('다음 비트','Next beat')}</button>
        <select aria-label="배속" value={rate} onChange={e=>{rate=+e.target.value;redraw()}}>{[.1,.5,1,5,20,100].map(n=><option key={n} value={n}>×{n}</option>)}</select>
        <time>{s.t.toFixed(3)} s</time>
      </div>
      <div className="chart">
        <div className="row"><select aria-label="계측 항목" value={graph} onChange={e=>plot(e.target.value)}>
          <option value="angle">{tr('진자 각도','Angle')} °</option><option value="error">{tr('표시 오차','Error')} s</option><option value="fall">{tr('하강','Fall')} mm</option>
          {!bench&&<option value="loss">{tr('손실','Loss')} μJ</option>}
        </select><small>{bench?tr('M3 프레임','M3 frames'):graph==='angle'?tr('최근 300개 표본','Last 300 samples'):tr('잠금 시점','Lock samples')}　{data.length?data.at(-1).toFixed(4):'—'}</small></div>
        <svg viewBox="0 0 600 76" preserveAspectRatio="none">
          <path d={'M0 '+(72+lo*68/(hi-lo))+'h600'} stroke="#3a5159"/>
          <polyline points={data.map((a,i)=>(600*i/Math.max(1,data.length-1))+','+(72-(a-lo)*68/(hi-lo))).join(' ')} fill="none" stroke="#e9bf81" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
          {!data.length&&graph==='angle'&&<circle cx="5" cy={38-s.a/rad*68/7} r="3" fill="#e9bf81"/>}
        </svg>
        <div className="row seek">
          <button disabled={previous<0||!!bench&&!ready} onClick={()=>seek(previous)}>{bench?tr('이전 프레임','Back'):tr('이전 잠금 복원','Previous lock')}</button>
          {bench?<input type="range" aria-label="M3 재생 위치" min="0" max={Math.max(0,frames.length-1)} value={cursor} disabled={!ready} onChange={e=>seek(+e.target.value)}/>:
          <select aria-label="잠금 복원" value="" disabled={history.length<2} onChange={e=>seek(+e.target.value)}><option disabled value="">{tr('기록에서 분기','Branch at lock')}</option>{history.map((z,i)=><option key={i} value={i}>#{z.beats} · {z.t.toFixed(4)} s</option>)}</select>}
          <small>{s.beats} {tr('잠금','locks')}</small>
        </div>
      </div>
    </section>
    <aside className={drawer==='info'?'open':''}>
      <div className="tabs">{[[ '관찰','Inspect'],['실험','Test'],['기록','Files']].map(([k,e],i)=><button key={i} className={tab===i?'active':''} disabled={!!bench&&i===2} onClick={()=>panel(i)}>{tr(k,e)}</button>)}<button className="mobile" aria-label={tr("닫기","Close")} onClick={()=>toggle('')}>×</button></div>
      {tab===0&&<>
      <h1>{english?item.en:item.ko} <small>{item.id}</small></h1>
      <label>{tr('재질','Material')}<b>{english?item.material:({brass:'황동',steel:'강철',bronze:'청동',aluminium:'알루미늄'})[item.material]}</b></label>
      <label>{tr('설계 질량','CAD mass')}<b>{(item.mass*1000).toFixed(3)} g</b></label>
      <label>{tr('두께','Depth')}<b>{+item.height.toFixed(3)} mm</b></label>
      <label>{tr('설계 기준축 관성','CAD inertia')}<b>{item.I.toExponential(3)} kg·m²</b></label>
      {item.axis>=0&&<label>{tr('회전축','Axis')}<b>A0{item.axis+1}</b></label>}
      {part===wheel&&<label>{tr('잇수','Teeth')}<b>30</b></label>}
      <div className="row"><button aria-pressed={solo} onClick={()=>isolate(!solo)}>{solo?tr('격리 해제','Unsolo'):tr('격리','Solo')}</button>
      <button onClick={()=>{isolate(false);hide(flip(hidden,part));if(!layers.includes(item.group))choose(part)}}>{hidden.includes(part)||!layers.includes(item.group)?tr('표시','Show'):tr('숨김','Hide')}</button>
      <button onClick={()=>view('contact')}>{tr('접촉 확대','Contact')}</button></div>
      <hr/><h2>{tr('실시간 계측','Telemetry')}</h2>
      <label>{tr('진자 각도','Angle')}<b>{(s.a/rad).toFixed(4)}°</b></label>
      <label>{tr('표시 오차','Error')}<b>{(s.x/(6*rad)-s.t).toFixed(3)} s</b></label>
      <label>{tr('추 하강','Fall')}<b>{((s.fall??fall(s))*1000).toFixed(4)} mm</b></label>
      {!bench&&<label>{tr('최근 반진폭','Peak angle')}<b>{s.peak.toFixed(4)}°</b></label>}
      <hr/></>}
      {tab!==2&&<>
    <button className="wide" disabled={!support} onClick={bench?closeBench:inspect}>{bench?tr('M1 실험으로 복귀','Return to M1'):tr('M3 조립 시험 · 12초','M3 test · 12 s')}</button>
    {!bench&&motion?.a&&!motion.stop&&<button onClick={()=>inspect(true)}>M3 {motion.t.toFixed(1)} s에서 이어가기</button>}
    {bench&&ready&&<button onClick={exportFrames}>{tr('M3 프레임 CSV','M3 frame CSV')}</button>}
    {bench&&<p>250 g · 3° · Q 998.35 · 윤열 유격과 포크 간극 각각 0.05 mm · 바늘 부하 포함<br/>최소 포착 여유 {Number.isFinite(s.margin)?s.margin.toFixed(4)+'°':'측정 중'}</p>}
    </>}{tab===2&&!bench&&<>
    <h2>{tr("기록과 내보내기","Records & export")}</h2>
    <p>실제 배속 ×{speed.toFixed(2)} · 탈진차 {(s.x/rad).toFixed(2)}°<br/>손실 {(s.loss*1e6).toFixed(2)} μJ · 공급 전력 {(p.mass*9.81*.0098*s.w/480*1e6).toFixed(3)} μW</p>
    <button onClick={recover}>{tr('자동 저장 복원','Restore autosave')}</button>
    <select aria-label="실험 분기" value="" onChange={e=>{
      const i=+e.target.value
      const data=branches[i];branches[i]=structuredClone(snapshot())
      restore({active:data,branches,design:asset,motion});sync()
    }}><option value="" disabled>분기 {branches.length}개</option>
    {branches.map((b,i)=><option key={i} value={i}>{i+1} · {b.clock.p.mass*1000}g · {b.clock.s.t.toFixed(3)}s</option>)}</select>
    <p>{item.id} · STL / GLB</p>
    <div className="row">{['CSV','JSON','PNG','STL','GLB','CAD'].map(t=><button key={t} onClick={()=>exportFile(t)}>{t}</button>)}</div>
    </>}{tab===1&&!bench&&<>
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
    </>}<output role="status">{message}</output><p className="help">{tr('드래그로 회전하고 휠로 확대합니다. 잠금 복원과 질량 변경 시 원래 실험은 분기로 보관합니다.','Drag to orbit, scroll to zoom. Rewinding or changing mass keeps the original branch.')}</p>
    </aside></main></>
}
capture()
createRoot(document.getElementById('app')).render(<App/>)
