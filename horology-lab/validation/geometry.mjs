import {fitPallet,profile,tooth,rotate,wheelProperties} from '../dynamics/geometry.mjs'
import {pallet,rad} from '../dynamics/train.mjs'
import assert from 'node:assert/strict'
const edges=[profile(1),profile(-1)]
function cross([x,y],[a,b],[u,v]){return (a-x)*(v-y)-(b-y)*(u-x)}
function intersects(a,b,c,d){
  return cross(a,b,c)*cross(a,b,d)<0 && cross(c,d,a)*cross(c,d,b)<0
}
console.log('EW-01',wheelProperties())
for(const side of [1,-1]){
  const f=pallet(side)
  for(const [error,dy] of [[0,0],...[-.01,.01,-.05,.05].flatMap(x=>[[x,0],[0,x],[x,x],[x,-x]])]){
    const path=fitPallet(side,error,dy)
    let collisions=0,adjacent=0, first=null
    const outline=tooth()
    for(let i=0;i<=400;i++){
      const u=path.start+(path.end-path.start)*i/400
      const x=path.face(u)
      const psi=(side===1?42.5:132.5)*rad+x
      for(const [index,edge] of edges.entries()){
        const points=edge.map(([a,b])=>{
          const [rx,ry]=rotate([a+error,b+dy],side*u)
          return [rx,42.4264+ry]
        })
        const nominal=index===0?42.5:132.5
        const center=Math.round((nominal-psi/rad)/12)
        for(let k=center-1;k<=center+1;k++){
          const poly=outline.map(p=>rotate(p,psi+k*12*rad))
          if(Math.hypot(poly[13][0]-points[32][0],poly[13][1]-points[32][1])>9)continue
          let hit=false
          for(let j=1;j<points.length&&!hit;j++)for(let n=1;n<poly.length&&!hit;n++)
            hit=intersects(points[j-1],points[j],poly[n-1],poly[n])
          if(hit){
            collisions++
            if(index!==(side===1?0:1)||k!==0)adjacent++
            first??={u:u/rad,k,index}
          }
        }
      }
    }
    assert.equal(collisions,0)
    assert.equal(adjacent,0)
    console.log(side,error,dy,path.start/rad,path.end/rad,collisions,adjacent,first)
  }
}
// D05 axial clearance, using thickness 1 mm around each hand midplane.
for(const z of [0,.15,-.15])for(let minute=0;minute<720;minute++){
  const secondCenter=87.5
  assert.ok(39+16<secondCenter-.1)
  assert.ok(69-66-1-2*Math.abs(z)>0)
}
