import {editor,configure,buildSpec} from './editor.js'
import {defaults,limits,levers,faults,make,tau,tick,dt,axes,wind,launch,torque,stored,measured,residual,trial,check} from '../dynamics/tester.mjs'
import {studio} from './watch3d.js'
const $=id=>document.getElementById(id)
const labels={spring:'완전 감김 토크 μN·m',turns:'초기 감김 수',barrel:'배럴 잇수 / 12',third:'3번차 잇수 / 10',fourth:'4번차 잇수 / 8',escape:'탈진차 잇수',lever:'탈진 방식',inertia:'밸런스 관성 10⁻⁹ kg·m²',stiffness:'강성 μN·m/rad',Q:'품질계수 Q',efficiency:'전달 효율 0~1',launch:'초기 진폭 °',fault:'조립 상태'}
const kits=[{}, {stiffness:.63165,fourth:96,escape:20},{inertia:2},{spring:200,Q:30,efficiency:.04}]
const inputs={}
let s,selected='',mode='back',spread=0,running=true,debt=0
const names={battery:'전지',actuator:'코일',circuit:'수정진동자 · IC',balance:'밸런스 · 헤어스프링',barrel:'배럴',train:'윤열',fork:'팰릿 포크',escape:'탈진차',plate:'플레이트',bridge:'브리지'}
const viewer=studio($('host'),id=>{selected=id;$('selection').textContent=names[id]||id})
function message(t){$('hint').textContent=t}
for(const [k,title] of Object.entries(labels)){
 const row=document.createElement('label')
 row.textContent=title
 const el=inputs[k]=document.createElement(['lever','fault'].includes(k)?'select':'input')
 if(el.tagName==='SELECT')for(const [v,t] of Object.entries(k==='lever'?levers:faults))el.add(new Option(t,v))
 else{
  const [min,max]=limits[k]
  Object.assign(el,{type:'number',min,max,step:'any',title:min+' ~ '+max})
 }
 if(['barrel','third','fourth','escape'].includes(k))el.onchange=()=>safe(()=>apply(read()))
 el.oninput=()=>{ $('preset').selectedIndex=-1;message('편집 중 · 기존 설계로 작동 중입니다.') }
 row.append(el);$('fields').append(row)
}
function draft(c){configure(c);for(const k in inputs)inputs[k].value=c[k]}
function read(){
 const c=buildSpec()
 for(const k in inputs)c[k]=['lever','fault'].includes(k)?inputs[k].value:inputs[k].valueAsNumber
 check(c);return c
}
function play(v){running=v;$('play').textContent=v?'Ⅱ 정지':'▶ 재생'}
function view(m){
 mode=m;viewer.home(m==='dial',spread)
 for(const id of ['back','dial'])$(id).classList.toggle('on',m===id)
}
function apply(c){
 s=make(c);selected='';spread=0;debt=0
 const g=s.layout,mech=g.type==='mechanical'
 names.escape=mech?'탈진차':g.type==='drive'?'글라이드 구동축':'모터 구동축'
 document.querySelector('.plot em').hidden=!mech
 viewer.build({kit:c,layout:g,hz:mech?1:0,quartz:g.type==='quartz',id:mech?'HL · 01':g.type==='quartz'?'HL · Q':'HL · SD'})
 $('diagnosis').classList.toggle('bad',!!(g.blocked||g.issue))
 $('diagnosis').textContent=(g.blocked?'전달 차단 · '+g.blocked:g.loose?'제동 해제 · '+g.issue:'맞물림 정상')+' · '+(c.xy?'수동 배치':'자동 배치')
 $('wind').disabled=!g.parts.includes('spring')
 $('launch').disabled=!mech
 for(const k of ['lever','escape','inertia','stiffness','Q','launch','efficiency','fault'])inputs[k].parentElement.hidden=!mech
 for(const k of ['barrel','spring','turns'])inputs[k].parentElement.hidden=g.type==='quartz'
 $('preset').hidden=!mech
 if(!mech)inputs.fault.value='none'
 s.removed=c.fault==='fork'?['fork']:c.fault==='train'?['train']:c.fault==='empty'?['barrel']:[]
 if((g.type==='drive'&&!g.parts.includes('glide'))||(g.type==='quartz'&&!g.parts.includes('motor')))s.removed.push('escape')
 if(!g.parts.includes('lever'))s.removed.push('balance','fork')
 if(!g.parts.includes('crystal'))s.removed.push('circuit')
 if(!g.parts.includes('motor')&&!g.parts.includes('brake'))s.removed.push('actuator')
 if(!g.parts.includes('cell'))s.removed.push('battery')
 if(!g.parts.includes('spring'))s.removed.push('barrel')
 if(c.lever==='single'&&!s.removed.includes('fork'))s.removed.push('fork')
 $('selection').textContent='부품을 클릭해 강조하세요'
 $('explode').classList.remove('on');view('back');play(true)
 message('적용됨 · '+faults[c.fault]+' · 2번차 80 / 10 고정')
}
function safe(f){try{f()}catch(e){message(e.message)}}
$('preset').onchange=()=>{draft({...defaults,...kits[$('preset').selectedIndex]});message('예시를 적용하려면 새로 기동하세요.')}
$('apply').onclick=()=>safe(()=>apply(read()))
$('play').onclick=()=>play(!running)
$('step').onclick=()=>{play(false);for(let i=0;i<20;i++)tick(s)}
$('launch').onclick=()=>{launch(s);play(true)}
$('wind').onclick=()=>wind(s)
$('home').onclick=()=>view(mode)
$('dial').onclick=()=>view('dial')
$('back').onclick=()=>view('back')
$('explode').onclick=()=>{spread=1-spread;view('back');$('explode').classList.toggle('on',!!spread)}
const key='hl.tester.1'
function library(){return JSON.parse(localStorage.getItem(key)||'[]')}
function list(){ $('saved').replaceChildren(...library().map((o,i)=>new Option(o.name,i))) }
$('save').onclick=()=>safe(()=>{
 const a=library()
 a.unshift({name:$('label').value.trim()||'설계 '+(a.length+1),c:read()})
 localStorage.setItem(key,JSON.stringify(a));list();message('입력한 설계를 저장했습니다.')
})
function restore(c){check(c);make(c);draft(c);$('preset').selectedIndex=-1;apply(read())}
$('load').onclick=()=>safe(()=>restore(library()[$('saved').value].c))
$('export').onclick=()=>safe(()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,design:read()},null,2)],{type:'application/json'}))
 a.download='HL-01.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
})
$('import').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 e.target.value=''
 if(f.size>16000)return message('파일 크기 초과')
 const text=await f.text()
 safe(()=>{const o=JSON.parse(text);if(o.version!==1)throw Error('형식 오류');restore(o.design)})
}
function rows(id,items){
 $(id).replaceChildren(...items.map(([label,value])=>{
  const r=document.createElement('div'),b=document.createElement('b')
  r.className='row';r.textContent=label;b.textContent=value;r.append(b);return r
 }))
}
const saved={}
for(const id of ['a','b'])$(id).onclick=()=>{
 saved[id]=trial(s.c)
 const pair=f=>['a','b'].map(k=>saved[k]?f(saved[k]):'—').join(' / ')
 rows('compare',[['항목','A / B'],['방식',pair(t=>t.layout.type)],['연결',pair(t=>t.layout.blocked?'차단':t.layout.loose?'무제동':'정상')],['해제 횟수',pair(t=>t.layout.type==='mechanical'?t.n:'—')],['표시 초',pair(t=>axes(t).display.toFixed(2))],['최근 진폭 °',pair(t=>t.layout.type==='mechanical'?(t.peak*360/tau).toFixed(1):'—')],['밸런스 전달 μJ',pair(t=>t.layout.type==='mechanical'?t.delivered.toFixed(2):'—')],
 ...Object.keys(labels).filter(k=>saved.a?.c[k]!==saved.b?.c[k]).map(k=>[labels[k],pair(t=>k==='fault'?faults[t.c[k]]:k==='lever'?levers[t.c[k]]:t.c[k])])])
}
const ctx=$('graph').getContext('2d')
function plot(){
 const w=ctx.canvas.width=ctx.canvas.clientWidth*2,h=ctx.canvas.height=220
 ctx.lineWidth=2
 for(let i=0;i<=6;i++){ctx.fillStyle='#2c393e';ctx.fillRect(i*w/6,0,1,h)}
 ctx.fillRect(0,54,w,1)
 const x0=s.trace[0]?.[1]||0
 for(const j of s.layout.type==='mechanical'?[0,1]:[1]){
  ctx.strokeStyle=j?'#ecc48a':'#7fdfcf';ctx.beginPath()
  s.trace.forEach(([a,x],i)=>ctx.lineTo(w*i/299,j?210-90*(x-x0)/Math.max(.01,s.x-x0):54-a*9))
  ctx.stroke()
 }
}
function metrics(){
 const f=measured(s),u=axes(s),e=s.events.at(-1)
 const g=s.layout,q=g.type==='quartz',m=g.type==='mechanical'
 $('state').textContent=g.blocked?'전달 차단':!m?(running?'':'일시정지 · ')+(q?'쿼츠 · 1초 펄스':g.loose?'제동 해제 · 자유 회전':!s.wind?'동력 소진':'전자기 조속'):(running?'':'일시정지 · ')+faults[s.c.fault]+' · '+(f?'탈진 해제':s.w>0?'자유 회전':!s.wind?'동력 소진':'해제 대기')
 rows('live',[['실험 경과',s.t.toFixed(2)+' s'],...(q?[['분주 펄스',s.n],['전지 시험 잔량',s.battery+' μJ']]:[['태엽 잔량',(s.wind/tau).toFixed(5)+' 회전'],['저장 에너지',(stored(s)/1000).toFixed(4)+' mJ'],['배럴 토크',torque(s).toFixed(2)+' μN·m']]),['윤열비','× '+(q?s.ratio*12/s.c.barrel:s.ratio).toFixed(2)],...(m?[['고유 진동수',(s.omega/tau).toFixed(3)+' Hz'],['해제 기준 주파수',f?f.toFixed(3)+' Hz':'—'],['탈진 해제',s.n+' 회'],['최근 전달 일',e?e.gain.toFixed(4)+' μJ':'—']]:q?[]:[['글라이드 속도',(s.w*s.ratio*48/tau).toFixed(3)+' r/s'],['환산 제동',s.brake.toFixed(2)+' μN·m']]),['분침 환산',u.display.toFixed(2)+' s'],['초침 환산',(u.fourth*60/tau).toFixed(2)+' s'],['에너지 잔차',residual(s).toExponential(1)+' μJ']])
 plot()
}
editor({read,apply,safe,pause(){const v=running;play(false);return v},resume:play})
draft(defaults);apply(defaults);safe(list)
let prev=performance.now(),ui=-100
function loop(now){
 if(!$('editor').hidden){prev=now;requestAnimationFrame(loop);return}
 if(running&&!document.hidden){
  debt+=Math.max(0,now-prev)*.001*Number($('speed').value)
  for(let i=0;debt>=dt&&i<2000;i++){tick(s);debt-=dt}
 }
 prev=now
 if(now-ui>=100){metrics();ui=now}
 s.axes=axes(s);viewer.draw(s,mode,spread,selected)
 requestAnimationFrame(loop)
}
document.addEventListener('visibilitychange',()=>prev=performance.now())
requestAnimationFrame(loop)
