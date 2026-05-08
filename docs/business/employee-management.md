# Employee Management — Business Case

## Why this capability exists

Internal staff need a single, durable record of every employee — who they are, what they do, where they sit in the organization, and whether they are currently active. Without it, every later HRIS workflow (skill tracking, assignment staffing, audit, reporting) starts from a fresh and inconsistent guess about the workforce. Employee records are the anchor; everything else is a join through them.

## Stakeholders

| Role | Interest |
|---|---|
| HR Partner | source of truth for headcount and lifecycle status |
| Department Manager | visibility into who reports into their function |
| Operations Lead | identity of staffable employees for assignments |
| Compliance | accurate and auditable workforce records |

## Value delivered

- A canonical employee record removes ambiguity about department, title, and lifecycle status.
- Lifecycle states (`active`, `inactive`, `archived`) preserve history without polluting the staffable pool.
- Linking skills and assignments through the employee record turns later workflows into joins rather than re-entry.

## Out of scope (for v1)

- Self-service employee profile editing.
- Payroll, benefits, or compensation data.
- Detailed organizational hierarchy beyond `department`.
- External HRIS integration or import.

## Success indicators

- Internal staff can locate any employee record on first attempt.
- Archived employees stay visible for reference but are excluded from active staffing actions.
- Skill and assignment work can be performed without re-entering employee identity.
