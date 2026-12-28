export type State = { angle: number, speed: number }
export type Model = { inertia: number, gravityTorque: number, damping: number }

export function energy(m: Model, s: State) {
  return m.inertia * s.speed ** 2 / 2 + 2 * m.gravityTorque * Math.sin(s.angle / 2) ** 2
}

// Solve for midpoint speed. The angle equation then holds by construction.
export function advance(m: Model, s: State, dt: number): State {
  const a = dt * m.gravityTorque / (2 * m.inertia)
  const b = 1 + dt * m.damping / (2 * m.inertia)
  let mid = s.speed
  for (let i = 0; i < 10; i++) {
    const angle = s.angle + dt * mid / 2
    const residual = b * mid - s.speed + a * Math.sin(angle)
    if (Math.abs(residual) <= 2e-16) {
      return { angle: s.angle + dt * mid, speed: 2 * mid - s.speed }
    }
    mid -= residual / (b + a * dt * Math.cos(angle) / 2)
  }
  throw new Error('Implicit midpoint failed ' + JSON.stringify({ m, s, dt }))
}

// M0 small oscillations have at most one crossing per 1 ms interval.
export function locate(m: Model, start: State, dt: number, field: keyof State,
                       timeLimit: number, fieldLimit: number) {
  let lo = 0
  let hi = dt
  for (let i = 0; i < 64; i++) {
    const elapsed = (lo + hi) / 2
    const state = advance(m, start, elapsed)
    if (hi - lo <= timeLimit && Math.abs(state[field]) <= fieldLimit) {
      return { elapsed, state }
    }
    if (start[field] * state[field] > 0) lo = elapsed
    else hi = elapsed
  }
  throw new Error('Event search failed ' + JSON.stringify({ start, field, dt }))
}
