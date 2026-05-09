# Tasks - Test Coverage Reporting

## Spec Alignment

- [x] Review `specs/003-test-coverage/spec.md`
- [x] Review `specs/003-test-coverage/plan.md`
- [x] Confirm DR-018 wording in `mde.preset/defaults/design-rules.md`

## Impact Tasks

- [x] Install `@vitest/coverage-v8@^3.2.4` as a devDependency
- [x] Create `vitest.config.mjs` at repo root with v8 provider, three reporters, include/exclude
- [x] Update `db/scripts/run-tests.mjs` to drop+reseed the test database before each run
- [x] Update `db/scripts/run-tests.mjs` to spawn vitest with `--coverage`
- [x] Update `db/scripts/run-tests.mjs` to read `coverage-summary.json` post-run and emit labeled warnings for any metric below 70%
- [x] Update `db/scripts/run-tests.mjs` to also write `docs/operate/test-coverage.md` from the same summary on every successful run
- [x] Update `mkdocs/scripts/setup.ps1` so `Test coverage` appears under Operate in the generated index/SUMMARY
- [x] Update `.specify/memory/app/technology-stack.md` Testing and Validation section to record the framework, runner-reset behavior, coverage tool, output paths, and soft threshold

## Validation Tasks

- [x] Run `npm test` and confirm: integration tests pass, text coverage table printed to stdout, `coverage/lcov.info` and `coverage/coverage-summary.json` exist, exit code 0
- [x] Confirm warnings printed when metrics fall below 70%
- [x] Capture the four headline coverage percentages into `specs/003-test-coverage/validation-report.md`
- [x] Confirm `coverage/` is not staged (already git-ignored)
- [x] Create `specs/003-test-coverage/review.md`
- [x] Create `specs/003-test-coverage/validation-report.md`

## AI Implementation Context

### Read

- `specs/003-test-coverage/spec.md`
- `specs/003-test-coverage/plan.md`
- `mde.preset/defaults/design-rules.md` (DR-018)
- `db/scripts/run-tests.mjs`
- `db/scripts/lib.mjs`
- `tests/integration/hris.test.ts`

### May Modify

- `package.json`
- `vitest.config.mjs`
- `db/scripts/run-tests.mjs`
- `.specify/memory/app/technology-stack.md`
- `specs/003-test-coverage/`
- `logs/2026-05-08.md`

### Do Not Touch

- `src/`
- `tests/`
- Any other spec folder
