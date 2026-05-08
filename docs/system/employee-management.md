# Employee Management System Notes

## Overview

Employee management owns the workforce record that anchors every later HRIS workflow.

## ERD

```mermaid
erDiagram
  STAFF_USERS ||--o{ SESSIONS : owns
  EMPLOYEES ||--o{ EMPLOYEE_SKILLS : qualifies
  SKILLS ||--o{ EMPLOYEE_SKILLS : referenced_by
  EMPLOYEES ||--o{ ASSIGNMENT_STAFFING : staffed_on
  ASSIGNMENTS ||--o{ ASSIGNMENT_STAFFING : has
  ASSIGNMENTS ||--o{ ASSIGNMENT_REQUIREMENTS : requires
  SKILLS ||--o{ ASSIGNMENT_REQUIREMENTS : requested_by
```

## Workflow Notes

- Employee creation captures the base workforce identity needed for later qualification and staffing.
- Archiving is a lifecycle change, not a hard delete.
- Assignment staffing checks employee status before allowing placement.
