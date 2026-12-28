import {escapeOutline,profile} from '../dynamics/geometry.mjs'
import {fall} from '../dynamics/service.mjs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {STLExporter} from 'three/addons/exporters/STLExporter.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {shaftAngles,hands} from '../dynamics/assembly.mjs'
import {rad} from '../dynamics/train.mjs'
export function scene(host){
  const world=new T.Scene(), camera=new T.OrthographicCamera(-150,150,150,-150,1,4000)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  host.append(renderer.domElement)
  const orbit=new OrbitControls(camera,renderer.domElement)
  const light=new T.DirectionalLight(0xffebcc,3)
  light.position.set(-200,300,260)
  world.add(light,new T.HemisphereLight(0xfff8eb,0x7797a8,1.65))
  const brass=0xcb9143, gold=0xf2c97f, steel=0x83969b, dark=0x273437
  function mesh(parent,geo,color,x,y,z){
    const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:.39,roughness:.32}))
    parent.add(m);m.position.set(x,y,z);return m
  }
  function bar(parent,x,y,z,w,h,t,color){
    return mesh(parent,new T.BoxGeometry(w,h,t),color,x,y,z)
  }
  function disc(parent,x,y,z,r,h,color){
    const m=mesh(parent,new T.CylinderGeometry(r,r,h,64),color,x,y,z)
    m.rotation.x=Math.PI/2;return m
  }
  function group(parent,x,y,z){
    const m=new T.Group();parent.add(m);m.position.set(x,y,z);return m
  }
  function wheel(parent,R,n,z,depth,escape=false){
    const shape=new T.Shape()
    const root=escape?25:R-1.2
    if(escape){
      escapeOutline().forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y))
    }else for(let i=0;i<n;i++)for(const [offset,radius] of [[-.5,root],[-.27,root],[-.16,R+1],[.16,R+1],[.27,root]]){
      const angle=(i+offset)*(Math.PI*2/n)
      const radiusAtTip=escape&&radius>root?30:radius
      const a=escape&&radius>root?i*2*Math.PI/n+Math.sign(offset)*.0025:angle
      if(i===0&&offset===-.5)shape.moveTo(root*Math.cos(a),root*Math.sin(a))
      else shape.lineTo(radiusAtTip*Math.cos(a),radiusAtTip*Math.sin(a))
    }
    shape.closePath()
    if(R>10){
      const hole=new T.Path()
      hole.absarc(0,0,root-3,0,Math.PI*2,true);shape.holes.push(hole)
      const count=n===96?6:5
      for(let i=0;i<count;i++){
        const arm=group(parent,0,0,z)
        arm.rotation.z=i*2*Math.PI/count
        bar(arm,0,(root-2)/2,0,R*.073,root-2,depth,brass)
      }
    }
    mesh(parent,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:48}),R>10?brass:steel,0,0,z-depth/2)
    disc(parent,0,0,z,R>10?R*.16:2,depth+1,gold)
  }
  const frame=group(world,0,0,-9)
  for(const side of [-1,1])bar(frame,side*61,75,0,6,260,5,dark)
  for(const y of [-50,0,54,99,141.5,184,200]){
    bar(frame,0,y,0,125,6,4,dark)
    for(const x of [-61,61])disc(frame,x,y,4,3,4,gold)
  }
  const shafts=[0,54,99,141.5].map((y,i)=>{
    const axis=group(world,0,y,0)
    wheel(axis,[48,40,37.5,30][i],[96,80,75,30][i],i*8,2,i===3)
    if(i)wheel(axis,i===1?6:5,i===1?12:10,(i-1)*8,3)
    disc(axis,0,0,10,1.6,45,steel)
    return axis
  })
  const anchor=group(world,0,183.9264,28)
  for(const sign of [-1,1]){
    const arm=group(anchor,0,0,0)
    arm.rotation.z=sign*.79
    bar(arm,0,-14,0,3,28,2,steel)
    const outline=profile(sign)
    const tip=new T.Shape()
    outline.forEach(([x,y],i)=>i?tip.lineTo(x,y):tip.moveTo(x,y))
    tip.lineTo(22*sign,-19);tip.closePath()
    mesh(anchor,new T.ExtrudeGeometry(tip,{depth:2,bevelEnabled:false}),gold,0,0,-5)
  }
  disc(anchor,0,0,2,4,4,brass)
  const rod=group(world,0,183.9264,-85)
  bar(rod,0,-500,0,5,1000,4,gold)
  const bob=disc(rod,0,-994,0,40,10,brass)
  const cord=bar(world,9.8,-100,-32,1,200,1,steel)
  const weight=disc(world,9.8,-105,-32,15,24,gold)
  const dial=group(world,95,100,35)
  disc(dial,0,0,0,27,2,dark)
  for(let i=0;i<60;i++){
    const mark=group(dial,0,0,2);mark.rotation.z=i*Math.PI/30
    bar(mark,0,24,0,.6,i%5?1:3,.5,gold)
  }
  const needles=[22,19,13].map((l,i)=>{
    const n=group(dial,0,0,6-i)
    bar(n,0,l/2,0,i+0.7,l,.5,[0xf08058,0xe8ede4,gold][i]);return n
  })
  let size=315
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    const half=Math.max(size,size*.87*h/w)/2
    camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right
    camera.updateProjectionMatrix();renderer.setSize(w,h)
  }
  new ResizeObserver(resize).observe(host)
  function view(full){
    size=full?1160:315
    const y=full?-320:75
    camera.position.set(0,y,1500);camera.zoom=1;orbit.target.set(0,y,0);orbit.update();resize()
  }
  view(false)
  const parts=[...shafts,anchor,rod,dial]
  let selected=3
  function select(id){
    selected=id
    parts.forEach((part,i)=>part.traverse(m=>{
      if(m.material)m.material.emissive.setHex(i===id?0x352008:0)
    }))
  }
  select(selected)
  async function exportPart(type){
    if(type==='PNG')return new Promise(resolve=>renderer.domElement.toBlob(resolve))
    const part=parts[selected].clone()
    part.position.set(0,0,0)
    part.rotation.set(0,0,0)
    if(type==='STL'){
      part.updateMatrixWorld(true)
      return new STLExporter().parse(part,{binary:true})
    }
    part.scale.setScalar(.001)
    return new GLTFExporter().parseAsync(part,{binary:true})
  }
  return {view,select,exportPart,
    hide(value){parts[selected].visible=!value},
    section(enabled){renderer.clippingPlanes=enabled?[new T.Plane(new T.Vector3(1,0,0),0)]:[]},
    draw({s,p},spread){
    ;(s.axes??shaftAngles(s)).forEach((a,i)=>{
      shafts[i].rotation.z=a+(i===3?(p.side===1?42.5:132.5)*rad:0)
      shafts[i].position.z=spread?i*35:0
    })
    anchor.position.z=28+(spread?140:0)
    anchor.rotation.z=s.anchor??s.a;rod.rotation.z=s.a;bob.position.y=-p.bob*1000
    weight.position.y=-105-(s.fall??fall(s))*1000
    cord.position.y=weight.position.y/2;cord.scale.y=-weight.position.y/200
    hands(s.x).forEach((a,i)=>needles[i].rotation.z=a)
    orbit.update();renderer.render(world,camera)
  }}
}
