import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'json-summary'],
      reportsDirectory: 'coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/client/main.tsx', 'tests/**', 'dist/**']
      // No `thresholds:` block — DR-018 soft thresholds are checked
      // post-run in db/scripts/run-tests.mjs so violations warn rather
      // than fail. Teams that want hard enforcement add `thresholds:`.
    }
  }
});
