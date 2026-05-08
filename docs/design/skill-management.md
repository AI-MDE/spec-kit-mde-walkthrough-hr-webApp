# Skill Management — System Reference

## Overview

Skill management owns the qualification catalog and the employee-skill relationships that inform assignment readiness. This page documents the logical and physical data models, the architecture, the key interactions, and the skill lifecycle.

## Logical Data Model

```mermaid
erDiagram
  SKILL ||--o{ EMPLOYEE_SKILL : "held by"
  SKILL ||--o{ ASSIGNMENT_REQUIREMENT : "demanded by"
  SKILL {
    string skillCode
    string name
    string category
    string status
    string description
  }
  EMPLOYEE_SKILL {
    string proficiency
    string verificationStatus
    date lastVerifiedAt
  }
  ASSIGNMENT_REQUIREMENT {
    string requiredLevel
  }
  EMPLOYEE ||--o{ EMPLOYEE_SKILL : "qualified for"
  ASSIGNMENT ||--o{ ASSIGNMENT_REQUIREMENT : "needs"
```

A skill is reusable across both sides of the model: it qualifies employees, and it expresses what an assignment needs. Retiring a skill is a lifecycle change on the catalog row, not a delete — historical references survive.

## Physical Data Model

```mermaid
erDiagram
  skills ||--o{ employee_skills : "skill_id"
  skills ||--o{ assignment_requirements : "skill_id"
  skills {
    SERIAL id PK
    TEXT skill_code UK "NOT NULL"
    TEXT name UK "NOT NULL"
    TEXT category "NOT NULL"
    TEXT status "CHECK active_retired_archived"
    TEXT description "DEFAULT empty"
    TIMESTAMPTZ created_at "DEFAULT now()"
    TIMESTAMPTZ updated_at "DEFAULT now()"
  }
  employee_skills {
    SERIAL id PK
    INTEGER employee_id FK
    INTEGER skill_id FK "ON DELETE CASCADE"
    TEXT proficiency
    TEXT verification_status
    DATE last_verified_at
    UNIQUE employee_skill_pair
  }
  assignment_requirements {
    SERIAL id PK
    INTEGER assignment_id FK
    INTEGER skill_id FK "ON DELETE CASCADE"
    TEXT required_level
    UNIQUE assignment_skill_pair
  }
```

The unique constraints on `(employee_id, skill_id)` and `(assignment_id, skill_id)` keep duplicates out of both join tables. Deleting a skill cascades to both join tables; in practice the application updates `status` rather than deleting.

## Architecture

```mermaid
flowchart LR
  Browser[React SPA]
  Express[Express runtime]
  Repo[HRIS repository]
  DB[(PostgreSQL)]
  Browser -- "fetch /api/skills" --> Express
  Browser -- "fetch /api/employees/:id/skills" --> Express
  Express --> Repo
  Repo -- "pg pool" --> DB
```

Skill catalog reads use the same dashboard endpoint as employees and assignments. The skill catalog is small enough that the dashboard fetches the full list on every refresh; pagination is not required for v1.

## Interactions

### Create a catalog skill

```mermaid
sequenceDiagram
  participant Staff
  participant UI as React UI
  participant API as Express API
  participant Repo as hrisRepository
  participant DB as PostgreSQL
  Staff->>UI: "Add skill" submit
  UI->>API: POST /api/skills
  API->>Repo: createSkill(payload)
  Repo->>DB: INSERT INTO skills (...) RETURNING *
  DB-->>Repo: new row
  Repo-->>API: Skill
  API-->>UI: 201 + Skill
  UI-->>Staff: Skill appears on Skills tab
```

### Qualify an employee

```mermaid
sequenceDiagram
  participant Staff
  participant UI as React UI
  participant API as Express API
  participant Repo as hrisRepository
  participant DB as PostgreSQL
  Staff->>UI: "Link employee skills" submit
  UI->>API: POST /api/employees/:id/skills
  API->>Repo: linkSkill(employeeId, skillId, proficiency, status)
  Repo->>DB: INSERT INTO employee_skills ON CONFLICT DO UPDATE
  DB-->>Repo: row
  Repo-->>API: EmployeeSkill
  API-->>UI: 200 + EmployeeSkill
  UI-->>Staff: Chip appears on employee card; skill's "linked employees" count increments
```

## Skill lifecycle

```mermaid
stateDiagram-v2
  [*] --> active : create skill
  active --> retired : retire
  retired --> active : reinstate
  active --> archived : archive
  retired --> archived : archive
  archived --> [*]
  note right of retired
    retired skills disappear from
    active selectors but remain on
    existing employee qualifications
    and assignment requirements
  end note
```

## Design notes

- Skill catalog entries are reusable across employees and assignments.
- Qualification links preserve proficiency and verification state for staffing decisions.
- Retired skills remain in historical records but should not drive new assignment requirements.
