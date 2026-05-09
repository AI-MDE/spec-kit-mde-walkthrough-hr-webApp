# Spec - Test Coverage Reporting

## Change Impact

- ops: `package.json` (modify) — add `@vitest/coverage-v8` devDependency
- ops: `vitest.config.mjs` (create) — coverage provider, reporters, include/exclude
- code: `db/scripts/run-tests.mjs` (modify) — pass `--coverage`; drop/reset the test database before every run; post-run soft 70% threshold check; auto-generate `docs/operate/test-coverage.md` from `coverage-summary.json`
- documentation: `docs/operate/test-coverage.md` (create — auto-generated) — operational coverage page surfaced in the Operate section of the docs site
- documentation: `mkdocs/scripts/setup.ps1` (modify) — link `Test coverage` into the Operate section of the generated index/SUMMARY
- memory: `.specify/memory/app/technology-stack.md` (modify) — Testing and Validation section records the coverage tool and the soft threshold
- documentation: `specs/003-test-coverage/` (create) — full spec lifecycle

## Summary

Implement DR-018 (Test Coverage Reporting) in this walkthrough. Wire `@vitest/coverage-v8` into the existing Vitest + Supertest test runner so every `npm test` produces a text summary, an `lcov.info` machine-readable report, and a `coverage-summary.json` for programmatic checks. Add a soft 70% threshold that warns visibly but never fails the build. Record headline coverage numbers in the validation report.

## Purpose / Outcome

`npm test` should leave behind durable evidence of how much of the application is covered by automated tests, not just a pass/fail. Engineers reading test output should see coverage immediately. Reviewers reading `validation-report.md` should see a single coverage table per spec. CI integrators should have machine-readable artifacts (`lcov.info`, `coverage-summary.json`) to consume.

## Target Areas

- `vitest.config.mjs`
- `db/scripts/run-tests.mjs`
- `package.json`
- `.specify/memory/app/technology-stack.md`
- `specs/003-test-coverage/`
- `coverage/` (gitignored — output only)

## Out of Scope

- Hard threshold enforcement (DR-018 default is soft; this spec inherits soft).
- Per-feature coverage gates (e.g. `hrisRepository.ts >= 80%` individually).
- Adding new tests to lift coverage. The number is what it is; this spec wires up reporting, not test authoring.
- React client-side coverage. The integration test exercises only the server.
- CI integration (Codecov, Coveralls) — out of scope for v1; the report files are CI-consumable when needed.

## Current Context

`tests/integration/hris.test.ts` exercises the server-side workflow end-to-end via Supertest against a real Postgres instance. Vitest 3.2.4 runs the test through `db/scripts/run-tests.mjs`, which sets `TEST_DATABASE_URL`, ensures the database exists, applies migrations, seeds the admin staff user and the seed entities, then spawns `vitest run`. Until this spec, no coverage tool was installed and no `vitest.config.mjs` existed at the repo root.

DR-015 in the preset already required "coverage results as validation evidence," but the rule was a single sentence and silently unmet. DR-018 (added in `mde.preset@e09f087`) sharpens that into the deliverables this spec implements.

## Application Profile

Not applicable — this is a normal scoped change.

## Requirements

- `npm test` produces a coverage text summary on stdout during the run.
- `npm test` writes machine-readable artifacts to `coverage/`: at minimum `lcov.info` and `coverage-summary.json`.
- Tracked metrics: lines, branches, functions, statements.
- A soft 70% threshold prints a clearly-labeled `WARN:` for each metric that falls below, but does not change the exit code.
- Running tests does not leave stale state in the test database between runs (the runner drops and reseeds before every test).
- `validation-report.md` records the four headline coverage numbers and the threshold.
- `docs/operate/test-coverage.md` is rewritten on every successful `npm test` run with the headline metrics, per-file table, and threshold violation list, and appears in the Operate section of the MkDocs site (DR-016 Operate perspective).
- `.specify/memory/app/technology-stack.md` records the coverage tool, output paths, and threshold.

## Contracts / Integration Surfaces

None. This change introduces no HTTP, UI, or data contracts.

## App Memory Impact

- Adds the coverage tooling, output, and threshold to `.specify/memory/app/technology-stack.md` Testing and Validation section.
- Does not modify capability files, architecture, design rules, business requirements, or glossary.

## Questions

None — DR-018 settles tool, format, location, threshold, and validation-report inclusion. Any project-specific tightening (hard enforcement, per-feature gates) is a future scoped change.

## Acceptance / Completion Criteria

- `node_modules/@vitest/coverage-v8/` is present after `npm install`.
- `npm test` exits 0 with all integration tests passing and a coverage table printed to stdout.
- `coverage/lcov.info` and `coverage/coverage-summary.json` exist after `npm test`.
- When any metric falls below 70%, the runner prints labeled warnings; exit code is still 0.
- `coverage/` is git-ignored and not staged.
- `.specify/memory/app/technology-stack.md` reflects the coverage tooling.
- `validation-report.md` records actual coverage numbers from a real run.
