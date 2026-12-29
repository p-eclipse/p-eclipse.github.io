import {assembly,modules,packs,shafts} from '../dynamics/layout.mjs'
const $=id=>document.getElementById(id)
const flags={}
let positions=null
function sync(parts){
 $('pack').value=Object.keys(packs).find(id=>packs[id].length===parts.length&&packs[id].every(k=>parts.includes(k)))??'custom'
}
function teeth(r,n){
 const pts=[]
 for(let t=0;t<n;t++)for(const [u,tip] of [[.18,0],[.29,1],[.66,1],[.79,0]]){
  const a=2*Math.PI*(t+u)/n,d=r+(tip?1:-1)*r/n
  pts.push((d*Math.cos(a)).toFixed(3)+','+(-d*Math.sin(a)).toFixed(3))
 }
 return pts.join(' ')
}
export function configure(c){
 const parts=c.modules??packs.mechanical
 for(const k in flags)flags[k].checked=parts.includes(k)
 sync(parts)
 positions=c.xy?structuredClone(c.xy):null
}
export function buildSpec(){
 return {modules:Object.keys(flags).filter(k=>flags[k].checked),xy:positions}
}
export function editor({read,apply,pause,resume,safe}){
 let dragging=null,wasPlaying=false,copy,base,i=2
 const map=$('map')
 function change(){safe(()=>apply(read()))}
 $('pack').add(new Option('사용자 조합','custom'));$('pack').lastChild.disabled=true
 for(const [k,name] of Object.entries(modules)){
  const label=document.createElement('label'),box=flags[k]=document.createElement('input')
  box.type='checkbox';box.onchange=()=>{sync(buildSpec().modules);change()}
  label.append(box,name);$('modules').append(label)
 }
 $('pack').onchange=()=>{
  configure({modules:packs[$('pack').value],xy:positions})
  if($('pack').value!=='mechanical')document.querySelector('#fields label:last-child select').value='none'
  change()
 }
 $('auto').onclick=()=>{positions=null;change()}
 function render(){
  const g=assembly({...base,xy:copy})
  const [x,y]=g.xy[i]
  $('axis').value=i
  for(const [k,v] of [['px',x],['py',y]])if(document.activeElement!==$(k))$(k).value=v.toFixed(3)
  let svg='<circle r="46" fill="none" stroke="#556a76" stroke-width=".25"/>'
  for(let j=g.start;j<5;j++){
   const [a,b]=g.xy[j],r=g.r[j],col=i===j?'#ffc275':'#82bcc4'
   svg+='<g transform="translate('+a+' '+(-b)+')" stroke="'+col+'" stroke-width=".14"><polygon points="'+teeth(r,g.teeth[j])+'" fill="'+col+'" fill-opacity=".1"/><circle r="'+r+'" fill="none" stroke-dasharray=".4 .5"/></g>'
  }
  for(const l of g.links){
   const [a,b]=g.xy[l.i-1],[x,y]=g.xy[l.i]
   svg+='<path stroke="'+(l.bad?'#ff7264':'#73e7c6')+'" stroke-width=".55" d="M'+a+' '+(-b)+'L'+x+' '+(-y)+'"/>'
  }
  for(let j=g.start;j<5;j++){
   const [a,b]=g.xy[j]
   svg+='<circle data-i="'+j+'" cx="'+a+'" cy="'+(-b)+'" r="2.0" fill="'+(i===j?'#ffc275':'#71d7ce')+'"/><text x="'+a+'" y="'+(-b+.95)+'" font-size="2.6" text-anchor="middle" fill="#091a22">'+(j+1)+'</text>'
  }
  for(const l of g.links){
   const [a,b]=g.xy[l.i]
   svg+='<circle cx="'+a+'" cy="'+(-b)+'" r="'+(g.pin[l.i]*.16)+'" pointer-events="none" fill="none" stroke="#102329" stroke-width=".17"/>'
  }
  map.innerHTML=svg
  $('dist').innerHTML='<b>중심점을 드래그하세요 · '+shafts[i]+' 피치 Ø'+(2*g.r[i]).toFixed(2)+' mm</b><br>'+g.links.map(l=>'<div class="'+(l.bad?'bad':'')+'">'+l.i+'↔'+(l.i+1)+'　'+l.d.toFixed(3)+' / '+l.target.toFixed(2)+'</div>').join('')+'<br>'+(g.blocked||'실제 거리 / 목표 거리 · 허용 ±0.04 mm')
 }
 $('edit').onclick=()=>safe(()=>{
  base=read();const g=assembly(base)
  wasPlaying=pause();copy=structuredClone(g.xy)
  $('axis').replaceChildren(...shafts.slice(g.start).map((n,j)=>new Option((j+1+g.start)+' '+n,j+g.start)))
  i=Math.max(i,g.start);$('editor').hidden=false
  document.querySelector('.views').inert=true
  for(const el of document.querySelectorAll('header,aside,section>.controls'))el.inert=true
  render()
 })
 function close(){
  $('editor').hidden=true;document.querySelector('.views').inert=false
  for(const el of document.querySelectorAll('header,aside,section>.controls'))el.inert=false
 }
 $('cancel').onclick=()=>{close();resume(wasPlaying)}
 $('commit').onclick=()=>{positions=JSON.stringify(copy)===JSON.stringify(assembly(base).auto)?null:copy;close();change()}
 $('resetXY').onclick=()=>{copy=structuredClone(assembly(base).auto);render()}
 $('snap').onclick=()=>{
  const g=assembly(base),j=i===g.start?i+1:i-1
  const a=Math.atan2(copy[i][1]-copy[j][1],copy[i][0]-copy[j][0])
  const d=g.distances[Math.max(i,j)]
  copy[i]=[copy[j][0]+d*Math.cos(a),copy[j][1]+d*Math.sin(a)]
  render()
 }
 $('axis').onchange=e=>{i=Number(e.target.value);render()}
 for(const [k,j] of [['px',0],['py',1]])$(k).oninput=e=>{
  const n=e.target.valueAsNumber
  if(Number.isFinite(n)&&Math.abs(n)<=50){copy[i][j]=n;render()}
 }
 map.onpointerdown=e=>{
  if(e.target.dataset.i==null)return
  i=Number(e.target.dataset.i);dragging=e.pointerId;map.setPointerCapture(dragging);render()
 }
 map.onpointermove=e=>{
  if(dragging!==e.pointerId)return
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
  copy[i]=[p.x,-p.y].map(n=>Math.max(-50,Math.min(50,Math.round(n*100)/100)))
  render()
 }
 map.onlostpointercapture=()=>dragging=null
}
