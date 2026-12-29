import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {STLExporter} from 'three/addons/exporters/STLExporter.js'
import {parts} from '../cad/design.mjs'
import {shaftAngles} from '../dynamics/assembly.mjs'
import {fall} from '../dynamics/service.mjs'

const groups=[
  ['탈진기','Escapement',/^(EW|PL|anchor|counter|fork)/],
  ['윤열','Gear train',/^(GW|PN|AR)/],
  ['동력','Drive',/^(DR|flange|ratchet|pawl|weight)/],
  ['진자','Pendulum',/^(rod|bob)/],
  ['표시계','Display',/^(DS|reverse|output|intermediate|sleeve|M|display|stud|hour|minute|second)/],
  ['프레임','Frame',/.*/]
]
export const categories=groups.map(([ko,en])=>[ko,en])
const labels={EW:'탈진차',PL:'팰릿',anchor:'앵커',counter:'평형추',fork:'크러치',GW:'기어',PN:'피니언',AR:'회전축',DR:'드럼',flange:'플랜지',ratchet:'래칫',pawl:'폴',weight:'동력추',rod:'진자봉',bob:'진자추',DS:'표시 구동차',reverse:'역전차',output:'출력축',intermediate:'중간축',sleeve:'슬리브',M:'분침 윤열',display:'문자판',stud:'지주',hour:'시침',minute:'분침',second:'초침',BR:'부싱',screw:'나사',plate:'기판',post:'기둥'}
const names={EW:'Escape wheel',PL:'Pallet',GW:'Gear',PN:'Pinion',AR:'Arbor',DR:'Drum',DS:'Display wheel',BR:'Bearing',M:'Motion work',bob:'Pendulum bob',rod:'Pendulum rod'}
export const catalog=parts.map(p=>{
  const k=p.id.match(/^[a-zA-Z]+/)[0]
  return {...p,group:groups.findIndex(g=>g[2].test(p.id)),ko:labels[k],en:names[k]??k[0].toUpperCase()+k.slice(1)}
})
const vec=points=>points.map(([x,y])=>new T.Vector2(x,y))
export function scene(host,pick){
  const world=new T.Scene(),camera=new T.OrthographicCamera(-150,150,150,-150,1,8000)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
  const canvas=renderer.domElement
  host.append(canvas)
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.toneMapping=T.ACESFilmicToneMapping
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  world.environment=pm.fromScene(room,.025).texture
  pm.dispose();room.dispose()
  const orbit=new OrbitControls(camera,canvas)
  orbit.minZoom=.15;orbit.maxZoom=100;orbit.zoomToCursor=true
  let dirty=true,last=''
  orbit.addEventListener('change',()=>dirty=true)
  canvas.addEventListener('webglcontextrestored',()=>dirty=true)
  for(const [x,y,z,c,v] of [[-2,4,3,0xffefd8,2],[3,1,-2,0xb2daff,3]]){
    const light=new T.DirectionalLight(c,v);light.position.set(x,y,z);world.add(light)
  }
  const palette={brass:0xdba14c,bronze:0xcd7444,steel:0xadc1ce,aluminium:0xd4dce3}
  const meshes=catalog.map(p=>{
    const shape=new T.Shape(vec(p.outline))
    shape.holes=p.holes.map(h=>new T.Path(vec(h)))
    const geo=new T.ExtrudeGeometry(shape,{depth:p.height,bevelEnabled:false})
    geo.translate(0,0,-p.height/2);geo.computeBoundingBox()
    const color=/^(plate|display|post)/.test(p.id)?0x324451:p.id==='second'?0xff774b:palette[p.material]
    const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:.82,roughness:.29}))
    // Directional satin finish in local millimetres, independent of physics and export geometry.
    m.material.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint=position;')
      shader.fragmentShader='varying vec3 localPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float azimuth=atan(localPoint.y,localPoint.x+0.00001);
        float rings=sin(length(localPoint.xy)*17.)*.035;
        float satin=.66+.22*cos(azimuth*2.+.6)+.12*sin(azimuth*4.)+rings;
        diffuseColor.rgb*=satin;
      `)
    }
    m.name=p.id;world.add(m)
    const edge=new T.LineSegments(new T.EdgesGeometry(geo,35),new T.LineBasicMaterial({color:p.material==='brass'?0xffdc91:0xe3f5ff,transparent:true,opacity:.23}))
    m.add(edge)
    return m
  })
  const wire=new T.Mesh(new T.BoxGeometry(.5,1,.5),new T.MeshStandardMaterial({color:0x9fafa7}))
  world.add(wire)
  let selected=parts.findIndex(p=>p.id==='EW-01'),size=298,width=218,cut=false
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    const half=Math.max(size,width*h/w)/2
    camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right
    camera.updateProjectionMatrix();renderer.setSize(w,h);dirty=true
  }
  new ResizeObserver(resize).observe(host)
  function view(mode){
    let center=new T.Vector3(0,69,8),dir=new T.Vector3(.54,.24,1)
    size=300;width=220
    if(mode==='front')dir.set(0,0,1)
    if(mode==='side')dir.set(1,0,0)
    if(mode==='rear')dir.set(0,0,-1)
    if(mode==='full'){size=1990;center.set(0,-700,0);dir.set(.23,0,1)}
    if(mode==='contact'){size=86;width=95;center.set(0,158,24);dir.set(0,0,1)}
    if(mode==='focus'){
      const m=meshes[selected],box=new T.Box3().setFromObject(m)
      center=box.getCenter(new T.Vector3())
      size=width=Math.max(8,box.getSize(new T.Vector3()).length()*1.25)
      dir=camera.position.clone().sub(orbit.target)
    }
    camera.position.copy(center).addScaledVector(dir.normalize(),3200)
    camera.zoom=1;orbit.target.copy(center);orbit.update();resize()
  }
  view('iso')
  let start
  canvas.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]})
  canvas.addEventListener('click',e=>{
    if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
    const b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
    ray.setFromCamera({x:(e.clientX-b.left)*2/b.width-1,y:1-(e.clientY-b.top)*2/b.height},camera)
    const hit=ray.intersectObjects(meshes.filter(m=>m.visible),false).find(h=>!cut||h.point.x>=0)
    if(hit)pick(meshes.indexOf(hit.object))
  })
  canvas.addEventListener('dblclick',()=>view('focus'))
  function configure({part,hidden,solo,layers,section}){
    selected=part;cut=section
    renderer.clippingPlanes=cut?[new T.Plane(new T.Vector3(1,0,0),0)]:[]
    meshes.forEach((m,i)=>{
      const p=catalog[i]
      m.visible=solo?i===part:!hidden.includes(i)&&layers.includes(p.group)
      m.material.emissive.setHex(i===part?0x693607:0)
      const line=m.children[0].material
      line.opacity=i===part?.88:.23
      line.color.setHex(i===part?0xffedb9:p.material==='brass'?0xffdc91:0xe3f5ff)
    })
    wire.visible=!solo&&layers.includes(2)&&meshes.at(-1).visible;dirty=true
  }
  async function exportPart(type){
    if(type==='PNG')return new Promise(resolve=>canvas.toBlob(resolve))
    const part=meshes[selected].clone(false)
    part.visible=true;part.position.set(0,0,0);part.rotation.set(0,0,0)
    if(type==='STL'){part.updateMatrixWorld(true);return new STLExporter().parse(part,{binary:true})}
    part.scale.setScalar(.001)
    return new GLTFExporter().parseAsync(part,{binary:true})
  }
  const tags=['anchor','EW-01','GW-03','GW-02','GW-01'].map((id,n)=>{
    const i=parts.findIndex(p=>p.id===id)
    const el=document.createElement('button')
    el.className='tag '+(n%2?'left':'right')
    el.onclick=()=>pick(i)
    host.append(el)
    return {el,i,n}
  })
  let annotate=true,english=false
  function draw({s,p},spread){
    const stamp=[s.t,s.a,s.x,s.fall,s.lift,p.bob,p.side,spread].join('/')
    if(stamp===last&&!dirty)return
    last=stamp
    const axes=s.axes??shaftAngles(s),drop=(s.fall??fall(s))*1000
    const minute=-axes[1],second=-axes[3]
    const angles={reverse54:minute,output54:minute,M1:minute,M2:-minute/3,M3:-minute/3,intermediate:-minute/3,M4:minute/12,sleeve:minute/12,hour:minute/12,minute,second,'reverse141.5':second,'output141.5':second,rod:s.a,bob:s.a}
    meshes.forEach((m,i)=>{
      const q=parts[i],id=q.id
      m.position.set(q.x,q.y,q.z*(1+spread*2.5))
      m.rotation.z=q.angle+(q.axis===4?(s.anchor??s.a):axes[q.axis]??angles[id]??0)
      if(id==='EW-01'&&p.side===-1)m.rotation.z+=Math.PI/2
      if(id==='bob'){m.position.x=Math.sin(s.a)*p.bob*1000;m.position.y=183.9264-Math.cos(s.a)*p.bob*1000}
      if(id==='weight')m.position.y=-drop
    })
    wire.position.set(9.8,-(75+drop)/2,-32*(1+spread*2.5));wire.scale.y=75+drop
    orbit.update();renderer.render(world,camera)
    const w=host.clientWidth,h=host.clientHeight
    const occupied=[]
    for(const {el,i,n} of tags){
      const mesh=meshes[i],q=catalog[i]
      const point=mesh.position.clone().project(camera)
      const x=(point.x+1)*w/2,y=(1-point.y)*h/2
      const dx=Math.min(w*.23,185)
      el.hidden=!annotate||!mesh.visible||w<560||y<20||y>h-20||x<dx+65||x>w-dx-65||occupied.some(t=>t.n%2===n%2&&Math.abs(t.y-y)<36)
      if(el.hidden)continue
      occupied.push({n,y})
      el.style.top=y+'px'
      el.style.left=(x+(n%2?-dx:dx))+'px'
      el.style.setProperty('--reach',(dx-5)+'px')
      el.textContent=(english?q.en:q.ko)+' · '+q.id
      el.classList.toggle('chosen',i===selected)
    }
    dirty=false
  }
  return {view,configure,draw,exportPart,labels(on,en){annotate=on;english=en;dirty=true},zoom(factor){
    camera.zoom=T.MathUtils.clamp(camera.zoom*factor,.15,100);camera.updateProjectionMatrix();dirty=true
  }}
}
