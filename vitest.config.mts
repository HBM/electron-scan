import { defineConfig } from 'vitest/config'

export default defineConfig({
  cacheDir: '.cache/unit',
  test: {
    coverage: {
      enabled: true,
      include: ['app/**/*'],
      reportsDirectory: 'coverage',
      reporter: ['html', 'text', 'text-summary', 'cobertura'],
      thresholds: {
        global: {
          branches: 100,
          functions: 100,
          lines: 100,
          statements: 100
        }
      }
    },
    environment: 'node',
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    reporters: ['default', 'junit'],
    setupFiles: ['./tests/setupTests.ts']
  }
})
