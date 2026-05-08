# Capability - Skill Management

## Summary

Skill management owns the reusable qualification catalog and the employee-skill relationships that make staffing decisions possible.

## Boundaries

- **Owns:** skill catalog entries, skill lifecycle status, employee skill associations, qualification visibility
- **Does not own:** employee record lifecycle (employee-management), assignment staffing actions (assignment-management)

## Contracts

- API endpoints — `specs/001-full-web-app/contracts/api/hris-api.md#skill-management`
- UI routes — `specs/001-full-web-app/contracts/ui/hris-ui.md#skill-management`

## Data Model

- `Skill`
- `Employee Skill`

## Dependencies

- **Internal:** employee-management for employee records, assignment-management for requirement matching
- **External:** PostgreSQL persistence and internal staff authentication infrastructure

## Documentation

- **User:** `docs/users/skill-management.md` (last updated by `001-full-web-app`)
- **System:** `docs/system/skill-management.md` (last updated by `001-full-web-app`)
- **Diagrams:** `docs/system/skill-management.md` data and workflow diagrams (last updated by `001-full-web-app`)

## Spec History

- `001-full-web-app` — created the initial skill catalog, qualification linking, and related contracts/documentation

## Open Questions

- None at capability scope.

## Notes

Retired or archived skills stay visible historically but should not be used as active assignment requirements.
