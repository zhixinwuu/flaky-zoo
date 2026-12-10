import { describe, expect, it } from 'vitest'

describe('timing', () => {
  it('race: timer fires within budget', async () => {
    // Two timers race: the work (3-10 ms) against an 8 ms budget. Node rounds delays down to whole ms and fires
    // due timers in order, so the work loses only when it rounds to 9 ms, about 1 time in 7, on any platform.
    // The first version timed a 5 ms timer against 6 ms, which fails every time on Windows (coarse ticks).
    const work = 3 + Math.random() * 7
    const done = new Promise((r) => setTimeout(() => r('done'), work))
    const budget = new Promise((_, rej) => setTimeout(() => rej(new Error('missed the 8ms budget')), 8))
    await expect(Promise.race([done, budget])).resolves.toBe('done')
  })
  it('mock server answers before the timeout', async () => {
    const latency = 20 + Math.random() * 30 // 20-50ms
    const answer = new Promise((r) => setTimeout(() => r('ok'), latency))
    const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timed out after 45ms')), 45))
    await expect(Promise.race([answer, timeout])).resolves.toBe('ok')
  })
})
