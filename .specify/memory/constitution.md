# greenfield-setup-walkthrough Constitution

## Domain Context

- Business domain: HR management
- Primary users: internal staff
- Initial application scope: a sample HRIS for managing employees, skills, and assignments
- Compliance context: none
- Default architecture profile: web-monolith

## I. Spec Kit First

Normal Spec Kit artifacts are the project contract. Scoped work is tracked through `spec.md`, `plan.md`, `tasks.md`, `review.md`, and `validation-report.md` rather than through parallel sidecar systems.

## II. Scoped Change Control

Meaningful repository changes happen through scoped specs under `specs/NNN-change-name/`. Each spec must declare `Change Impact`, `Target Areas`, and `Out of Scope` before downstream planning or implementation proceeds.

## III. Durable System Knowledge

Durable application knowledge belongs in `.specify/memory/app/`. Spec-local details stay in the active spec folder unless they become project-wide truth.

## IV. No Heavy Trace-Map System by Default

The project does not create trace-map files, JSON companion files, or separate implementation-contract files by default. Additional artifact types require a real project need.

## V. Contracts Rule

Contracts represent callable or depended-on surfaces. When future specs introduce routes, pages, events, read models, or external integrations, they belong in the spec's `contracts/` folder or durable project memory when the surface becomes app-wide.

## VI. Highest Valid Change Rule

Changes must land at the highest valid level: constitution, application memory, capability, or spec-only work. Broader decisions must not be buried inside local implementation tasks.

## VII. Controlled AI Context

Agents must read the active spec, relevant project memory, and the mde preset authority files before making file changes. Work must stay inside declared target areas and must not touch unrelated repository paths.

## VIII. Validation and Evidence

A spec is not complete until its declared impacts are addressed, readiness has been reviewed, and validation evidence is recorded when validation is performed. For non-code specs, artifact consistency and scope compliance are the required evidence.

## IX. Session Accountability

Every material user interaction and AI action is logged in `logs/<YYYY-MM-DD>.md` and mirrored to `specs/NNN-change-name/session-log.md` when the interaction targets a specific spec.

## X. Preset Authority

Any AI agent working in this repository must consult the mde preset before creating, modifying, or removing files. The authoritative sources are:

- `.specify/presets/mde/RESOLUTION.md`
- `.specify/presets/mde/QUESTION_POLICY.md`
- `.specify/presets/mde/IMPACT_ANALYSIS.md`
- `.specify/presets/mde/commands/`
- `.specify/presets/mde/templates/`
- `.specify/presets/mde/defaults/`

`.specify/presets/mde/docs/` is human reference only and does not govern agent behavior.

## Governance

This constitution governs all future specs, plans, tasks, and implementations in the repository. Amendments must happen through scoped change control and must keep downstream artifacts consistent.

**Version**: 1.0.0 | **Ratified**: 2026-05-08 | **Last Amended**: 2026-05-08

<!-- mde-preset:start -->
## mde Preset Reference

This project incorporates the mde preset. Principle X (Preset Authority) is binding.

Authoritative preset sources:

- .specify/presets/mde/RESOLUTION.md
- .specify/presets/mde/QUESTION_POLICY.md
- .specify/presets/mde/IMPACT_ANALYSIS.md
- .specify/presets/mde/commands/
- .specify/presets/mde/templates/constitution-template-mde-addendum.md

If this constitution does not yet contain a Principle X (Preset Authority) section because /speckit-constitution has not been run under preset authority, the addendum file above is the binding source until it is.

The preset's commands/ folder governs slash-command behavior.
.specify/presets/mde/docs/ is human reference only — agents must not read from it.
<!-- mde-preset:end -->
