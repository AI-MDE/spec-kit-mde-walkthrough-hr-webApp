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

## Documentation

- Static site generator: MkDocs with the Material theme
- Markdown extensions: `pymdownx.superfences` (Mermaid passthrough), `admonition`, `tables`, `toc`
- Build command: `mkdocs build --strict` (also exposed as `npm run docs:build`)
- Local preview: `mkdocs serve` (also `npm run docs:serve`)
- Source layout: `docs/index.md` plus `docs/users/` and `docs/system/` per capability
- System docs must include: Logical Data Model, Physical Data Model, Architecture Diagram, Interaction Diagram(s), and State Diagram(s) where relevant
- User docs must include: screenshots captured against the seed-populated database
- Approved by: `002-add-mkdocs`
- Recorded on: `2026-05-08`

## Deferred Technology Decisions

- Detailed UI component library choice
- Deployment platform specifics beyond the monolith model
- External identity provider integration
