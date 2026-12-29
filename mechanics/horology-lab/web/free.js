import * as T from 'three'
import {assemble,kinds,sample,snap,step,tau,validate} from '../dynamics/network.mjs'
const $=id=>document.getElementById(id)
let parts=sample(),index=2,world,iso=false,run=true,drag=null,history=[],elapsed=0
const host=$('plate'),scene=new T.Scene(),cam=new T.OrthographicCamera(-160,160,110,-110,.1,1500)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const canvas=renderer.domElement
host.prepend(canvas)
const light=new T.DirectionalLight(0xffeed8,2.2)
light.position.set(-30,120,160)
scene.add(light,new T.AmbientLight(0xe1f2ff,1.5))
const grid=new T.GridHelper(300,30,0x415864,0x26363e)
grid.rotation.x=Math.PI/2;const attr=grid.geometry.attributes.position
for(let j=0;j<attr.count;j+=2){
 const a=attr.getZ(j),b=attr.getZ(j+1)
 if(a===b&&Math.abs(a)>100)attr.setXYZ(j+1,attr.getX(j),0,a)
 else if(a!==b){attr.setZ(j,-100);attr.setZ(j+1,100)}
}
grid.position.z=-2;scene.add(grid)
const root=new T.Group()
scene.add(root)
const mat=c=>new T.MeshStandardMaterial({color:c,metalness:.32,roughness:.42})
function mesh(parent,geo,color,z){
 const m=new T.Mesh(geo,mat(color));parent.add(m);m.position.z=z;return m
}
function wheel(z){
 const s=new T.Shape(),r=z/2
 for(let j=0;j<z;j++)for(const [a,b] of [[-.5,-.67],[-.32,-.67],[-.17,.53],[.17,.53],[.32,-.67]]){
  const q=tau*(j+a)/z
  s[j===0&&a===-.5?'moveTo':'lineTo']((r+b)*Math.cos(q),(r+b)*Math.sin(q))
 }
 s.closePath()
 if(z>=20){
  for(let j=0;j<5;j++){
   const a=j*tau/5+.12,b=(j+1)*tau/5-.12
   const hole=new T.Path()
   hole.absarc(0,0,r*.74,a,b,false);hole.absarc(0,0,r*.31,b,a,true);hole.closePath();s.holes.push(hole)
  }
 }
 return new T.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false,curveSegments:16})
}
function resize(){
 const w=host.clientWidth,h=host.clientHeight
 const size=Math.max(112,158*h/w)
 Object.assign(cam,{top:size,bottom:-size,left:-size*w/h,right:size*w/h})
 cam.position.set(iso?140:0,iso?-300:0,500);cam.up.set(0,1,0);cam.lookAt(0,0,iso?25:0);cam.updateProjectionMatrix()
 renderer.setSize(w,h,false)
}
new ResizeObserver(resize).observe(host)
function clear(){
 root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
 root.clear()
}
function draw(){
 clear()
 const layer=+$('layer').value
 for(const n of world.nodes){
  const p=n.p,group=new T.Group()
  group.position.set(p.x,p.y,0);root.add(group);n.group3=group
  const color=n.group.reason&&n.group.reason!=='동력 경로 없음'?0xff7161:n.i===index?0xffbf59:!n.group.reason?0x65d1bf:0x81969f
  p.gears.forEach((z,l)=>{
   if(!z||layer!==-1&&layer!==l)return
   const body=mesh(group,wheel(z),color,l*(iso?17:2))
   body.rotation.z=n.phase[l]
   body.material.color.multiplyScalar(.55+l*.15)
   mesh(body,new T.TorusGeometry(z*.429,.22,5,90),0xf3d6a4,1.51)
   mesh(body,new T.TorusGeometry(Math.max(1.8,z*.135),.24,6,56),0x344449,1.54)
   if(!iso&&layer===-1&&z<=16){
    const mark=mesh(group,new T.TorusGeometry(z/2,.27,5,60),0xffefb0,9)
    mark.material.depthTest=false;mark.renderOrder=8
   }
   const dot=mesh(body,new T.BoxGeometry(.75,z*.11,.2),0x142333,1.5)
   dot.position.y=z*.42
  })
  const height=iso?56:10
  mesh(group,new T.CylinderGeometry(1,1,height,20).rotateX(Math.PI/2),0xe0c490,height/2)
  const el=document.createElement('canvas');el.width=el.height=96
  const ctx=el.getContext('2d')
  ctx.fillStyle='#09151e';ctx.beginPath();ctx.arc(48,48,44,0,tau);ctx.fill()
  ctx.strokeStyle=n.errors.length?'#ff5745':'#f4ddac';ctx.lineWidth=5;ctx.stroke()
  ctx.textAlign='center';ctx.fillStyle='white';ctx.font='bold 48px sans-serif';ctx.fillText(n.i+1,48,65)
  const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(el),depthTest:false}))
  label.scale.setScalar(9);label.position.z=height;label.renderOrder=10;group.add(label)
 }
}
const hand=$('hand')
function output(){
 const c=hand.getContext('2d'),n=world.nodes[index]
 c.clearRect(0,0,280,108)
 if(!n)return
 c.strokeStyle='#6b8589';c.lineWidth=1
 c.beginPath();c.arc(53,54,45,0,tau);c.stroke()
 for(let i=0;i<60;i++){
  const a=tau*i/60
  c.beginPath();c.moveTo(53+44*Math.cos(a),54+44*Math.sin(a))
  c.lineTo(53+(i%5?41:37)*Math.cos(a),54+(i%5?41:37)*Math.sin(a));c.stroke()
 }
 c.strokeStyle='#ffbd72';c.lineWidth=2;c.beginPath();c.moveTo(53,54)
 c.lineTo(53-36*Math.sin(n.angle),54-36*Math.cos(n.angle));c.stroke()
 c.fillStyle='#e6eeee';c.font='13px system-ui'
 c.fillText('축 '+(index+1)+'  ·  출력 바늘',114,34)
 c.fillStyle='#72dfcd';c.font='bold 17px system-ui'
 c.fillText((elapsed?n.angle/tau*60000/elapsed:0).toFixed(4)+' rpm',114,62)
 c.font='12px system-ui';c.fillText('평균 · 반시계가 양수',114,84)
}
const axis=i=>'축 '+(i+1)
function controls(){
 const p=parts[index]
 $('kit').hidden=!p
 if(p){
  $('x').value=p.x.toFixed(4);$('y').value=p.y.toFixed(4);$('kind').value=p.kind
  p.gears.forEach((z,j)=>$('g'+j).value=z)
 }
 $('undo').disabled=!history.length
 $('list').replaceChildren(...world.nodes.map(n=>{
  const b=document.createElement('button')
  const g=n.group
  b.textContent=axis(n.i)+'　'+kinds[n.p.kind]
  b.className=index===n.i?'on':''
  const flag=document.createElement('b')
  flag.textContent=g.reason?(g.reason==='동력 경로 없음'?'—':'잠김'):(n.ratio>0?'↺':'↻')
  b.append(flag);b.onclick=()=>{index=n.i;controls();draw()};return b
 }))
 const n=world.nodes[index]
 $('pairs').replaceChildren()
 $('status').textContent=n?axis(index)+' · '+(n.group.reason||(n.group.reg?'조속 연결':n.group.src.p.kind==='motor'?'펄스 구동':'자유 회전')):'축을 추가하세요'
 if(!n)return
 const g=n.group
 const path=document.createElement('p')
 path.textContent='연결 그룹　'+g.list.map(x=>x.i+1).join(' · ')+(g.src?'　|　구동축 '+(g.src.i+1):'')
 $('pairs').append(path)
 for(const m of world.nodes){
  if(m===n)continue
  const d=Math.hypot(m.p.x-p.x,m.p.y-p.y)
  m.p.gears.forEach((z,l)=>{
   if(!z||!p.gears[l])return
   const t=(z+p.gears[l])/2,gap=d-t
   const b=document.createElement('button')
   b.textContent='L'+(l+1)+' ↔ '+axis(m.i)+'　'+d.toFixed(2)+' / '+t+' mm　'+(Math.abs(gap)<=.050000001?'연결':gap<0?'간섭':'이격')
   b.title='이 축에 맞춤'
   b.onclick=()=>edit(()=>{
    const a=Math.atan2(p.y-m.p.y,p.x-m.p.x)
    p.x=m.p.x+t*Math.cos(a);p.y=m.p.y+t*Math.sin(a)
   })
   $('pairs').append(b)
  })
 }
}
function build(){
 validate(parts)
 index=Math.min(parts.length-1,Math.max(0,index))
 world=assemble(parts);elapsed=0;controls();draw()
}
function edit(fn){
 const old=structuredClone(parts)
 try{fn();validate(parts);history.push(old);if(history.length>60)history.shift();$('info').textContent='';build()}
 catch(e){parts=old;build();$('info').textContent=e.message}
}
for(const [k,name] of Object.entries(kinds))$('kind').add(new Option(name,k))
for(let j=0;j<4;j++){
 $('layer').add(new Option('층 '+(j+1),j))
 const label=document.createElement('label'),input=document.createElement('input')
 label.textContent='L'+(j+1)+' · 잇수'
 Object.assign(input,{type:'number',id:'g'+j,min:0,max:120})
 input.onchange=()=>edit(()=>{parts[index].gears[j]=input.valueAsNumber})
 label.append(input);$('gears').append(label)
}
$('kind').onchange=e=>edit(()=>{parts[index].kind=e.target.value})
for(const k of ['x','y'])$(k).onchange=e=>edit(()=>{parts[index][k]=e.target.valueAsNumber})
$('add').onclick=()=>edit(()=>{
 const gears=[0,0,0,0];gears[Math.max(0,+$('layer').value)]=32
 let x=-120,y=72
 for(let j=0;j<80;j++){x=-120+j%8*34;y=72-Math.floor(j/8)*16;if(!parts.some(p=>Math.hypot(p.x-x,p.y-y)<12))break}
 index=parts.push({x,y,kind:'none',gears})-1
})
$('fit').onclick=()=>edit(()=>snap(parts,index))
$('del').onclick=()=>edit(()=>parts.splice(index,1))
$('reset').onclick=()=>edit(()=>{parts=sample();index=2})
$('clear').onclick=()=>edit(()=>{parts=[]})
$('undo').onclick=()=>{if(history.length){parts=history.pop();build()}}
$('layer').onchange=draw
for(const k of ['front','iso'])$(k).onclick=()=>{
 iso=k==='iso';$('iso').classList.toggle('on',iso);$('front').classList.toggle('on',!iso);resize();draw()
}
function point(e){
 const r=canvas.getBoundingClientRect()
 return [(2*(e.clientX-r.left)/r.width-1)*cam.right,(1-2*(e.clientY-r.top)/r.height)*cam.top]
}
canvas.onpointerdown=e=>{
 if(iso||drag)return
 const [x,y]=point(e)
 const p=parts.findLast(p=>Math.hypot(p.x-x,p.y-y)<6)
 if(!p)return
 index=parts.indexOf(p);drag={x:p.x-x,y:p.y-y,old:structuredClone(parts),moved:false}
 canvas.setPointerCapture(e.pointerId);draw();controls()
}
canvas.onpointermove=e=>{
 if(!drag)return
 const [x,y]=point(e),p=parts[index]
 drag.moved=true
 p.x=Math.min(150,Math.max(-150,x+drag.x));p.y=Math.min(100,Math.max(-100,y+drag.y))
 world.nodes[index].group3.position.set(p.x,p.y,0)
 $('x').value=p.x.toFixed(3);$('y').value=p.y.toFixed(3)
}
canvas.onlostpointercapture=()=>{
 if(!drag)return
 if(drag.moved){
  history.push(drag.old)
  if($('snap').checked)snap(parts,index)
  build()
 }
 drag=null
}
const key='horology.free.v1'
const data=()=>JSON.stringify({format:key,parts})
function load(str){
 try{
  const d=JSON.parse(str)
  if(d?.format!==key)throw Error('자유 조립 파일이 아닙니다.')
  validate(d.parts);edit(()=>{parts=d.parts;index=0})
 }catch(e){$('info').textContent=e.message}
}
$('save').onclick=()=>{try{localStorage.setItem(key,data());$('info').textContent='이 브라우저에 저장됨'}catch{$('info').textContent='저장 실패 · JSON을 내려받으세요'}}
$('load').onclick=()=>load(localStorage.getItem(key))
$('out').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data()],{type:'application/json'}));a.download='free-assembly.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('open').onclick=()=>$('file').click()
$('file').onchange=async e=>{const f=e.target.files[0];if(f&&f.size<100000)load(await f.text());e.target.value=''}
function play(b){run=b;$('run').textContent=b?'정지':'재생'}
$('run').onclick=()=>play(!run)
$('restart').onclick=()=>{build();play(true)}
function advance(t){for(let j=0;j<t;j++){step(world);elapsed++}}
$('one').onclick=()=>{play(false);advance(1000)}
let last=performance.now(),carry=0
function frame(now){
 if(!drag&&run&&!document.hidden){
  carry+=Math.min(250,Math.max(0,now-last))*Number($('speed').value)
  advance(Math.floor(carry));carry%=1
 }
 last=now
 for(const n of world.nodes)n.group3.rotation.z=n.angle
 const n=world.nodes[index],g=n?.group
 $('clock').textContent=(elapsed/1000).toFixed(3)+' s'
 $('badge').textContent=iso?'3D · 층 간격 확대 표시':'XY · 중심 드래그　/　격자 10 mm'
 $('read').textContent=n?axis(index)+'　'+(n.angle/tau).toFixed(5)+' 회전　|　'+(g.src?'구동비 '+n.ratio.toFixed(4)+'　·　'+(g.src.p.kind==='motor'?'쿼츠 '+g.beats+'펄스':'잔량 '+(g.fuel/tau).toFixed(5)+'회전　·　'+g.beats+'비트'):'동력원 없음'):'축 추가 → 축 모듈 설정 → 같은 층의 기어를 맞추세요.'
 output();renderer.render(scene,cam);requestAnimationFrame(frame)
}
resize();build();requestAnimationFrame(frame)
