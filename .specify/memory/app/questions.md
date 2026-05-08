# Questions

## Status
APPROVED

## Instructions
These approved answers were applied by `next` on `2026-05-08`.
Refine the affected memory files in a later scoped change if the project needs to override them.

## Questions

### Q1. Which web UI delivery model should the first HRIS application use?

Default answer:
Use a React-based internal web UI served by the monolith, with REST endpoints in the same application.

Rationale:
The approved `web-monolith` profile already treats a combined UI and REST application as the default. Choosing the React path resolves the first major implementation split without changing the overall architecture profile.

Impact if changed:
Changes source layout, UI contracts, testing approach, and implementation tasks for the first application build.

Status:
applied

### Q2. Which persistence model should the first HRIS application adopt?

Default answer:
Use PostgreSQL as the system-of-record database for employees, skills, assignments, and their relationship tables.

Rationale:
The preset's default transactional store for the `web-monolith` profile is PostgreSQL, and this spec already includes durable data-model and historical record requirements.

Impact if changed:
Changes `technology-stack.md`, operational target areas, data-model design, migration tasks, and runtime wiring.

Status:
applied

### Q3. Which authentication/session approach should v1 use?

Default answer:
Use app-managed internal staff accounts with session-based authentication, while deferring fine-grained role design to a later scoped change.

Rationale:
This matches the approved spec-local access model and keeps the first release inside the monolith without introducing external identity integration.

Impact if changed:
Changes authentication flows, policy decisions, data model, contracts, and implementation tasks.

Status:
applied
