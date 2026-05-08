# Questions

## Status
PENDING REVIEW

## Instructions
Review the questions and default answers below. Edit answers directly if needed.
If you say `next`, the proposed answers are treated as approved.

## Questions

### Q1. Should this first web-app release include employee self-service?

Default answer:
No. Limit this spec to staff-admin workflows for HR staff, operations staff, and managers acting as internal administrators.

Rationale:
The current business requirements and project baseline focus on internal staff operations. Adding employee self-service changes the audience, security model, and UI surface materially.

Impact if changed:
Broadens scope into additional user journeys, permissions, and user-facing documentation.

Status:
proposed

### Q2. How should assignment staffing work in v1?

Default answer:
Use manual assignment management with qualification visibility, but do not include automated matching or optimization.

Rationale:
Manual staffing still delivers the core business value while keeping scope aligned with an initial operational web app.

Impact if changed:
Could expand the spec into recommendation logic, ranking rules, or optimization workflows that affect data model, acceptance criteria, and implementation complexity.

Status:
proposed

### Q3. What access-control depth should this spec assume?

Default answer:
Use a simple internal-staff access model for v1 and defer detailed role-by-role permissions to a later scoped change.

Rationale:
The project baseline already identifies internal staff as the primary audience, but a full role matrix has not yet been defined in project memory.

Impact if changed:
Could introduce broader policy, capability, and UI scope around approvals, restricted actions, and audit behavior.

Status:
proposed
