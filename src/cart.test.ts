import { describe, expect, it } from 'vitest'
import { itemCount, removeSku, subtotal } from './cart'

const items = [
  { sku: 'a', price: 2.5, qty: 2 },
  { sku: 'b', price: 10, qty: 1 },
]

describe('cart', () => {
  it('adds up the subtotal', () => expect(subtotal(items)).toBe(15))
  it('subtotal of an empty cart is zero', () => expect(subtotal([])).toBe(0))
  it('counts items', () => expect(itemCount(items)).toBe(3))
  it('removes a sku', () => expect(removeSku(items, 'a')).toHaveLength(1))
  it('ignores a missing sku', () => expect(removeSku(items, 'z')).toHaveLength(2))
})
