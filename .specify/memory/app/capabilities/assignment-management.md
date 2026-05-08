# Capability - Assignment Management

## Summary

Assignment management owns the operational work records that connect staffing demand to qualified employees.

## Boundaries

- **Owns:** assignments, assignment requirements, assignment staffing, assignment lifecycle status
- **Does not own:** employee profile details (employee-management), reusable skill definitions (skill-management)

## Contracts

- API endpoints — `specs/001-full-web-app/contracts/api/hris-api.md#assignment-management`
- UI routes — `specs/001-full-web-app/contracts/ui/hris-ui.md#assignment-management`

## Data Model

- `Assignment`
- `Assignment Requirement`
- `Assignment Staffing`

## Dependencies

- **Internal:** employee-management for active employee eligibility, skill-management for assignment requirements and qualification checks
- **External:** PostgreSQL persistence and internal staff authentication infrastructure

## Documentation

- **User:** `docs/users/assignment-management.md` (last updated by `001-full-web-app`)
- **System:** `docs/system/assignment-management.md` (last updated by `001-full-web-app`)
- **Diagrams:** `docs/system/assignment-management.md` ERD and staffing workflow diagrams (last updated by `001-full-web-app`)

## Spec History

- `001-full-web-app` — created the initial assignment lifecycle, requirement tracking, staffing rules, and related documentation

## Open Questions

- None at capability scope.

## Notes

The first release intentionally uses manual staffing decisions rather than automated recommendation or optimization.
