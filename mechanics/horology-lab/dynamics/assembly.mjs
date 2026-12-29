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
  // Resolve ground support before testing whether the line still carries load.
  add('floor',[0,0,0,0,-1],p.height)
  add('wire',[-r,0,0,0,-1],0)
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
  // Almost parallel floor and wire constraints can stall sequential projection.
  // Solve the candidate contact set simultaneously from the free velocity.
  const free=a.v.slice()
  free[4]+=g*h
  free[3]+=torque*h/M[3]
  return solveGroup(a,h,rows,free)
}

function solveGroup(a,h,rows,free){
  const active=new Set(rows.filter(row=>row.bilateral||row.impulse>0))
  const speed=(row,v)=>dot(row.j,v)+row.gap/h
  for(let attempt=0;attempt<=rows.length*2;attempt++){
    const group=[...active],n=group.length
    const matrix=group.map(row=>[...group.map(b=>dot(row.j,b.inverse)),-speed(row,free)])
    for(let k=0;k<n;k++){
      const scale=matrix[k][k]
      if(!(scale>1e-14))throw Error('종속 접촉 구속')
      for(let j=k;j<=n;j++)matrix[k][j]/=scale
      for(let i=0;i<n;i++)if(i!==k){
        const factor=matrix[i][k]
        for(let j=k;j<=n;j++)matrix[i][j]-=factor*matrix[k][j]
      }
    }
    for(const row of rows)row.impulse=0
    group.forEach((row,i)=>row.impulse=matrix[i][n])
    const separating=group.find(row=>!row.bilateral&&row.impulse<0)
    if(separating){active.delete(separating);continue}
    const v=free.map((value,i)=>value+group.reduce((sum,row)=>sum+row.inverse[i]*row.impulse,0))
    const closing=rows.find(row=>!active.has(row)&&speed(row,v)<-1e-10)
    if(closing){active.add(closing);continue}
    if(group.some(row=>Math.abs(speed(row,v))>1e-9))break
    a.v=v
    a.q=a.q.map((x,i)=>x+h*v[i])
    return Object.fromEntries(rows.map(row=>[row.name,row.impulse/h]))
  }
  throw Error('윤열 구속 수렴 실패')
}

export function shaftAngles(s){return ratios.map(b=>b*s.x)}
