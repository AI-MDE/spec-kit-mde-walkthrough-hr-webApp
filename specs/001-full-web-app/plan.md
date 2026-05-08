# Plan - HRIS Full Web App

## Planning Goal

Deliver the first usable internal HRIS web application by introducing the core employee, skill, and assignment capabilities, their supporting data model, and the operational runtime needed to run, test, and document the system inside the approved web-monolith architecture.

## Inputs Reviewed

- `specs/001-full-web-app/spec.md`
- `specs/001-full-web-app/questions.md`
- `.specify/memory/constitution.md`
- `.specify/memory/app/business-requirements.md`
- `.specify/memory/app/glossary.md`
- `.specify/memory/app/architecture.md`
- `.specify/memory/app/design-rules.md`
- `.specify/memory/app/technology-stack.md`
- `.specify/memory/app/questions.md`

## Impact Summary

- Create capability memory for employee, skill, and assignment management.
- Create the application data model, contracts, source code, tests, and user/system documentation for the first web app release.
- Modify business requirements, glossary, and technology-stack memory so the implementation matches the approved internal HRIS baseline.
- Add operational glue for build, database lifecycle, runtime config, and seeding because `code` and `data-model` are in scope.

## Workstreams

### Project Memory and Capability Baseline

- Create capability files for employee management, skill management, and assignment management.
- Create `.specify/memory/app/data-model.md` with the employee-skill-assignment structure and lifecycle rules.
- Update business requirements and glossary with durable application terms introduced during implementation.

### Contracts and Documentation

- Create UI and API contracts under `specs/001-full-web-app/contracts/`.
- Create end-user documentation for employee, skill, and assignment workflows.
- Create system documentation with ERD plus workflow and architecture diagrams where they materially explain behavior.

### Runtime and Persistence

- Scaffold the monolith runtime, dependency manifest, environment config, and database scripts.
- Create the PostgreSQL schema, migrations, seed data, and repository access patterns required by the core entities.
- Implement app-managed staff authentication and session handling for v1.

### Feature Delivery

- Deliver employee management flows first because all later workflows depend on employees.
- Deliver skill management next so employee qualification data becomes usable.
- Deliver assignment management last, integrating the prior two capability areas.

### Validation

- Run build, test, database create, migrate, and seed commands.
- Create review and validation artifacts that confirm impact coverage and implementation readiness/completion.

## Artifact Strategy

- `.specify/memory/app/business-requirements.md`
- `.specify/memory/app/glossary.md`
- `.specify/memory/app/technology-stack.md`
- `.specify/memory/app/data-model.md`
- `.specify/memory/app/capabilities/employee-management.md`
- `.specify/memory/app/capabilities/skill-management.md`
- `.specify/memory/app/capabilities/assignment-management.md`
- `specs/001-full-web-app/contracts/api/`
- `specs/001-full-web-app/contracts/ui/`
- `src/`
- `tests/`
- `db/`
- `migrations/`
- `db/seeds/`
- `config/`
- `.env.example`
- `package.json`
- `docs/users/*.md`
- `docs/system/*.md`
- `specs/001-full-web-app/review.md`
- `specs/001-full-web-app/validation-report.md`

## Validation Strategy

- Verify the employee, skill, and assignment flows can be exercised end-to-end with seeded internal staff data.
- Validate that data-model, contracts, code, tests, and documentation all cover the declared impacts.
- Run build, test, `db:create`, `db:migrate`, and `db:seed` scripts and record their outcomes.
- Use `review.md` before implementation and `validation-report.md` after implementation to preserve readiness and completion evidence.

## Risks and Open Questions

- The repository is starting from zero application code, so runtime wiring and operational scripts must be created alongside feature work.
- Session-based staff access is intentionally simple for v1 and may need later expansion into role-specific policies.
- A single broad web-app spec increases implementation volume; the task plan must keep the work sequenced by dependency so MVP progress remains testable.
