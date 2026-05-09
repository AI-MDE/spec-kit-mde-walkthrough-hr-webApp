# Requirements Checklist - Test Coverage Reporting

## Content

- [x] Spec states a clear purpose and outcome
- [x] Change Impact lists every file or folder created or modified
- [x] Target Areas and Out of Scope are explicit
- [x] No inline `[NEEDS CLARIFICATION]` markers
- [x] Each requirement is testable

## Readiness

- [x] DR-018 in the preset is the source rule; this spec implements it
- [x] Plan exists and references the spec, the preset rule, the existing test runner, and the lib.mjs reset helper
- [x] Task list maps every requirement to at least one task
- [x] Validation tasks cover both the test pass and the coverage artifacts

## Quality

- [x] `vitest.config.mjs` carries provider/reporters/paths
- [x] `db/scripts/run-tests.mjs` resets the test DB and emits soft-threshold warnings
- [x] App memory (technology stack) records the coverage tool and the threshold
- [x] Validation report carries the actual coverage numbers, not aspirational targets
