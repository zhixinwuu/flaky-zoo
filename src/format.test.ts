import { describe, expect, it } from 'vitest'
import { money, plural, slug } from './format'

describe('format', () => {
  it('formats money', () => expect(money(3)).toBe('$3.00'))
  it('formats cents', () => expect(money(0.5)).toBe('$0.50'))
  it('singular', () => expect(plural(1, 'item')).toBe('1 item'))
  it('plural', () => expect(plural(2, 'item')).toBe('2 items'))
  it('slugs a title', () => expect(slug(' Hello, World! ')).toBe('hello-world'))
  it('slug of symbols is empty', () => expect(slug('!!!')).toBe(''))
})
