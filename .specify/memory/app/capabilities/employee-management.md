# Capability - Employee Management

## Summary

Employee management owns the workforce record that every other HRIS workflow depends on. It gives internal staff one place to create, update, search, archive, and review employee records.

## Boundaries

- **Owns:** employee records, employee lifecycle status, employee profile details, employee directory views
- **Does not own:** skill catalog rules (skill-management), assignment creation and staffing (assignment-management)

## Contracts

- API endpoints — `specs/001-full-web-app/contracts/api/hris-api.md#employee-management`
- UI routes — `specs/001-full-web-app/contracts/ui/hris-ui.md#employee-management`

## Data Model

- `Employee`
- Shared view of `Employee Skill` relationships from `.specify/memory/app/data-model.md`

## Dependencies

- **Internal:** skill-management for displayed qualification details, assignment-management for downstream staffing constraints
- **External:** PostgreSQL persistence and internal staff authentication infrastructure

## Documentation

- **User:** `docs/users/employee-management.md` (last updated by `001-full-web-app`)
- **System:** `docs/system/employee-management.md` (last updated by `001-full-web-app`)
- **Diagrams:** `docs/system/employee-management.md` ERD and workflow diagrams (last updated by `001-full-web-app`)

## Spec History

- `001-full-web-app` — created the initial employee management capability, contracts, documentation, and persistence model

## Open Questions

- None at capability scope.

## Notes

Archived employees remain historically visible but are excluded from new staffing by default.
