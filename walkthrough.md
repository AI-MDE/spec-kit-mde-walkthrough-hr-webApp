# Greenfield Setup Walkthrough

This walkthrough shows how an HRIS sample app was produced with the `mde` preset, starting from `specify init` and ending with a working web app plus generated project documentation.

This walkthrough has two jobs:

- explain the original session recorded in [logs/2026-05-08.md](logs/2026-05-08.md)
- show the end state produced by that session

Use the session log and spec artifacts as the primary source of truth. This document is the guided summary.

## Highlights

- Demonstrates the full setup-to-validation flow across setup and scoped changes.
- Delivers a React 18 + Express 4 monolith on PostgreSQL, bundled with esbuild, with tests via Vitest + Supertest.
- Promotes durable project memory under `.specify/memory/`.
- Produces app code, database scripts, integration tests, and documentation.
- Extends the generated app with MkDocs, diagrams, and seeded screenshots.

## Snapshot

The spec-to-app flow in this sample moved through three major scopes:

- `000-initial-project-setup` established constitution and app memory
- `001-full-web-app` generated the HRIS application, persistence, tests, and core docs
- `002-add-mkdocs` layered documentation generation and screenshots on top

## What This Repo Demonstrates

At a high level, the session shows that one greenfield setup plus two scoped changes can produce:

- durable project memory under `.specify/memory/`
- complete spec artifacts under `specs/`
- a working React + Express + PostgreSQL app
- integration tests and database lifecycle scripts
- a generated MkDocs documentation site over the same durable artifacts

The core model to keep in mind is:

```text
Memory = durable truth
Specs  = scoped change requests
Next   = artifact-driven progression
Logs   = execution trail
```

## How To Use This Walkthrough

If you want to inspect how the app was produced:

1. Read the relevant step below.
2. Open the matching spec and memory artifacts.
3. Compare them to the matching row in [logs/2026-05-08.md](logs/2026-05-08.md).

If you want the final output summary instead of the chronology, skip to `What Gets Produced`.

## Historical Timeline

### Step 0. Bootstrap the repo

The repo started as a fresh Specify project, then added the MDE preset and extension.

**User Input**

```text
specify init .
specify preset add mde --from https://github.com/AI-MDE/spec-kit-preset-mde/archive/refs/tags/v0.5.1.zip
specify extension add mde --from https://github.com/AI-MDE/spec-kit-mde/archive/refs/tags/v0.5.1.zip
```

**Impact**

- created the initial Specify project structure
- installed the preset and extension used by the rest of the session

### Step 1. First sync

The first explicit sync injected preset-managed blocks and created the central log.

**User Input**

```text
/speckit.mde.sync
```

**Output**

```text
* mde.sync:

  - CLAUDE.md: absent
  - AGENTS.md: injected
  - GEMINI.md: absent
  - .specify/memory/constitution.md: injected
  - logs/2026-05-08.md: created
  - specs/<NNN-*>/session-log.md: absent

  Preset compatibility is clean, the marker blocks were injected, and the central session log was bootstrapped.
```

**Impact**

- `AGENTS.md` updated
- `.specify/memory/constitution.md` injected
- [logs/2026-05-08.md](logs/2026-05-08.md) created

### Step 2. Greenfield setup

The first domain prompt created the initial setup spec.

**User Input**

```text
/speckit.mde.setup "This is a sample HRIS Application, managing Employees, skills and Assignments"
```

**Output**

```text
Created: specs/000-initial-project-setup/spec.md:1

  Change impacts:

  - constitution: .specify/memory/constitution.md (create)
  - memory: .specify/memory/app/ (create)

  Target areas:

  - .specify/memory/constitution.md
  - .specify/memory/app/
  - specs/000-initial-project-setup/

  Questions file: specs/000-initial-project-setup/questions.md:1

  A per-spec log was also created at specs/000-initial-project-setup/session-log.md:1, and the central log was updated at logs/2026-05-08.md:1.
```

**Impact**

- created `specs/000-initial-project-setup/spec.md`
- created `specs/000-initial-project-setup/questions.md`
- created `specs/000-initial-project-setup/session-log.md`

### Step 3. Ratify the setup spec

Running `next` completed the setup flow and promoted the initial app baseline into durable memory.

**User Input**

```text
next
```

**Output**

```text
* Active spec: specs/000-initial-project-setup/spec.md:1

  Steps run: questions -> plan -> tasks -> analyze -> implement/finalize

  Final status: COMPLETE

  Stop reason: COMPLETE

  Impact summary: ratified the project constitution, promoted the approved web-monolith architecture and design-rule baseline into app memory, and created the initial HRIS business/glossary memory for employees, skills, and assignments.

  Next: none - spec is complete
```

