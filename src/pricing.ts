// Prices are in dollars. Round half up to the nearest cent.
export function roundCents(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

export function applyDiscount(amount: number, percent: number): number {
  return roundCents(amount * (1 - percent / 100))
}
