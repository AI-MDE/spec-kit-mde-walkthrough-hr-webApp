# Tasks - HRIS Full Web App

## Spec Alignment

- [x] Review `specs/001-full-web-app/spec.md`
- [x] Review `specs/001-full-web-app/plan.md`
- [x] Confirm approved question answers in `specs/001-full-web-app/questions.md` and `.specify/memory/app/questions.md`

## Impact Tasks

- [x] Create capability memory files for employee management, skill management, and assignment management
- [x] Create `.specify/memory/app/data-model.md` and update `.specify/memory/app/business-requirements.md` and `.specify/memory/app/glossary.md`
- [x] Create UI and API contracts under `specs/001-full-web-app/contracts/`
- [x] Scaffold `package.json`, runtime config, database lifecycle scripts, and repository ignore files
- [x] Implement the monolith runtime and session-based internal staff authentication
- [x] Implement employee management code, tests, and documentation
- [x] Implement skill management code, tests, and documentation
- [x] Implement assignment management code, tests, and documentation

## Validation Tasks

- [x] Run build and test commands and capture results
- [x] Run `db:create`, `db:migrate`, and `db:seed` and capture results
- [x] Create or update `specs/001-full-web-app/review.md`
- [x] Create or update `specs/001-full-web-app/validation-report.md`

## AI Implementation Context

### Read

- `specs/001-full-web-app/spec.md`
- `specs/001-full-web-app/plan.md`
- `.specify/memory/constitution.md`
- `.specify/memory/app/business-requirements.md`
- `.specify/memory/app/glossary.md`
- `.specify/memory/app/architecture.md`
- `.specify/memory/app/design-rules.md`
- `.specify/memory/app/technology-stack.md`

### May Modify

- `specs/001-full-web-app/`
- `.specify/memory/app/`
- `package.json`
- `.env.example`
- `config/`
- `db/`
- `migrations/`
- `src/`
- `tests/`
- `docs/users/`
- `docs/system/`
- `logs/2026-05-08.md`

### Do Not Touch

- `specs/000-initial-project-setup/`
- Repository areas outside the active spec target areas

## Completion Notes

- changed files:
  - `.specify/memory/app/business-requirements.md`
  - `.specify/memory/app/glossary.md`
  - `.specify/memory/app/questions.md`
  - `.specify/memory/app/technology-stack.md`
  - `.specify/memory/app/data-model.md`
  - `.specify/memory/app/capabilities/*.md`
  - `specs/001-full-web-app/spec.md`
  - `specs/001-full-web-app/questions.md`
  - `specs/001-full-web-app/plan.md`
  - `specs/001-full-web-app/tasks.md`
  - `specs/001-full-web-app/contracts/**/*.md`
  - `package.json`
  - `.gitignore`
  - `.env.example`
  - `config/build.mjs`
  - `db/scripts/*.mjs`
  - `migrations/001_initial.sql`
  - `src/server/**/*.ts`
  - `src/client/**/*.tsx`
  - `tests/integration/hris.test.ts`
  - `docs/users/*.md`
  - `docs/system/*.md`
  - `specs/001-full-web-app/review.md`
  - `specs/001-full-web-app/validation-report.md`
- tests run:
  - `npm run build`
  - `npm run db:create` against `hris_full_web_app`
  - `npm run db:migrate` against `hris_full_web_app`
  - `npm run db:seed` against `hris_full_web_app`
  - `npm test -- --runInBand` against `hris_full_web_app_test`
  - live server smoke test on `http://127.0.0.1:3001/`
- remaining gaps:
  - coarse staff access model only; detailed role authorization remains deferred
  - no self-service, payroll, analytics, or external integrations
- follow-ups:
  - future specs can refine authorization, reporting, or self-service scope without rebuilding the core runtime
