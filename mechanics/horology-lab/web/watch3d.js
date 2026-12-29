import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {tau,angle,clockTime,dateOf} from '../dynamics/watches.mjs'

const steel=0xb3c0c9,gold=0xe3a64e,pale=0xffdc92,ink=0x18232d,dark=0x3c505b,red=0xbc194c,copper=0xc96a38
const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)]
export function studio(host,pick){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-60,60,60,-60,.1,900)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.76;scene.environmentIntensity=.47
 const canvas=renderer.domElement;host.append(canvas)
 const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer)
 scene.environment=pm.fromScene(env,.03).texture;env.dispose();pm.dispose()
 for(const [x,y,z,c,k] of [[-3,5,2,0xfff1da,1.5],[3,-1,2,0xc7deff,.85]]){
  const l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)
 }
 const orbit=new OrbitControls(cam,canvas)
 orbit.minZoom=.5;orbit.maxZoom=15;orbit.zoomToCursor=true
 let root,parts={},materials={},update,face,back,caseRing,crown,selected='',dirty=true
 orbit.addEventListener('change',()=>dirty=true)
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  cam.top=Math.max(61,68*h/w);cam.bottom=-cam.top;cam.right=cam.top*w/h;cam.left=-cam.right
  cam.updateProjectionMatrix();renderer.setSize(w,h);dirty=true
 }
 new ResizeObserver(resize).observe(host)
 function home(front=false,expanded=false){
  cam.position.set(expanded?190:front?0:25,expanded?-130:front?0:-48,expanded?160:260);cam.zoom=expanded?.84:1;orbit.target.set(0,0,expanded?15:2);orbit.update();resize()
 }
 const group=(parent,x=0,y=0,z=0)=>{
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 function mesh(parent,geo,c,x=0,y=0,z=0){
  let mat=materials[c]
  if(!mat){
   mat=materials[c]=new T.MeshStandardMaterial({color:c,metalness:c===red?.35:.83,roughness:c===ink?.49:.29})
   mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 pt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npt=position;')
    shader.fragmentShader='varying vec3 pt;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float a=atan(pt.y,pt.x+.0001);
     diffuseColor.rgb*=.69+.25*cos(2.*a+.7)+.11*sin(4.*a)+.04*cos(length(pt.xy)*22.);
    `)
   }
  }
  const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);parent.add(obj);return obj
 }
 function disk(g,x,y,z,r,h,c){
  return mesh(g,new T.CylinderGeometry(r,r,h,r>5?96:28).rotateX(Math.PI/2),c,x,y,z)
 }
 function box(g,x,y,z,w,h,d,c,a=0){
  const m=mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z);m.rotation.z=a;return m
 }
 function ring(g,r,z,c,t=.15){
  return mesh(g,new T.TorusGeometry(r,t,8,112),c,0,0,z)
 }
 function solid(g,shape,z,h,c,b=.09){
  return mesh(g,new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:48}),c,0,0,z)
 }
 function arc(g,ri,ro,start,end,z,h,c){
  const a=new T.Shape();a.absarc(0,0,ro,start,end,false);a.absarc(0,0,ri,end,start,true);a.closePath()
  return solid(g,a,z,h,c)
 }
 function label(g,text,x,y,z,w,color='#eed5a1'){
  const el=document.createElement('canvas');el.width=512;el.height=80
  const ctx=el.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.font='bold 48px serif';ctx.fillText(text,256,40,500)
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(w,w/6.4),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  m.position.set(x,y,z);g.add(m);return {m,ctx,map}
 }
 function screw(g,x,y,z,r=1.45){
  disk(g,x,y,z,r+.22,.21,ink);disk(g,x,y,z+.22,r,.28,steel)
  box(g,x,y,z+.38,r*1.86,r*.23,.06,ink,(x+y)*.37)
 }
 function jewel(g,x,y,z){
  disk(g,x,y,z,1.85,.4,gold);disk(g,x,y,z+.3,1.36,.35,red);disk(g,x,y,z+.55,.45,.3,steel)
 }
 function cog(g,x,y,z,r,n,c=gold,arms=5){
  const q=group(g,x,y,z),shape=new T.Shape()
  const tooth=r/n*2
  for(let i=0;i<n;i++)for(const [j,k] of [[0,0],[.18,0],[.29,1],[.66,1],[.79,0]]){
   const v=polar(r-tooth*(1-k),tau*(i+j)/n)
   if(i+j)shape.lineTo(...v);else shape.moveTo(...v)
  }
  shape.closePath()
  if(arms){
   const hole=new T.Path();hole.absarc(0,0,r*.74,0,tau,true);shape.holes.push(hole)
   for(let i=0;i<arms;i++){
    const a=i*tau/arms
    box(q,...polar(.38*r,a),.29,r*.8,r*.095,.56,c,a)
   }
   ring(q,r*.765,.58,pale,.075)
  }
  solid(q,shape,0,.55,c,.035);disk(q,0,0,.35,r*.21,.9,c)
  disk(q,0,0,.85,r*.13,.36,steel)
  return q
 }
 function coil(g,x,y,z,r,n,color){
  const l=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color}))
  const attr=new T.BufferAttribute(new Float32Array(3*401),3)
  l.geometry.setAttribute('position',attr);l.frustumCulled=false;g.add(l)
  return a=>{
   for(let i=0;i<=400;i++){
    const u=i/400,b=u*n*tau+a*(1-u)
    attr.setXYZ(i,x+Math.cos(b)*r*(.12+.88*u),y+Math.sin(b)*r*(.12+.88*u),z)
   }
   attr.needsUpdate=true
  }
 }
 function build(p){
  if(root){
   const mats=new Set(Object.values(materials))
   root.traverse(m=>{m.geometry?.dispose();if(m.material)mats.add(m.material)})
   mats.forEach(m=>{m.map?.dispose();m.dispose()});scene.remove(root)
  }
  parts={};materials={};root=group(scene);back=group(root);face=group(root);caseRing=group(root)
  function part(id,x=0,y=0,z=0){
   const g=parts[id]=group(back,x,y,z);g.userData.id=id;return g
  }
  disk(caseRing,0,0,-3,51,5,steel)
  for(const [r,t,c] of [[51,.42,steel],[49,1.4,dark],[47.8,.42,steel],[46.7,.3,gold]])ring(caseRing,r,.12,c,t)
  disk(caseRing,0,0,-.5,47,.8,ink)
  for(let i=0;i<120;i++){
   const a=tau*i/120
   box(caseRing,...polar(49,a),1.49,i%5?.42:1,.15,.08,i%5?steel:gold,a)
  }
  crown=group(root,51,0,-2)
  box(crown,1,0,0,6,1.8,1.8,steel)
  const knob=disk(crown,4.8,0,0,3.85,5,steel);knob.rotation.y=Math.PI/2
  for(let i=0;i<32;i++){
   const [y,z]=polar(3.84,i*tau/32);box(crown,4.8,y,z,4.4,.32,.32,dark)
  }
  const base=part('plate')
  for(let i=0;i<7;i++)ring(base,44-i*.35,.03,dark,.065)
  for(let i=0;i<8;i++)screw(base,...polar(44,tau*(i+.25)/8),.2)
  const train=part('train'), layout=p.layout
  const xy=layout?.xy??[[ -16,17],[0,0],[16,13],[26,0],[17,-13]]
  const outer=(i,fallback)=>layout?layout.r[i]+(i===4?.36:.16):fallback
  const center=cog(train,...xy[1],2.35,outer(1,18.7),80)
  const third=cog(train,...xy[2],3.7,outer(2,13.85),p.kit?.third??75)
  const fourth=cog(train,...xy[3],5.05,outer(3,12.65),p.kit?.fourth??60)
  const pinion=(obj,i,r,n)=>{
   const z=layout?.pin[i]??n
   const pin=cog(obj,0,0,-1.35,layout?(z+1)*.16:r,z,steel,0)
   if(layout){
    const [x,y]=xy[i],angle=Math.atan2(y-xy[i-1][1],x-xy[i-1][0])
    pin.rotation.z=angle+Math.PI+(angle*layout.teeth[i-1]-tau*.45)/z
   }
  }
  pinion(third,2,2.65,10);pinion(fourth,3,3.25,10)
  if(!p.quartz)pinion(center,1,8.1,40)
  for(const [x,y] of [[-34,7],[-32,-8],[3,31],[10,-32]])screw(base,x,y,1,1.8)
  const escape=part('escape',...xy[4],5.75)
  const ew=cog(escape,0,0,.65,outer(4,7.45),layout?.teeth[4]??(p.hz?15:24),p.hz?gold:steel,4)
  pinion(ew,4,3.8,18)
  disk(ew,layout?layout.r[4]*.63:4.9,0,.95,1.15,.45,red)
  const bridge=part('bridge')
  const finish=p.id==='2824-2'?0x856339:p.id==='6497-1'?steel:dark
  arc(bridge,36,41,.18,2.68,6,1.1,finish)
  arc(bridge,37,41,3.13,5.89,6,1,finish)
  for(const [x,y] of xy.slice(2)){
   const a=Math.atan2(y,x),r=Math.hypot(x,y)
   box(bridge,...polar((r+39)/2,a),7.1,Math.max(.1,39-r),4.8,1,finish,a)
   disk(bridge,x,y,7.1,2.7,1,dark);jewel(bridge,x,y,7.7)
   screw(bridge,...polar(39,a),7.7,1.15)
  }
  let balance,hair,fork,barrel,spring,rotor
  if(!p.quartz){
   const drive=part('barrel',...xy[0],1)
   barrel=cog(drive,0,0,0,outer(0,16),p.kit?.barrel??78,steel,0)
   const shell=layout?layout.r[0]*.84:13.5
   disk(drive,0,0,1,shell,.6,ink);ring(drive,shell,1.55,gold,.36)
   spring=coil(drive,0,0,1.55,shell-.7,12,0xffca76)
   const ratchet=cog(barrel,0,0,2,6,28,steel,0);screw(ratchet,0,0,1)
  }else{
   const cell=part('battery',-16,17,2)
   disk(cell,0,0,0,16,3,steel);ring(cell,14.7,1.6,pale,.25)
   label(cell,'+ ',0,3,1.7,32,'#172331');label(cell,'1.55 V',0,-4,1.7,22,'#172331')
  }
  if(p.hz){
   const b=part('balance',-14,-17,6)
   balance=group(b);ring(balance,15.2,.4,gold,.88);ring(balance,14.3,.4,pale,.16)
   for(let i=0;i<4;i++){
    const a=i*tau/4+.22
    box(balance,...polar(7.5,a),0,15,1.1,.8,gold,a)
    screw(balance,...polar(15,a),1,.77)
   }
   hair=coil(b,0,0,1.2,11,10,0x93c4f2)
   jewel(b,0,0,1.55)
   fork=part('fork',5,-15,7)
   box(fork,0,0,0,12,1.25,.65,steel)
   for(const k of [-1,1]){
    box(fork,4,k*2,0,4,1,.6,steel,k*.85)
    box(fork,5.6,k*3.3,0,1.5,1,.8,red)
   }
   jewel(fork,0,0,.4)
  }else{
   const circuit=part('circuit',-15,-17,4)
   box(circuit,0,0,0,32,20,1,0x164c47)
   for(let i=0;i<8;i++)box(circuit,-10+i*2,0,.7,.8,11,.35,gold)
   box(circuit,-3,0,1,14,8,1,ink);label(circuit,'32 768 Hz',-3,0,1.6,14)
   disk(circuit,10,0,3,2.4,16,steel).rotation.x=Math.PI/2
   const coilPart=layout?part('actuator',-15,-17,4):circuit
   for(let i=0;i<28;i++)box(coilPart,22,-7+i*.52,1,8,.42,4,i%3?copper:gold)
  }
  if(p.auto){
   rotor=part('rotor',0,0,10)
   arc(rotor,34,45,.12,Math.PI-.12,0,1.6,p.id==='2824-2'?gold:steel)
   arc(rotor,42.6,44,.15,Math.PI-.15,1.7,.18,gold)
   for(const a of [.22,Math.PI-.22]){
    box(rotor,...polar(18,a),.8,37,4.7,1.45,steel,a)
    screw(rotor,...polar(38,a),1.7)
   }
   disk(rotor,0,0,1,6,2,steel);ring(rotor,4.2,2,ink,.7);screw(rotor,0,0,2,2.6)
   label(rotor,'HOROLOGY   /   '+p.id,0,38.1,1.73,27,'#1c2833')
  }
  disk(face,0,0,1,46.5,2,({'2824-2':0x20443c,'6497-1':0x332526,'9R65':0x21325c,'2035':0x282d33})[p.id]??0x153541)
  ring(face,43,2.2,gold,.18);ring(face,35,2.2,steel,.07)
  for(let i=0;i<60;i++){
   const a=tau*i/60
   box(face,...polar(i%5?41:39,a),2.5,i%5?2:6,i%5?.33:1.45,.4,i%5?steel:pale,a)
  }
  label(face,'HOROLOGY',0,20,2.6,30);label(face,p.id,0,-22,2.6,20)
  let calendar,prevDate
  if(p.date){box(face,29,0,2.6,10,7,.3,pale);calendar=label(face,'',29,0,2.85,35)}
  const hands=[23,33,38].map((len,i)=>{
   const h=group(face,0,0,3+i*.75)
   if(i===2&&p.id==='6497-1'){
    h.position.x=-25;len=9;const sub=group(face,-25,0,2.4);ring(sub,10,0,gold)
    for(let j=0;j<12;j++)box(sub,...polar(8.8,j*tau/12),.2,1,.28,.2,pale,j*tau/12)
   }
   box(h,0,(len-4)/2,0,[2.7,1.9,.48][i],len+4,.42,i===2?0xeb754f:pale)
   if(i<2)box(h,0,len*.6,.25,1,len*.6,.1,0xe1f7ec)
   disk(h,0,0,.2,1.5,.4,gold);return h
  })
  update=s=>{
   if(p.kit){
    const {center:u,third:v,fourth:w}=s.axes
    center.rotation.z=-u;third.rotation.z=v;fourth.rotation.z=-w
    ew.rotation.z=s.x
    if(balance){balance.rotation.z=s.a;hair(s.a)
    fork.rotation.z=(s.last||-1)*.13}
    if(barrel){barrel.rotation.z=s.b;spring(16*s.wind/(6*tau))}
    hands[0].rotation.z=-u/12;hands[1].rotation.z=-u;hands[2].rotation.z=-w
    return
   }
   const t=s.display,ct=clockTime(s)
   center.rotation.z=-tau*t/3600;third.rotation.z=tau*t/450;fourth.rotation.z=-tau*t/60
   ew.rotation.z=p.hz?tau*s.ticks/30:p.glide?tau*s.phase:Math.PI*s.ticks
   if(balance){balance.rotation.z=angle(s);hair(angle(s));fork.rotation.z=(s.ticks%2?1:-1)*.13}
   if(rotor)rotor.rotation.z=s.rotor
   if(barrel){barrel.rotation.z=tau*(s.wind-t/3600)/7;spring(16*s.reserve/(p.hours*3600))}
   crown.position.x=51+2*s.crown;crown.rotation.x=s.wind*tau+s.offset/300
   hands.forEach((h,i)=>h.rotation.z=-tau*(i===2?s.display+30:ct)/[43200,3600,60][i])
   if(calendar&&dateOf(s)!==prevDate){
    const {ctx,map}=calendar;prevDate=dateOf(s);ctx.clearRect(0,0,512,80);ctx.fillStyle='#12202b';ctx.font='bold 64px sans-serif';ctx.fillText(prevDate,256,40);map.needsUpdate=true
   }
  }
  selected='';home()
 }
 let start
 canvas.onpointerdown=e=>{start=[e.clientX,e.clientY]}
 canvas.onclick=e=>{
  if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5||face.visible)return
  const b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera({x:(e.clientX-b.left)*2/b.width-1,y:1-(e.clientY-b.top)*2/b.height},cam)
  let m=ray.intersectObjects(Object.values(parts).filter(v=>v.visible),true)[0]?.object
  while(m&&!m.userData.id)m=m.parent
  if(m)pick(m.userData.id)
 }
 function focus(id){
  const g=parts[id];if(!g)return
  const box=new T.Box3().setFromObject(g)
  cam.position.sub(orbit.target);box.getCenter(orbit.target);cam.position.add(orbit.target)
  cam.zoom=Math.min(5,94/Math.max(...box.getSize(new T.Vector3()).toArray()));orbit.update();resize()
 }
 function draw(s,mode,spread,id){
  face.visible=mode==='dial';back.visible=!face.visible
  for(const [key,g] of Object.entries(parts)){
   g.visible=!s.removed.includes(key)&&(mode!=='open'||key!=='rotor')
   g.userData.z??=g.position.z
   g.position.z=g.userData.z+spread*(['plate','train','barrel','battery','escape','fork','circuit','actuator','balance','bridge','rotor'].indexOf(key)*3)
  }
  if(selected!==id){
   selected=id
   for(const [key,g] of Object.entries(parts))g.traverse(m=>{
    if(!m.material?.emissive)return
    if(!m.userData.own){const old=m.material;m.material=old.clone();m.material.onBeforeCompile=old.onBeforeCompile;m.userData.own=true}
    m.material.emissive.setHex(id===key?0x402407:0)
   })
  }
  update(s);orbit.update();renderer.render(scene,cam);dirty=false
 }
 return {build,draw,home,focus,zoom(f){cam.zoom=T.MathUtils.clamp(cam.zoom*f,.5,15);resize()},get dirty(){return dirty}}
}
