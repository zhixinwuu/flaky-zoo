import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    reporters: ['default', 'junit'],
    outputFile: { junit: process.env.JUNIT_FILE ?? 'junit.xml' },
    sequence: { shuffle: true },
  },
})
