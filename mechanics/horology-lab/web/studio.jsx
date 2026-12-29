import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {studio} from './watch3d.js'
import {presets,createWatch,advance,clockTime,dateOf,turn,charge,shake,stopped,tau} from '../dynamics/watches.mjs'
const names={rotor:'자동감기 로터',bridge:'브리지',balance:'밸런스 · 헤어스프링',fork:'팰릿 포크',escape:'탈진차',train:'윤열',barrel:'태엽통',battery:'전지',circuit:'수정 발진 · 코일',plate:'플레이트'}
const pad=x=>String(x).padStart(2,'0')
function time(t){
 const v=(Math.floor(t)%86400+86400)%86400
 return [v/3600,v%3600/60,v%60].map(x=>pad(Math.floor(x))).join(':')
}
const storage='horology.watches.1'
function load(){
 const a=presets.map(createWatch)
 try{
  const old=JSON.parse(localStorage.getItem(storage))
  return a.map((s,i)=>old?.[i]?.p?.id===s.p.id?{...old[i],p:s.p}:s)
 }catch{return a}
}
const watches=load()
let idx=0,playing=true,rate=1,mode='back',spread=0,chosen='',viewer,compare=false,changed=true
const active=()=>watches[idx]
function persist(){
 try{localStorage.setItem(storage,JSON.stringify(watches));return true}catch{return false}
}
function partList(p){return [p.auto&&'rotor','bridge',...(p.hz?['balance','fork']:['circuit']),'escape','train',p.quartz?'battery':'barrel','plate'].filter(Boolean)}
const type=p=>p.hz?p.hz*7200+' VPH':p.glide?'8 r/s':'32,768 Hz'
const remaining=s=>s.p.quartz?(s.reserve/86400).toFixed(0)+' 일':(s.reserve/3600).toFixed(2)+' h'
function Preview({watch}){
 const t=clockTime(watch)
 return <svg viewBox="-21 -21 42 42" className="mini">
 <circle r="19" fill="#0c161b" stroke="#657d85"/>
 {[43200,3600,60].map((period,i)=><line key={period} x1="0" y1="2" x2="0" y2={-9-i*4} stroke={i===2?'#f18a65':'#efd29e'} strokeWidth={i===2?1:2} transform={'rotate('+360*(t%period)/period+')'}/>)}
 </svg>
}
function App(){
 const host=useRef()
 const [,set]=useState(0),[tab,panel]=useState('control'),[message,notify]=useState('')
 const refresh=()=>{changed=true;set(n=>n+1)}
 const s=active(),p=s.p
 const parts=partList(p),labels={...names,escape:p.hz?'탈진차':p.glide?'글라이드 휠':'스테핑 모터'}
 function select(i){
  idx=i;chosen='';spread=0;mode='back';viewer.build(active().p);notify('');refresh()
 }
 function selectPart(id){
  chosen=id;panel('parts');notify('');refresh()
 }
 function changeView(v){mode=v;spread=0;viewer.home(v==='dial');refresh()}
 function action(fn,msg=''){
  fn();notify(msg);persist();refresh()
 }
 function toggle(){playing=!playing;refresh()}
 useEffect(()=>{
  viewer=studio(host.current,selectPart);viewer.build(active().p)
  let prev=performance.now(),ui=0
  function loop(now){
   const dt=Math.min(1,(now-prev)/1000);prev=now
   if(playing&&!document.hidden){
    for(const w of compare?watches:[active()])advance(w,dt*rate)
    if(now-ui>55){set(n=>n+1);ui=now}
   }
   if(playing||changed||viewer.dirty){viewer.draw(active(),mode,spread,chosen);changed=false}
   requestAnimationFrame(loop)
  }
  document.addEventListener('keydown',e=>{
   if(e.target.closest('input,select,button')||e.metaKey||e.ctrlKey)return
   if(e.code==='Space'){e.preventDefault();toggle()}
   if(e.code==='KeyR'){viewer.home(mode==='dial');refresh()}
  })
  document.addEventListener('visibilitychange',()=>{prev=performance.now();persist()})
  addEventListener('pagehide',persist);setInterval(persist,5000)
  requestAnimationFrame(loop)
 },[])
 const stop=stopped(s),fraction=s.reserve/(p.hours*3600)
 return <>
 <header><h1><span>◉</span> Horology Lab</h1><div className="divider"/> <small>MOVEMENT STUDIO</small>
 <button className={compare?'on':''} onClick={()=>{compare=!compare;refresh()}}>{compare?'비교 종료':'무브먼트 비교'}</button>
 <a href="./">기계식 테스터</a><a href="pendulum.html">진자 실험실 ↗</a></header>
 <main>
 <nav><h3>무브먼트 <small>05</small></h3>
 {presets.map((q,i)=><button className={'model '+(i===idx?'selected':'')} key={q.id} onClick={()=>select(i)}>
 <small>{q.maker}</small><strong>{q.id}</strong><span>{q.name}</span><i>{i===idx?'●':'›'}</i></button>)}
 <p>공개 사양을 참고한 교육용 모델입니다. 내부 배치와 작동 계수는 추정값입니다.</p>
 <a href="https://github.com/p-eclipse/p-eclipse.github.io/blob/main/mechanics/horology-lab/WATCHES.md">모델 기준 및 출처 ↗</a>
 </nav>
 <section>
 <div className="tools">{[['back','무브먼트'],...(p.auto?[['open','로터 숨김']]:[]),['dial','다이얼']].map(([v,k])=><button key={v} className={mode===v?'on':''} onClick={()=>changeView(v)}>{k}</button>)}
 <button disabled={mode==='dial'} className={spread?'on':''} onClick={()=>{spread=spread?0:1;viewer.home(false,spread);refresh()}}>분해도</button>
 <button title="시점 초기화" onClick={()=>changeView(mode)}>↺</button></div>
 <div className="space"><div className="host" ref={host}/>
 <div className="legend"><b>{p.maker}　{p.id}</b><br/>{type(p)} · {stop||(!playing?'일시정지':'작동 중')}</div>
 <div className="stamp">{p.date&&<small>DATE　{pad(dateOf(s))}　</small>}{time(clockTime(s))}</div>
 <div className="zoom"><button onClick={()=>viewer.zoom(1.28)}>＋</button><button onClick={()=>viewer.zoom(1/1.28)}>−</button></div>
 </div>
 <div className="transport">
 <button className="primary" onClick={toggle}>{playing?'Ⅱ　정지':'▶　재생'}</button>
 <button onClick={()=>action(()=>{playing=false;for(const w of compare?watches:[s])advance(w,.01)})}>+10 ms</button>
 <select aria-label="배속" value={rate} onChange={e=>{rate=+e.target.value;refresh()}}>{[.05,.1,.25,1,5,60,600].map(n=><option key={n} value={n}>× {n}</option>)}</select>
 <button onClick={()=>action(()=>{for(const w of compare?watches:[s])advance(w,3600)})}>+1시간</button>
 <small>{s.t.toFixed(2)} s</small></div>
 {compare?<div className="compare"><small>같은 시간 진행 · 각 모델의 기존 상태 유지</small>
 {watches.map((w,i)=><button key={i} onClick={()=>select(i)}><Preview watch={w}/><b>{w.p.id}</b><span>{time(clockTime(w))}</span><span>{remaining(w)}</span><span>{stopped(w)||(w.display-w.t).toFixed(3)+' s'}</span></button>)}</div>:
 <div className="chart"><div className="row"><b>{p.hz?'밸런스 각도':p.quartz?'모터 구동 펄스':'글라이드 휠 속도 편차'}</b><small>{p.hz?(s.amp*360/tau).toFixed(1)+'° 진폭':p.quartz?s.ticks+' 펄스':s.speed.toFixed(5)+' r/s'}　·　최근 3초</small></div>
 <svg viewBox="0 0 600 72" preserveAspectRatio="none"><path d="M0 36H600" stroke="#384852"/><polyline points={s.signals.map((y,i)=>[(240-s.signals.length+i)*2.5,36-32*Math.min(1,Math.max(-1,y))].join(',')).join(' ')} stroke="#67dcc5" strokeWidth="1.6" vectorEffect="non-scaling-stroke" fill="none"/></svg></div>}
 </section>
 <aside>
 <div className="row tabs">{[['control','조작'],['parts','부품'],['test','계측']].map(([v,k])=><button className={tab===v?'on':''} key={v} onClick={()=>{panel(v);notify('')}}>{k}</button>)}</div>
 <h2>{p.id} <small>{p.name}</small></h2>
 <div className="row"><span>{p.quartz?'전지 잔량':'파워 리저브'}</span><b>{remaining(s)}</b></div>
 <progress value={fraction} max="1"/>
 {tab==='control'&&<>
 <h3>용두 위치</h3>
 <div className="row">{[[0,p.quartz?'기본':'감기'],...(p.date?[[1,'날짜']]:[]),[2,'시간']].map(([v,k])=><button className={s.crown===v?'on':''} key={v} onClick={()=>action(()=>{s.crown=v;if(v)changeView('dial')})}>{k}</button>)}</div>
 <div className="row">{s.crown?<>{[-1,1].map(d=><button key={d} onClick={()=>action(()=>turn(s,d))}>{d<0?'−':'+'}{s.crown===1?' 1일':' 5분'}</button>)}</>:p.quartz?<button onClick={()=>action(()=>charge(s,p.hours))}>전지 교체</button>:<><button onClick={()=>action(()=>turn(s,1))}>↻ 용두 감기</button>{p.auto&&<button disabled={s.removed.includes('rotor')} onClick={()=>action(()=>{shake(s);playing=true;changeView('back')})}>흔들기</button>}</>}</div>
 <p>{s.crown?(s.crown===1?'날짜 창을 확인하세요.':'설정 후 용두를 첫 위치로 되돌리세요.'):p.auto?'흔들면 로터의 회전량에 따라 태엽이 감깁니다.':p.quartz?'수정 기준을 분주해 1초마다 모터를 구동합니다.':'용두를 감으면 태엽의 저장 에너지가 늘어납니다.'}</p>
 <h3>동력 실험</h3><div className="row"><button onClick={()=>action(()=>{s.reserve=0;s.v=0})}>소진</button><button onClick={()=>action(()=>charge(s,p.hours))}>{p.quartz?'새 전지':'완전 감기'}</button></div>
 </>}
 {tab==='parts'&&<>
 <h3>정비 순서</h3>
 {parts.map((k,i)=><div className="row line" key={k}><button className={chosen===k?'on':''} onClick={()=>{selectPart(k);mode='back';if(!s.removed.includes(k))viewer.focus(k)}}>{labels[k]}</button>
 <button disabled={i!==s.removed.length&&i!==s.removed.length-1} onClick={()=>action(()=>{playing=false;mode='back';if(i===s.removed.length){s.removed.push(k);if(k==='rotor')s.v=0}else s.removed.pop();viewer.home()})}>{s.removed.includes(k)?'조립':'분리'}</button></div>)}
 <p>위에서부터 분리하고 역순으로 조립합니다. 분해도와 로터 숨김은 관찰에만 적용됩니다.</p></>}
 {tab==='test'&&<>
 <h3>실험 조건</h3>
 <label>기준 주파수 편차　{s.ppm} ppm<input type="range" min="-100" max="100" value={s.ppm} onChange={e=>action(()=>s.ppm=+e.target.value)}/></label>
 {!p.quartz&&<label>저항 배율　× {s.friction}<input type="range" min=".6" max="1.6" step=".05" value={s.friction} onChange={e=>action(()=>s.friction=+e.target.value)}/></label>}
 <p>시뮬레이션 누적 표시차　{(s.display-s.t).toFixed(5)} s<br/>진행 시간　{s.t.toFixed(3)} s<br/>{p.hz?'반진동':p.glide?'휠 회전':'펄스'}　{s.ticks}회</p>
 <p>표시차에는 초침이 다음 스텝까지 대기하는 시간이 포함됩니다.</p>
 </>}
 <output>{stop||message}</output>
 <div className="row footer"><button onClick={()=>{notify(persist()?'이 브라우저에 저장됨':'저장 불가')}}>상태 저장</button><button onClick={()=>action(()=>{watches[idx]=createWatch(p);select(idx)})}>모델 초기화</button></div>
 <p>드래그 회전 · 휠 확대 · 부품 클릭<br/>Space 재생 / 정지 · R 시점 복귀</p>
 </aside></main></>
}
createRoot(document.getElementById('app')).render(<App/>)
