import {g,r,ratios} from './train.mjs'

export function hands(x) {
  return [-x,-x/60,-x/720]
}

// kg m² about the seconds, minutes and hours axes. Diagnostic preset.
export function withDisplay(inertias, loads=[2e-7,6e-7,4e-7]) {
  const [a,b,c,d]=inertias
  return [a,b+loads[1]+loads[2]/144,c,d+loads[0]]
}

// Independent free-train fixture. Generalized coordinates are four shaft
// angles and the downward displacement. Positive gaps allow separation.
export function assembly(p, backlash=0) {
  const constraints=[]
  function add(name,j,gap,bilateral=false) {
    constraints.push({name,j,gap,bilateral})
  }
  for(const [i,R,P] of [[0,.048,.006],[1,.040,.005],[2,.0375,.005]]){
    const j=[0,0,0,0,0]
    j[i]=R;j[i+1]=P
    add('mesh'+i,j,backlash/2,!backlash)
    if(backlash)add('reverse'+i,j.map(x=>-x),backlash/2)
  }
  add('wire',[-r,0,0,0,-1],0)
  add('floor',[0,0,0,0,-1],p.height)
  return {q:[0,0,0,0,0],v:[0,0,0,0,0],M:[...p.inertias,p.mass],constraints}
}
function dot(a,b){return a.reduce((sum,x,i)=>sum+x*b[i],0)}
export function stepAssembly(a,h,torque=0){
  const {M,constraints,q}=a
  const v=a.v.slice()
  v[4]+=g*h
  v[3]+=torque*h/M[3]
  const rows=constraints.map(c=>({...c,impulse:0,
    gap:c.gap+dot(c.j,q),inverse:c.j.map((x,i)=>x/M[i])}))
  for(let iter=0;iter<500;iter++){
    let error=0
    for(const row of rows){
      const speed=dot(row.j,v)+row.gap/h
      const next=row.impulse-speed/dot(row.j,row.inverse)
      const delta=(row.bilateral?next:Math.max(0,next))-row.impulse
      row.impulse+=delta
      for(let i=0;i<v.length;i++)v[i]+=delta*row.inverse[i]
      error=Math.max(error,Math.abs(delta))
    }
    if(error<1e-16){
      a.v=v
      a.q=q.map((x,i)=>x+h*v[i])
      return Object.fromEntries(rows.map(row=>[row.name,row.impulse/h]))
    }
  }
  throw Error('윤열 구속 수렴 실패')
}

export function shaftAngles(s){return ratios.map(b=>b*s.x)}
