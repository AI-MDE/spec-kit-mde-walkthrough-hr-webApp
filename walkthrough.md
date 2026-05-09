# Greenfield Setup Walkthrough

This walkthrough shows how an HRIS sample app was produced with the `mde` preset, starting from `specify init` and ending with a working web app plus generated project documentation.

This walkthrough has two jobs:

- explain the original walkthrough recorded in [logs/2026-05-08.md](logs/2026-05-08.md)
- show the end state produced by that walkthrough

Use the session log and spec artifacts as the primary source of truth. This document is the guided summary.

## Highlights

- Demonstrates the full setup-to-validation flow across setup and scoped changes.
- Delivers a React 18 + Express 4 monolith on PostgreSQL, bundled with esbuild, with tests via Vitest + Supertest.
- Promotes durable project memory under `.specify/memory/`.
- Produces app code, database scripts, integration tests, and documentation.
- Extends the generated app with MkDocs, diagrams, and seeded screenshots.
- Wires the built docs site into the running app at `/docs`, with link entries on both the login screen and the dashboard header.
- Adds Vitest coverage reporting (per DR-018) with an auto-generated [docs/operate/test-coverage.md](docs/operate/test-coverage.md) page that refreshes on every `npm test`.

## Snapshot

The spec-to-app flow in this sample moved through four major scopes:

- `000-initial-project-setup` established constitution and app memory
- `001-full-web-app` generated the HRIS application, persistence, tests, and core docs
- `002-add-mkdocs` layered documentation generation and screenshots on top
- `003-test-coverage` added Vitest coverage tooling, the `/docs` mount + in-app menu link, and the auto-generated coverage page

## What This Repo Demonstrates

At a high level, the walkthrough shows that one greenfield setup plus two scoped changes can produce:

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

## How `next` drives a spec to a working product

mde gives you a single command, `next`, that takes a spec from intent all the way to a built, tested, validated product. It walks the full Spec Kit lifecycle automatically (clarify → checklist → plan → tasks → analyze → implement → finalize), produces every standard artifact along the way, and stops only when something actually needs your attention — an open question, a missing readiness check, or a validation failure. The result is rapid prototyping you can review at the product level: build the thing, then decide what's missing.

<details>
<summary><strong>Mapping table</strong> — how each canonical <code>/speckit.*</code> command lands in mde</summary>

| Canonical Spec Kit | mde equivalent in this walkthrough |
|---|---|
| `/speckit.constitution`              | promoted by `mde.setup → next` (Step 3) |
| `/speckit.specify`                   | `mde.setup` first time, `speckit.specify` later (Steps 2 and 5, 7) |
| `/speckit.clarify`                   | first leg of `next` (questions phase) |
| `/speckit.checklist`                 | `next` writes `specs/NNN/checklists/requirements.md` |
| `/speckit.plan`                      | `next` writes `plan.md` |
| `/speckit.tasks`                     | `next` writes `tasks.md` |
| `/speckit.analyze`                   | `next` runs analyze before implement |
| `/speckit.implement`                 | last leg of `next` (implement/finalize) |

`next` is the single command that walks every leg until it stops on the first artifact gate that needs human input. That is why every step below shows the user typing `next` instead of the eight individual `/speckit.*` commands.

mde also keeps `.specify/memory/` for durable application truth but puts `specs/NNN-feature/` at the repo root, alongside `src/` and `tests/`, because each spec corresponds to a Git branch and is part of the working tree. Canonical Spec Kit nests specs under `.specify/specs/`; the artifacts and their meanings are identical, only the path differs.

</details>

<details>
<summary><strong>Where the canonical artifacts end up in mde</strong> — including <code>research.md</code>, <code>quickstart.md</code>, <code>contracts/</code>, <code>checklists/</code></summary>

