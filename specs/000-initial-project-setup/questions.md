# Questions

## Status
APPROVED

## Instructions
The approved answers below were applied by `next` on `2026-05-08`.
Future changes should be made through a new scoped spec or by refining the affected durable artifact.

## Questions

### Q1. Which architecture profile fits this project?

Default answer:
web-monolith

Options:
- web-monolith (default) - server-rendered + REST API in one process; internal business apps
- microservices - multiple services with bounded contexts; distributed systems
- event-driven - event sourcing or pub/sub patterns; async workflows
- api-only - headless backend with no UI in this codebase
- cli-tool - command-line tool; no UI, often no DB

Rationale:
The request describes a sample HRIS business application with internal data management needs. `web-monolith` fits the default operational shape for an internal staff system unless the project is intentionally distributed or UI-less.

Impact if changed:
A different AR/DR rule set will be pre-populated in `spec.md`'s Application Profile section from `preset/defaults/profiles/<name>.md`.

Status:
applied

### Q2. Project name (app title)?

Default answer:
greenfield-setup-walkthrough

Rationale:
The repository folder name is the preset default. If the user-facing title should instead be `Sample HRIS Application` or another name, edit this answer before `next`.

Impact if changed:
Replaces `[PROJECT_NAME]` placeholders in the constitution.

Status:
applied

### Q3. Business domain?

Default answer:
HR management

Rationale:
The stated scope centers on employees, skills, and assignments, which aligns cleanly with an HR management domain.

Impact if changed:
Pinned in the constitution's Domain Context section. Influences capability naming and out-of-scope decisions.

Status:
applied

### Q4. Primary users?

Default answer:
internal staff

Options:
- internal staff
- external customers
- developers
- mixed

Rationale:
An HRIS is typically used by HR staff, managers, and internal employees rather than external customers.

Impact if changed:
Pinned in the constitution's Domain Context section.

Status:
applied

### Q5. Compliance or regulatory context?

Default answer:
none

Options:
- none
- GDPR
- HIPAA
- PCI
- SOX
- other (describe)

Rationale:
No compliance framework was specified in the request. Recording `none` is better than leaving the setup undefined.

Impact if changed:
Recorded in the constitution's Constraints section.

Status:
applied

### Q6. Accept the default AR/DR rule set for the chosen profile?

Default answer:
accept

Options:
- accept - pre-populate `spec.md`'s Application Profile with the profile's AR and DR rules; the user can still uncheck or edit individual rules in-spec before `next`
- reject - leave the Application Profile empty; rules can be added later via subsequent specs

Rationale:
The default web-monolith rule set is a reasonable starting point for a greenfield internal business app and keeps setup moving without forcing those rules permanently.

Impact if changed:
On reject, `.specify/memory/app/architecture.md` and `.specify/memory/app/design-rules.md` remain empty after promotion.

Status:
applied
