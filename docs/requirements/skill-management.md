# Skill Management — Requirements

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-SM-001 | Authenticated staff can create a skill with `skill_code` (unique), `name`, `category`, and optional `description`. |
| FR-SM-002 | A skill defaults to `status = active` on creation. |
| FR-SM-003 | Authenticated staff can transition a skill through `active → retired → archived`. |
| FR-SM-004 | Retired and archived skills are excluded from selectors used to attach a skill to an employee or to declare an assignment requirement. |
| FR-SM-005 | Authenticated staff can attach a skill to an employee with `proficiency` (`basic` / `intermediate` / `advanced` / `expert`) and `verification_status` (`verified` / `pending review`). |
| FR-SM-006 | Re-attaching the same skill to the same employee updates proficiency and verification rather than creating a duplicate row. |
| FR-SM-007 | The dashboard surfaces, for each active skill, the count of employees currently linked to it. |

## Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-SM-001 | The catalog supports at least the seed scale (3 skills) without pagination; future growth into the dozens does not require schema change. |
| NFR-SM-002 | Skill name and `skill_code` are independently unique to allow renaming without reusing identity. |
| NFR-SM-003 | Soft-retiring a skill does not break employee or assignment records that already reference it. |

## Acceptance Scenarios

- **Catalog is reusable** — `SK-001 Employee Relations` can be attached to multiple employees and required by multiple assignments, all referencing the same row.
- **Retirement is non-destructive** — retiring `SK-002` removes it from the active selector but the existing employee qualification on `E-101` remains.
- **Reattach updates** — attaching `SK-001` to `E-100` again with `expert` updates proficiency rather than creating a second row.

## Dependencies

- Employee management (`employee-management`) consumes employee identity for the qualification join.
- Assignment management (`assignment-management`) consumes skill identity for requirements.
- Session service for authentication.