**Impact**

- created `.specify/memory/constitution.md`
- created `.specify/memory/app/architecture.md`
- created `.specify/memory/app/design-rules.md`
- created `.specify/memory/app/business-requirements.md`
- created `.specify/memory/app/glossary.md`
- completed the setup spec artifacts under `specs/000-initial-project-setup/`

This is the point where the repo stopped being just a template and became a project with a ratified baseline.
This is the point where the flow stopped being just a template install and became a project with a ratified baseline.

### Step 4. Observe `next` behavior after completion

Two later `next` invocations did not invent work. They correctly detected that no in-flight spec needed advancement and routed back toward `specify`.

**Impact**

- confirms `next` is artifact-driven, not a generic "do more" command
- shows completed specs do not silently advance into unrelated work

### Step 5. Create the application spec

The next scoped change created the first real implementation spec.

**User Input**

```text
speckit.specify "create a full web-app"
```

**Impact**

- created `specs/001-full-web-app/`
- created the feature pointer at `.specify/feature.json`
- aligned the work to branch `001-full-web-app`

Hooks recorded in the session log:

1. `speckit.git.feature` created and switched to `001-full-web-app`
2. `speckit.mde.sync` reconciled markers
3. `speckit.specify` created the feature artifacts

### Step 6. Build the HRIS web app

Successive `next` calls drove `001-full-web-app` through clarification, planning, tasks, implementation, and validation.

**Output**

```text
* Active spec: specs/001-full-web-app/spec.md:1

  Steps run: questions -> plan -> tasks -> analyze -> implement/finalize

  Final status: COMPLETE

  Stop reason: COMPLETE

  Impact summary: the approved app-wide defaults were applied, project memory was expanded for the HRIS web app, and a working monolithic React + REST + PostgreSQL implementation was added for employee, skill, and assignment management.

  Validation:

  - npm run build passed
  - npm run db:create, npm run db:migrate, and npm run db:seed passed against hris_full_web_app
  - npm test -- --runInBand passed with 2/2 integration tests against hris_full_web_app_test
  - runtime smoke test passed with HTTP 200 on http://127.0.0.1:3001/
```

**Impact**

- expanded project memory for the three HRIS capabilities
- created application runtime code under `src/`
- created persistence and database lifecycle assets under `db/` and `migrations/`
- created integration tests under `tests/integration/`
- created user and system documentation under `docs/`

Primary artifacts from that change:

- `.specify/memory/app/capabilities/employee-management.md`
- `.specify/memory/app/capabilities/skill-management.md`
- `.specify/memory/app/capabilities/assignment-management.md`
- `.specify/memory/app/data-model.md`
- `.specify/memory/app/technology-stack.md`
- `src/client/App.tsx`
- `src/client/main.tsx`
- `src/server/index.ts`
- `src/server/app.ts`
- `src/server/config.ts`
- `src/server/db.ts`
- `src/server/repositories/hrisRepository.ts`
- `src/server/services/sessionService.ts`
- `migrations/001_initial.sql`
- `db/scripts/create.mjs`
- `db/scripts/migrate.mjs`
- `db/scripts/seed.mjs`
- `db/scripts/run-tests.mjs`
- `config/build.mjs`
- `.env.example`
- `tests/integration/hris.test.ts`

Historical validation recorded in [specs/001-full-web-app/validation-report.md](specs/001-full-web-app/validation-report.md):

- `npm run build` passed
- `db:create`, `db:migrate`, `db:seed` passed
- integration tests passed
- runtime smoke test returned HTTP `200`

### Step 7. Add MkDocs on top of the generated app

The next scoped change added project documentation generation.

**User Input**

```text
speckit.specify "add mkdocs to the generated app"
```

**Impact**

- created the `mkdocs/` tree
- added docs build and serve scripts
- added screenshot capture tooling
- expanded docs into business, requirements, design, usage, and operate views

This added:

- `mkdocs/mkdocs.yml`
- `mkdocs/scripts/install.ps1`
- `mkdocs/scripts/setup.ps1`
- `mkdocs/scripts/serve.ps1`
- `requirements.txt`
- `tools/capture-docs-screenshots.mjs`

Validation recorded in [specs/002-add-mkdocs/validation-report.md](specs/002-add-mkdocs/validation-report.md):

- `setup.ps1` regenerated the docs view
- `mkdocs build --strict` passed
- screenshot capture produced seeded UI images

## What Gets Produced

The completed repo is not just a generated app. It produces a layered project structure:

