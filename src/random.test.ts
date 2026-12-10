import { describe, expect, it } from 'vitest'

// Planted flaky tests. No fixed seed on purpose.
describe('random', () => {
  it('fails about 10% of the time', () => {
    expect(Math.random()).toBeGreaterThan(0.1)
  })
  it('fails about 3% of the time', () => {
    expect(Math.random()).toBeGreaterThan(0.03)
  })
})
