# Plan - Initial Project Setup

## Planning Goal

Turn the approved greenfield setup spec into a durable governance and project-memory baseline for the HRIS application without introducing source code or implementation work outside the declared target areas.

## Inputs Reviewed

- `specs/000-initial-project-setup/spec.md`
- `specs/000-initial-project-setup/questions.md`
- `.specify/memory/constitution.md`
- `.specify/presets/mde/RESOLUTION.md`
- `.specify/presets/mde/QUESTION_POLICY.md`
- `.specify/presets/mde/IMPACT_ANALYSIS.md`
- `.specify/presets/mde/defaults/profiles/web-monolith.md`
- `.specify/presets/mde/defaults/architecture.md`
- `.specify/presets/mde/defaults/design-rules.md`

## Impact Summary

- `constitution: .specify/memory/constitution.md (create)`
- `memory: .specify/memory/app/ (create)`

The approved setup answers confirm a `web-monolith` baseline for an internal HR management application with no additional compliance framework declared at setup time.

## Workstreams

### Constitution Baseline

- Replace the placeholder constitution with a project-specific constitution.
- Record the approved project name, domain context, user audience, compliance context, and mde authority rules.

### App Memory Baseline

- Create the initial `.specify/memory/app/` structure needed for durable architecture, design-rule, business-requirement, and glossary knowledge.
- Promote the checked Application Profile rules into durable memory.

### Spec Finalization

- Apply approved question answers to the setup artifacts.
- Create review and validation evidence that shows the setup spec completed within target areas.

## Artifact Strategy

- Update `.specify/memory/constitution.md`
- Create `.specify/memory/app/architecture.md`
- Create `.specify/memory/app/design-rules.md`
- Create `.specify/memory/app/business-requirements.md`
- Create `.specify/memory/app/glossary.md`
- Create `specs/000-initial-project-setup/plan.md`
- Create `specs/000-initial-project-setup/tasks.md`
- Create `specs/000-initial-project-setup/review.md`
- Create `specs/000-initial-project-setup/validation-report.md`

## Validation Strategy

- Confirm all approved questions are applied and closed in `questions.md`.
- Verify all changed files stay inside `Target Areas`.
- Review plan/task/spec consistency in `review.md`.
- Record completion evidence in `validation-report.md`.

## Risks and Open Questions

- The approved project name remains the repository folder name; a later spec may rename the application-facing title.
- Technology-stack decisions beyond the accepted architecture and design rules remain intentionally deferred.
- Employee, skill, and assignment capabilities need dedicated follow-on specs before implementation work begins.
