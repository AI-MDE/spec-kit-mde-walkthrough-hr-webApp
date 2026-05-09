# Technology Stack

## Delivery Model

- Frontend: React-based internal web UI served by the monolith
- Backend: REST endpoints in the same monolithic application
- Approved by: `001-full-web-app`
- Recorded on: `2026-05-08`

## Runtime

- Application runtime: Node.js
- Language baseline: TypeScript for server and client code
- UI delivery: Single internal web application optimized for desktop staff workflows

## Persistence

- System-of-record database: PostgreSQL
- Migration model: repository-owned SQL migrations and seed data
- Historical records: archived employees, retired skills, and completed assignments remain queryable in the same system

## Authentication

- App-managed internal staff accounts
- Session-based authentication for the first release
- Fine-grained role segmentation deferred to a later scoped change

## Testing and Validation

- Automated test focus: API, workflow, and UI integration relevant to employee, skill, and assignment flows
- Validation expectation: runnable build, test, and database lifecycle scripts in the repository
- Test framework: Vitest 3.x with Supertest for HTTP integration
- Test database isolation: `db/scripts/run-tests.mjs` drops, recreates, migrates, and seeds the `..._test` database before every run so tests are idempotent
- Coverage tool: `@vitest/coverage-v8` with `text` + `lcov` + `json-summary` reporters
- Coverage location: `coverage/` (gitignored): `lcov.info`, `coverage-summary.json`, plus an HTML report under `coverage/lcov-report/`
- Coverage threshold (DR-018): soft 70% on lines, branches, functions, statements — `npm test` prints a labeled warning when any metric falls below but does not fail the build
- Approved by: `003-test-coverage`
- Recorded on: `2026-05-08`

## Documentation

- Static site generator: MkDocs with the Material theme + `mkdocs-literate-nav`
- Markdown extensions: `pymdownx.superfences` (Mermaid passthrough), `pymdownx.details`, `admonition`, `attr_list`, `def_list`, `tables`, `toc`
- Folder convention: config and scripts live in `mkdocs/` (committed); `mkdocs/docs/` is gitignored and recreated by `mkdocs/scripts/setup.ps1` as a junction tree pointing at the source documentation under `docs/` and live project content (`.specify/memory`, `specs`, `logs`).
- Build command: `mkdocs build --strict` (also `npm run docs:build`)
- Local preview: `mkdocs serve` (also `npm run docs:serve`)
- Screenshot capture: Playwright + chromium via `npm run docs:screenshots`, captures into `docs/usage/screenshots/` against the seed-populated app on port 3001

### Documentation taxonomy (DR-016)

Documentation is organized into five perspectives, each in its own folder under `docs/`:

| Folder | Perspective | Question | Scope |
|---|---|---|---|
| `docs/business/` | Business | Why | per-capability |
| `docs/requirements/` | Requirements | What | per-capability |
| `docs/design/` | Design | How | per-capability, with diagrams |
| `docs/usage/` | Usage | Use | per-capability, with screenshots |
| `docs/operate/` | Operate | Run | cross-cutting (deployment, database, runbook, screenshot capture) |

### Documentation quality (DR-017)

- Design pages must include Logical Data Model, Physical Data Model, Architecture, Interaction (sequence), and State (where relevant) diagrams as Mermaid blocks. The Physical Data Model must match the migrations on disk.
- Usage pages must include screenshots captured by `npm run docs:screenshots` against the seed-populated database. Manual ad-hoc captures are not durable evidence.
- Approved by: `002-add-mkdocs`
- Recorded on: `2026-05-08`

## Deferred Technology Decisions

- Detailed UI component library choice
- Deployment platform specifics beyond the monolith model
- External identity provider integration
