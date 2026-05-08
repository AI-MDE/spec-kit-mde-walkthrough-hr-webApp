# Skill Management System Notes

## Overview

Skill management owns the qualification catalog and the employee-skill relationships that inform assignment readiness.

## Sequence Diagram

```mermaid
sequenceDiagram
  participant Staff
  participant UI
  participant API
  participant DB
  Staff->>UI: Create or select a skill
  UI->>API: POST /api/skills or POST /api/employees/:id/skills
  API->>DB: Persist skill or qualification link
  DB-->>API: Saved record
  API-->>UI: Updated dashboard data
  UI-->>Staff: Show linked skill on employee profile
```

## Design Notes

- Skill catalog entries are reusable across employees and assignments.
- Qualification links preserve proficiency and verification state for staffing decisions.
- Retired skills remain in historical records but should not drive new assignment requirements.