- durable memory under `.specify/memory/`
- scoped change records under `specs/`
- application runtime under `src/`, `db/`, `migrations/`, and `dist/`
- end-user and design documentation under `docs/`
- generated documentation site assets under `mkdocs/`
- executable integration tests under `tests/`

### Application Screenshot

![HRIS Workforce Control Panel](docs/homepage.png)

### Folder Structure Snapshot

```text
greenfield-setup-walkthrough/
|-- .specify/
|   `-- memory/
|       |-- constitution.md
|       `-- app/
|           |-- architecture.md
|           |-- business-requirements.md
|           |-- data-model.md
|           |-- design-rules.md
|           |-- glossary.md
|           |-- technology-stack.md
|           `-- capabilities/
|-- specs/
|   |-- 000-initial-project-setup/
|   |-- 001-full-web-app/
|   `-- 002-add-mkdocs/
|-- src/
|   |-- client/
|   |   |-- App.tsx
|   |   `-- main.tsx
|   `-- server/
|       |-- app.ts
|       |-- config.ts
|       |-- db.ts
|       |-- index.ts
|       |-- repositories/
|       |-- routes/
|       `-- services/
|-- db/
|   `-- scripts/
|-- migrations/
|   `-- 001_initial.sql
|-- tests/
|   `-- integration/
|       `-- hris.test.ts
|-- docs/
|   |-- business/
|   |-- design/
|   |-- operate/
|   |-- requirements/
|   `-- usage/
|-- mkdocs/
|   |-- docs/
|   |-- scripts/
|   `-- site/
|-- tools/
|   `-- capture-docs-screenshots.mjs
|-- package.json
|-- requirements.txt
`-- walkthrough.md
```

### Test Results Snapshot

Current local test run:

```text
RUN  v3.2.4  C:/sk/sample-apps/greenfield-setup-walkthrough

+ tests/integration/hris.test.ts (2 tests)

Test Files  1 passed (1)
Tests       2 passed (2)
Duration    3.73s
```

What those tests cover at a high level:

- login via `POST /api/session/login`
- employee creation
- skill creation
- employee-to-skill linkage
- assignment creation
- assignment staffing flow

### Coverage Status

There is no configured coverage report in the current repo.

- `package.json` defines `npm test`, but no `coverage` script
- the validation reports record pass/fail evidence, not line or branch coverage
- current automated evidence is integration-oriented: `1` test file and `2` passing integration tests

If formal coverage reporting is needed later, that would be a separate improvement on top of the current validation flow.

## Why The Session Matters

This sample is useful because it preserves more than code generation. It preserves:

- the sequence of prompts and decisions
- the scoped spec boundaries
- the durable memory promoted from setup
- the validation trail proving the outputs were exercised

That makes it a good example of how the MDE flow behaves under real use:

- `setup` establishes the project baseline
- `specify` creates bounded change requests
- `next` advances only when the artifact state supports the next step
- logs and validation reports give you a replayable audit trail

## Pointers

- Session log: [logs/2026-05-08.md](logs/2026-05-08.md)
- Setup spec: [specs/000-initial-project-setup/spec.md](specs/000-initial-project-setup/spec.md)
- App validation: [specs/001-full-web-app/validation-report.md](specs/001-full-web-app/validation-report.md)
- MkDocs validation: [specs/002-add-mkdocs/validation-report.md](specs/002-add-mkdocs/validation-report.md)
- App memory: [.specify/memory/app/technology-stack.md](.specify/memory/app/technology-stack.md)
- Generated docs root: [docs](docs)
- Generated business docs: [docs/business/employee-management.md](docs/business/employee-management.md), [docs/business/skill-management.md](docs/business/skill-management.md), [docs/business/assignment-management.md](docs/business/assignment-management.md)
- Generated requirements docs: [docs/requirements/employee-management.md](docs/requirements/employee-management.md), [docs/requirements/skill-management.md](docs/requirements/skill-management.md), [docs/requirements/assignment-management.md](docs/requirements/assignment-management.md)
- Generated design docs: [docs/design/employee-management.md](docs/design/employee-management.md), [docs/design/skill-management.md](docs/design/skill-management.md), [docs/design/assignment-management.md](docs/design/assignment-management.md)
- Generated usage docs: [docs/usage/employee-management.md](docs/usage/employee-management.md), [docs/usage/skill-management.md](docs/usage/skill-management.md), [docs/usage/assignment-management.md](docs/usage/assignment-management.md)
- Generated operate docs: [docs/operate/deployment.md](docs/operate/deployment.md), [docs/operate/database.md](docs/operate/database.md), [docs/operate/runbook.md](docs/operate/runbook.md), [docs/operate/screenshot-capture.md](docs/operate/screenshot-capture.md)
