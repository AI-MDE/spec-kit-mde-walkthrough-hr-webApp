# Validation Report - Test Coverage Reporting

## Outcome

COMPLETE

## Checks Performed

- Installed `@vitest/coverage-v8@3.2.4` matching Vitest 3.2.4 (the latest 4.x requires Vitest 4 — peer-dep mismatch).
- Created `vitest.config.mjs` at the repo root with `provider: 'v8'`, reporters `text + lcov + json-summary`, `reportsDirectory: 'coverage'`, include `src/**/*.{ts,tsx}`, exclude `src/client/main.tsx`, `tests/**`, `dist/**`.
- Updated `db/scripts/run-tests.mjs` to drop the test database before reapplying migrations and seeds (was leaking state across runs), to spawn vitest with `--coverage`, and to read `coverage/coverage-summary.json` post-run with a labeled `WARN:` for each metric below the 70% soft threshold.
- Updated `.specify/memory/app/technology-stack.md` Testing and Validation section to record the framework, runner-reset behavior, coverage tool, output paths, and the soft threshold.

## Validation Evidence

| Check | Result |
|-------|--------|
| `npm install --include=dev` | pass — `@vitest/coverage-v8` and Vitest itself populated under `node_modules/` |
| `npm test` exit code | 0 |
| Integration tests | 2/2 pass against fresh, reset, reseeded test database |
| Text coverage table on stdout | pass — printed at end of run |
| `coverage/lcov.info` | present |
| `coverage/coverage-summary.json` | present |
| `coverage/lcov-report/` (HTML, bonus) | present |
| `coverage/` git-ignored | confirmed — not staged |
| `docs/operate/test-coverage.md` written by runner | present — headline + per-file + threshold-violations sections populated from `coverage-summary.json` |
| `Test coverage` appears in Operate nav (mkdocs site) | confirmed — `mkdocs build --strict` clean |

### Coverage numbers (from `coverage/coverage-summary.json`)

| Metric | Coverage | Threshold | Meets? |
|---|---|---|---|
| Lines | 36.66% | 70% | NO (warn) |
| Branches | 63.63% | 70% | NO (warn) |
| Functions | 67.64% | 70% | NO (warn) |
| Statements | 36.66% | 70% | NO (warn) |

Per-file (from the same run):

| File | Lines | Branches | Functions | Statements |
|---|---|---|---|---|
| `src/client/App.tsx` | 0% | 0% | 0% | 0% |
| `src/server/app.ts` | 62.12% | 51.72% | 75% | 62.12% |
| `src/server/config.ts` | 100% | 0% | 100% | 100% |
| `src/server/db.ts` | 60% | 100% | 50% | 60% |
| `src/server/index.ts` | 0% | 0% | 0% | 0% |
| `src/server/repositories/hrisRepository.ts` | 85.33% | 77.14% | 75% | 85.33% |
| `src/server/services/sessionService.ts` | 74.19% | 83.33% | 66.66% | 74.19% |

The four warnings appear at the bottom of `npm test` output verbatim:

```text
WARN: coverage below the 70% soft threshold (per DR-018):
  - lines: 36.66% < 70%
  - branches: 63.63% < 70%
  - functions: 67.64% < 70%
  - statements: 36.66% < 70%
Soft threshold: warnings only; the test run still succeeded.
```

## Notes

- `npm` in this environment had `omit=dev` set globally, so a plain `npm install --save-dev @vitest/coverage-v8` reported success but installed nothing. Worked around with `npm install --include=dev`. Documented in `review.md` as a real risk for clones.
- The low overall lines/statements coverage (~37%) is dominated by the React client and the server bootstrap (`index.ts`), neither of which the integration test exercises. The server modules that *are* exercised have meaningful coverage (62-85% lines).

## Remaining Follow-ups

- Lift client-side coverage by adding component or end-to-end tests against `src/client/App.tsx` (separate spec).
- Consider tightening to hard enforcement once overall coverage clears 70% organically.
