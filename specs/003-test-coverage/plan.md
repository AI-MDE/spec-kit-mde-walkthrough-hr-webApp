# Plan - Test Coverage Reporting

## Planning Goal

Wire `@vitest/coverage-v8` into the existing Vitest test runner so every `npm test` produces the three DR-018 deliverables: text summary, machine-readable artifacts, and validation-report numbers. Add a soft 70% threshold check that warns but does not fail.

## Inputs Reviewed

- `specs/003-test-coverage/spec.md`
- `mde.preset/defaults/design-rules.md` DR-018
- `db/scripts/run-tests.mjs` (existing test runner)
- `db/scripts/lib.mjs` (shared `resetDatabase`, `seedDatabase`, etc.)
- `tests/integration/hris.test.ts` (only test file)
- `package.json` (current Vitest version)

## Workstreams

### Coverage tooling

- Install `@vitest/coverage-v8@^3.2.4` matching Vitest 3.2.4. (Newer 4.x requires Vitest 4 — peer-dep mismatch.)
- Create `vitest.config.mjs` at repo root with: `provider: 'v8'`, reporters `text + lcov + json-summary`, `reportsDirectory: 'coverage'`, include `src/**/*.{ts,tsx}`, exclude `src/client/main.tsx`, `tests/**`, `dist/**`. No `thresholds:` block — thresholds are handled in the runner so they warn rather than fail.

### Test runner

- Update `db/scripts/run-tests.mjs`:
  - Spawn `vitest run --coverage`.
  - Drop and reset the test database before migrating + seeding (the existing runner left state across runs, which the reset fixes).
  - After Vitest exits 0, read `coverage/coverage-summary.json`, compare each of `lines/branches/functions/statements` `.pct` against `70`, and print labeled warnings for violations. Exit 0 regardless.

### Memory

- Update `.specify/memory/app/technology-stack.md` Testing and Validation section with the test framework, runner reset behavior, coverage tool, output paths, and the soft 70% threshold.

### Validation

- Run `npm test` end-to-end and capture the actual coverage numbers in `validation-report.md`.

## Artifact Strategy

- `package.json` (modify)
- `vitest.config.mjs` (create)
- `db/scripts/run-tests.mjs` (modify)
- `.specify/memory/app/technology-stack.md` (modify)
- `specs/003-test-coverage/{spec,plan,tasks,review,validation-report,session-log}.md`
- `specs/003-test-coverage/checklists/requirements.md`
