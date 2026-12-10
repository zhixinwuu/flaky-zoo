import { describe, expect, it } from 'vitest'
import { bump, count } from './counter'

// Depends on test order. With shuffle on, it fails when "bumps" runs first.
describe('order', () => {
  it('starts at zero', () => expect(count).toBe(0))
  it('bumps the shared counter', () => {
    bump()
    expect(count).toBeGreaterThan(0)
  })
})
