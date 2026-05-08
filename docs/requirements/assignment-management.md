# Assignment Management — Requirements

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-AM-001 | Authenticated staff can create an assignment with `assignment_code` (unique), `title`, `summary`, optional `start_date`, and optional `end_date`. |
| FR-AM-002 | An assignment defaults to `status = open` on creation. |
| FR-AM-003 | Authenticated staff can declare a required skill on an assignment with a `required_level` (`basic` / `intermediate` / `advanced` / `expert`). |
| FR-AM-004 | Re-declaring the same skill on the same assignment updates `required_level` rather than creating a duplicate row. |
| FR-AM-005 | Authenticated staff can staff an active employee onto an assignment, creating a staffing row with `staffing_status = assigned`. |
| FR-AM-006 | The system rejects staffing of an inactive or archived employee. |
| FR-AM-007 | Assignments can transition `open → filled → completed` and `open|filled → cancelled`. Completed and cancelled are terminal. |
| FR-AM-008 | The dashboard returns each assignment with its requirements and staffing rows pre-joined. |

## Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-AM-001 | Cascading deletes on requirements and staffing follow assignment deletion; the application prefers status changes over deletes. |
| NFR-AM-002 | Staffing duplicates are prevented by `UNIQUE (assignment_id, employee_id)`. |
| NFR-AM-003 | Assignment requirement duplicates are prevented by `UNIQUE (assignment_id, skill_id)`. |

## Acceptance Scenarios

- **Plan, declare, staff** — `AS-200` can be created, given a `Compliance Review (intermediate)` requirement, and have `E-100` placed on it without leaving the dashboard.
- **Block unqualified staffing of inactive** — staffing `E-102` (inactive) on a new assignment is rejected at the API.
- **Lifecycle terminus** — completing `AS-100` blocks further staffing changes and remains visible for reporting.

## Dependencies

- Employee management (`employee-management`) for active-employee selectors.
- Skill management (`skill-management`) for required-skill selectors.
- Session service for authentication.