The reference doc names a handful of artifacts (`research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `checklists/`) that don't get top-billing in the steps below. None of them are ignored — each lands somewhere concrete in mde.

| Canonical Spec Kit artifact | Where mde puts it in this walkthrough |
|---|---|
| `spec.md` | `specs/NNN-feature/spec.md` (same name; mde adds the `## Change Impact` and `## Target Areas` sections required by the preset) |
| `plan.md` | `specs/NNN-feature/plan.md` (same name; mde adds an `## Inputs Reviewed` block listing every memory file the planner read) |
| `tasks.md` | `specs/NNN-feature/tasks.md` (same name; mde adds an `## AI Implementation Context` block with `Read` / `May Modify` / `Do Not Touch` paths) |
| `research.md` | folded into `plan.md` for small specs; created as a sibling file when a spec resolves real alternatives. None of the four specs in this sample produced one because the technology stack and architecture were settled before any spec was opened. |
| `data-model.md` | promoted into project memory at [`.specify/memory/app/data-model.md`](.specify/memory/app/data-model.md) so multiple specs share one durable schema. Per-spec `data-model.md` is created only when a spec proposes schema changes that are not yet promoted. |
| `quickstart.md` | split across two files. The "did it run?" evidence lives in `specs/NNN-feature/validation-report.md` (machine-checked: build, db scripts, test exit codes, smoke checks). The human-facing run instructions live under `docs/operate/` ([deployment.md](docs/operate/deployment.md), [database.md](docs/operate/database.md), [runbook.md](docs/operate/runbook.md)). |
| `contracts/` | written under each spec when integration surfaces are in scope. See [specs/001-full-web-app/contracts/api/hris-api.md](specs/001-full-web-app/contracts/api/hris-api.md) and [specs/001-full-web-app/contracts/ui/hris-ui.md](specs/001-full-web-app/contracts/ui/hris-ui.md). |
| `checklists/requirements.md` | written by `next` for every spec that reaches the checklist leg. See [specs/002-add-mkdocs/checklists/requirements.md](specs/002-add-mkdocs/checklists/requirements.md) and [specs/003-test-coverage/checklists/requirements.md](specs/003-test-coverage/checklists/requirements.md). |
| `/speckit.analyze` output | `next` runs analyze before implement and writes the gate result into `specs/NNN-feature/review.md` ("READY FOR IMPLEMENTATION" / "READY WITH RISKS" / blockers). See [specs/001-full-web-app/review.md](specs/001-full-web-app/review.md), [specs/002-add-mkdocs/review.md](specs/002-add-mkdocs/review.md), [specs/003-test-coverage/review.md](specs/003-test-coverage/review.md). |

If a future spec needs an artifact that mde does not produce by default (say, a per-spec `research.md` for a hard alternatives decision, or a per-spec `quickstart.md` for a feature that ships with its own commands), the user can ask for it in `clarify` — the preset does not block additional artifacts, it only declines to invent them by default.

</details>

## Historical Timeline

### Step 0. Bootstrap the repo

The repo started as a fresh Specify project, then added the MDE preset and extension.

<details>
<summary><strong>First-time setup</strong> — install Spec Kit (<code>specify</code> CLI) before running the bootstrap commands</summary>

If you already have the `specify` CLI on your `PATH`, skip this block. Otherwise follow the canonical installation guide:

**[github.github.com/spec-kit/installation.html](https://github.github.com/spec-kit/installation.html)**

Verify the install before continuing:

```text
specify --version
specify --help
```

</details>

**User Input**

```text
specify init .
specify preset add mde --from https://github.com/AI-MDE/spec-kit-preset-mde/archive/refs/tags/v0.6.0.zip
specify extension add mde --from https://github.com/AI-MDE/spec-kit-mde/archive/refs/tags/v0.6.0.zip
```

**Impact**

- created the initial Specify project structure
- installed the preset and extension used by the rest of the walkthrough

### Step 1. First sync

The first explicit sync injected preset-managed blocks and created the central log.

**User Input**

```text
/speckit.mde.sync
```

<details>
<summary><strong>Output</strong> — sync injection report</summary>

```text
- mde.sync:

  - CLAUDE.md: absent
  - AGENTS.md: injected
  - GEMINI.md: absent
  - .specify/memory/constitution.md: injected
  - logs/2026-05-08.md: created
  - specs/<NNN-*>/session-log.md: absent

  Preset compatibility is clean, the marker blocks were injected, and the central session log was bootstrapped.
```

</details>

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

<details>
<summary><strong>Output</strong> — setup spec scaffolding report</summary>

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

</details>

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

<details>
<summary><strong>Output</strong> — next finalize report (questions → plan → tasks → analyze → implement)</summary>

```text
- Active spec: specs/000-initial-project-setup/spec.md:1

  Steps run: questions -> plan -> tasks -> analyze -> implement/finalize

  Final status: COMPLETE

  Stop reason: COMPLETE

  Impact summary: ratified the project constitution, promoted the approved web-monolith architecture and design-rule baseline into app memory, and created the initial HRIS business/glossary memory for employees, skills, and assignments.

  Next: none - spec is complete
```

</details>

The five "Steps run" labels here are mde's collapsed mapping of `/speckit.clarify`, `/speckit.plan`, `/speckit.tasks`, `/speckit.analyze`, and `/speckit.implement` from canonical Spec Kit, run as one `next` invocation. The constitution that this step ratifies is the canonical-Spec-Kit `/speckit.constitution` artifact — mde produces it as a side effect of finalizing the setup spec rather than as a standalone command.

**Impact**

- created `.specify/memory/constitution.md`
- created `.specify/memory/app/architecture.md`
- created `.specify/memory/app/design-rules.md`
- created `.specify/memory/app/business-requirements.md`
- created `.specify/memory/app/glossary.md`
- completed the setup spec artifacts under `specs/000-initial-project-setup/`

This is the point where the repo stopped being just a template install and became a project with a ratified baseline.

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

<details>
<summary><strong>Output</strong> — full implementation + validation report (build, db lifecycle, tests, smoke)</summary>

```text
- Active spec: specs/001-full-web-app/spec.md:1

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

</details>

**Impact**

- expanded project memory for the three HRIS capabilities
- created application runtime code under `src/`
- created persistence and database lifecycle assets under `db/` and `migrations/`
- created integration tests under `tests/integration/`
- created user and system documentation under `docs/`

<details>
<summary><strong>Primary artifacts from that change</strong> — 21 files across memory, runtime, persistence, and tests</summary>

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

</details>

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

### Step 8. Add test coverage and surface it in the docs site

The next scoped change wired Vitest coverage into the existing test runner and exposed the report as a page in the docs site. It also wired the built docs into the running web app at `/docs`.

**User Input**

```text
speckit.specify "add requirement for test coverage report"
```

**Impact**

- installed `@vitest/coverage-v8` as a devDependency and added [vitest.config.mjs](vitest.config.mjs) at the repo root (v8 provider, `text` + `lcov` + `json-summary` reporters)
- updated [db/scripts/run-tests.mjs](db/scripts/run-tests.mjs) to drop and reseed the test database before each run, pass `--coverage` to `vitest`, and write [docs/operate/test-coverage.md](docs/operate/test-coverage.md) from `coverage/coverage-summary.json` after every successful run
- added the soft 70% threshold check (per DR-018): warns visibly when any of `lines / branches / functions / statements` falls below, but does not fail the build
- mounted `mkdocs/site/` at `/docs` in [src/server/app.ts](src/server/app.ts) so the in-app `Docs` link resolves
- added the `Documentation` link on the login screen and the `Docs` button on the dashboard header in [src/client/App.tsx](src/client/App.tsx)
- added `Test coverage` to the Operate section of the generated MkDocs nav

Validation recorded in [specs/003-test-coverage/validation-report.md](specs/003-test-coverage/validation-report.md):

- `npm install --include=dev` populated the coverage devDep (note: `npm config get omit` returned `dev` in this environment, silently filtering devDeps until `--include=dev` was passed)
- `npm test` exited 0 with all integration tests passing, the v8 coverage table printed to stdout, and the four soft-threshold warnings printed at the end
- `coverage/lcov.info` and `coverage/coverage-summary.json` exist after the run
- `GET /docs/` against the running app returned HTTP 200; deep links like `GET /docs/usage/employee-management/` also returned 200
- the in-app `Docs` link is visible on the dashboard screenshot and the `application documentation` link is visible on the login screenshot ([docs/usage/screenshots/](docs/usage/screenshots/))

## What Gets Produced

The completed repo is not just a generated app. It produces a layered project structure:

- durable memory under `.specify/memory/`
- scoped change records under `specs/`
- application runtime under `src/`, `db/`, `migrations/`, and `dist/`
- end-user and design documentation under `docs/`
- generated documentation site assets under `mkdocs/`
- executable integration tests under `tests/`

### Application Screenshot

![HRIS Workforce Control Panel — Employees tab with seed data](docs/usage/screenshots/dashboard-employees.png)

### Folder Structure Snapshot

<details>
<summary><strong>Tree</strong> — full repo layout (memory, specs, src, db, docs, mkdocs, tools)</summary>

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
|   |-- 002-add-mkdocs/
|   `-- 003-test-coverage/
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
|   |   |-- database.md
|   |   |-- deployment.md
|   |   |-- runbook.md
|   |   |-- screenshot-capture.md
|   |   `-- test-coverage.md           (auto-generated by npm test)
|   |-- requirements/
|   `-- usage/
|       `-- screenshots/
|-- mkdocs/
|   |-- docs/                          (gitignored; recreated by setup.ps1)
|   |-- scripts/
|   `-- site/                          (gitignored; mkdocs build output)
|-- tools/
|   `-- capture-docs-screenshots.mjs
|-- coverage/                          (gitignored; rewritten by npm test)
|-- vitest.config.mjs
|-- package.json
|-- requirements.txt
`-- walkthrough.md
```

</details>

### Test Results Snapshot

<details>
<summary><strong>npm test output</strong> — 2/2 integration tests pass; coverage table + soft-threshold warnings</summary>

```text
RUN  v3.2.4  C:/sk/sample-apps/greenfield-setup-walkthrough

+ tests/integration/hris.test.ts (2 tests)

Test Files  1 passed (1)
Tests       2 passed (2)
Duration    3.73s

 % Coverage report from v8
-------------------|---------|----------|---------|---------|
File               | % Stmts | % Branch | % Funcs | % Lines |
-------------------|---------|----------|---------|---------|
All files          |   36.66 |    63.63 |   67.64 |   36.66 |
-------------------|---------|----------|---------|---------|

WARN: coverage below the 70% soft threshold (per DR-018):
  - lines: 36.66% < 70%
  - branches: 63.63% < 70%
  - functions: 67.64% < 70%
  - statements: 36.66% < 70%
Soft threshold: warnings only; the test run still succeeded.

Coverage page written to docs/operate/test-coverage.md
```

</details>

What those tests cover at a high level:

- login via `POST /api/session/login`
- employee creation
- skill creation
- employee-to-skill linkage
- assignment creation
- assignment staffing flow

### Coverage Status

Coverage reporting is wired up via `@vitest/coverage-v8` (per DR-018) and runs on every `npm test`. Outputs:

- text summary printed to stdout (shown above)
- `coverage/lcov.info` and `coverage/coverage-summary.json` for CI / programmatic consumption
- HTML report at `coverage/lcov-report/index.html` for local browsing
- markdown summary at [docs/operate/test-coverage.md](docs/operate/test-coverage.md), regenerated on every successful run and surfaced in the docs site under Operate

Headline numbers from the most recent run: lines `36.66%` / branches `63.63%` / functions `67.64%` / statements `36.66%`. All four sit below the 70% soft threshold because the React client (`src/client/App.tsx`) and the server bootstrap (`src/server/index.ts`) are not exercised by the integration test — server modules that *are* exercised land at 60–85% lines (full per-file table on the operate page). The threshold is soft per DR-018: warnings are visible but `npm test` still exits 0. Lifting client coverage is a future scoped change.

## Why The Walkthrough Matters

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

### The design choice behind `next`

The whole point of `next` is to remove the per-artifact ceremony that makes canonical Spec Kit slow for prototyping. Instead of asking the user to read and approve eight intermediate documents one at a time, mde drives the spec all the way to a working product and lets the designer review *the product* — what it does, what it doesn't, what's missing, what's wrong. That review then feeds the next scoped change.

This sample is a deliberate demonstration: from `setup` to a built, tested, running HRIS web app — with documentation site, in-app `/docs` link, and coverage reporting — across four scoped changes and a single user driving them. None of the canonical artifacts were skipped (see "Where the canonical artifacts end up in mde" above); they were all generated. What was skipped is the ceremony of stopping at each one. That trade is the design.

If a project ever needs the canonical step-by-step posture for a particular spec — high-stakes change, regulatory review, training a new team — the same artifacts are still there. The user can stop after `clarify`, after `plan`, or after `tasks` and gate manually. mde does not block that posture; it just stops being the default.

## Pointers

The most useful jumping-off points (the rest are inside the collapsed lists below):

- Session log: [logs/2026-05-08.md](logs/2026-05-08.md)
- Setup spec: [specs/000-initial-project-setup/spec.md](specs/000-initial-project-setup/spec.md)
- App validation: [specs/001-full-web-app/validation-report.md](specs/001-full-web-app/validation-report.md)
- App memory: [.specify/memory/app/technology-stack.md](.specify/memory/app/technology-stack.md)
- Live coverage page: [docs/operate/test-coverage.md](docs/operate/test-coverage.md)

<details>
<summary><strong>All validation reports</strong></summary>

- App: [specs/001-full-web-app/validation-report.md](specs/001-full-web-app/validation-report.md)
- MkDocs: [specs/002-add-mkdocs/validation-report.md](specs/002-add-mkdocs/validation-report.md)
- Test coverage: [specs/003-test-coverage/validation-report.md](specs/003-test-coverage/validation-report.md)

</details>

<details>
<summary><strong>All generated docs by perspective</strong> (DR-016 taxonomy)</summary>

- Generated docs root: [docs/](docs)
- Business: [employee](docs/business/employee-management.md) · [skill](docs/business/skill-management.md) · [assignment](docs/business/assignment-management.md)
- Requirements: [employee](docs/requirements/employee-management.md) · [skill](docs/requirements/skill-management.md) · [assignment](docs/requirements/assignment-management.md)
- Design: [employee](docs/design/employee-management.md) · [skill](docs/design/skill-management.md) · [assignment](docs/design/assignment-management.md)
- Usage: [employee](docs/usage/employee-management.md) · [skill](docs/usage/skill-management.md) · [assignment](docs/usage/assignment-management.md)
- Operate: [deployment](docs/operate/deployment.md) · [database](docs/operate/database.md) · [runbook](docs/operate/runbook.md) · [screenshot capture](docs/operate/screenshot-capture.md) · [test coverage](docs/operate/test-coverage.md)

</details>
