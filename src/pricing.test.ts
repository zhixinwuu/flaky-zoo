import { describe, expect, it } from 'vitest'
import { applyDiscount, roundCents } from './pricing'

describe('pricing', () => {
  it('rounds half up', () => expect(roundCents(1.005)).toBe(1.01))
  it('rounds down below half', () => expect(roundCents(1.004)).toBe(1))
  it('applies a percentage discount', () => expect(applyDiscount(20, 25)).toBe(15))
  it('zero discount keeps the price', () => expect(applyDiscount(9.99, 0)).toBe(9.99))
})
