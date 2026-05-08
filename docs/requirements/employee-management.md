# Employee Management — Requirements

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-EM-001 | Authenticated staff can create an employee record with `employee_code` (unique), `full_name`, `job_title`, and `department`. `email` is optional. |
| FR-EM-002 | The system rejects creation when `employee_code` is missing or duplicates an existing record. |
| FR-EM-003 | An employee defaults to `status = active` on creation. |
| FR-EM-004 | Authenticated staff can transition an employee through `active → inactive → archived`. Archive is terminal in v1. |
| FR-EM-005 | Inactive and archived employees are excluded from staffing selectors. |
| FR-EM-006 | Each employee carries a list of skill qualifications with proficiency level and verification status. |
| FR-EM-007 | The dashboard returns the full set of employees in one fetch; no pagination is required for v1. |

## Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-EM-001 | Employee status changes are auditable through the `updated_at` timestamp. |
| NFR-EM-002 | Deleting an employee cascades to their skill qualifications and any staffing rows; the application prefers status changes over deletes for everything except seeded test data. |
| NFR-EM-003 | The employee API is reachable only by authenticated staff sessions; an expired or missing cookie returns `401`. |

## Acceptance Scenarios

- **Create then qualify** — staff can create `E-200`, attach `SK-001` at `intermediate`, and see the qualification appear on the employee card without a page reload.
- **Block staffing of inactive employee** — marking `E-101` `inactive` removes them from the staffing selector for new assignments without affecting their existing staffing rows.
- **Archive preserves history** — archiving `E-102` keeps them visible on historical assignments but blocks new staffing.

## Dependencies

- Skill catalog (`skill-management`) for employee-skill linkage.
- Assignment management (`assignment-management`) consumes employee status during staffing.
- Session service for the authenticated staff cookie.
