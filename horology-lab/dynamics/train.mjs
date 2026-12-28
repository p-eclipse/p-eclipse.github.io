export const rad = Math.PI / 180
export const r = .0098, g = 9.81
export const ratios = [-1/480, 1/60, -1/7.5, 1]
export function train(mass, inertias, radius = r, speeds = ratios) {
  const travel = -radius * speeds[0]
  const inertia = inertias.reduce((s,I,i)=>s + I*speeds[i]**2, mass*travel**2)
  const torque = mass*g*travel
  return {travel,inertia,torque,acceleration:torque/inertia}
}
export function impact(speed, inertia, radius, restitution=0) {
  const impulse = -(1+restitution)*speed*inertia/radius
  const after = speed + impulse*radius/inertia
  return {impulse,after,loss:inertia*(speed**2-after**2)/2}
}

// Point or rounded leading corner in mm. The same corner rolls onto both faces.
export function pallet(side, finite=true) {
  const radius = finite ? .03 : 0
  const offset = finite ? .045 : 0
  const R = Math.hypot(30-radius,offset)
  const phase = Math.atan2(offset,30-radius) + (side===1 ? 42.5 : 132.5)*rad
  const H = 42.4264
  function point(x,u) {
    const a = phase+x-side*u
    return [R*Math.cos(a)-H*Math.sin(side*u),R*Math.sin(a)-H*Math.cos(u)]
  }
  const start = -.85*rad, end = 1.15*rad
  const [sx,sy] = point(0,start), [ex,ey] = point(5*rad,end)
  const beta = Math.atan2(ey-sy,ex-sx) - Math.PI/2
  const distance = sx*Math.cos(beta)+sy*Math.sin(beta)
  const lockRadius = Math.hypot(sx,sy)-side*radius
  // Offset the physical faces by the tip radius. Solve the center locus.
  function face(u) {
    const b = beta+side*u
    const z = (distance+H*Math.sin(b))/R
    const v = Math.sqrt(1-z*z)
    const dz = H*Math.cos(b)*side/R
    return {x:b-Math.acos(z)-phase+Math.round((phase-b+Math.acos(z))/(2*Math.PI))*2*Math.PI,
      slope:side+dz/v, curvature:-H*Math.sin(b)/(R*v)+z*dz*dz/v**3}
  }
  return {side,start,end,point,face,lockRadius,radius,sx,sy,ex,ey,beta}
}
