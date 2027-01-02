export function score(x: number, y: number): number {
  const INNER_RADIUS = 1
  const MIDDLE_RADIUS = 5
  const OUTER_RADIUS = 10

  const distance = Math.hypot(x, y)

  switch (true) {
    case distance <= INNER_RADIUS:
      return 10
    case distance <= MIDDLE_RADIUS:
      return 5
    case distance <= OUTER_RADIUS:
      return 1
    default:
      return 0
  }
}