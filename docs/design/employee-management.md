# Employee Management — System Reference

## Overview

Employee management owns the workforce record that anchors every later HRIS workflow. This page documents the logical and physical data models, the architecture surface, the key interactions, and the lifecycle of an employee record.

## Logical Data Model

The logical model captures the business-level entities and their relationships, independent of any physical column types.

```mermaid
erDiagram
  STAFF_USER ||--o{ SESSION : "owns"
  STAFF_USER {
    string email
    string fullName
    boolean isActive
  }
  EMPLOYEE ||--o{ EMPLOYEE_SKILL : "qualified for"
  EMPLOYEE ||--o{ ASSIGNMENT_STAFFING : "placed on"
  EMPLOYEE {
    string employeeCode
    string fullName
    string email
    string jobTitle
    string department
    string status
  }
  SKILL ||--o{ EMPLOYEE_SKILL : "referenced by"
  SKILL {
    string skillCode
    string name
  }
  EMPLOYEE_SKILL {
    string proficiency
    string verificationStatus
    date lastVerifiedAt
  }
```

The employee is the durable record; sessions belong to staff users (not employees), so an employee cannot sign in unless they are also a staff user — that separation is intentional for v1 access control.

## Physical Data Model

The physical model adds PostgreSQL column types, constraints, and indexes that the application depends on.

```mermaid
erDiagram
  staff_users ||--o{ sessions : "user_id"
  staff_users {
    SERIAL id PK
    TEXT email UK "NOT NULL"
    TEXT full_name "NOT NULL"
    TEXT password_hash "NOT NULL"
    BOOLEAN is_active "DEFAULT true"
    TIMESTAMPTZ created_at "DEFAULT now()"
  }
  sessions {
    TEXT token PK
    INTEGER user_id FK "ON DELETE CASCADE"
    TIMESTAMPTZ expires_at "NOT NULL"
    TIMESTAMPTZ created_at "DEFAULT now()"
  }
  employees ||--o{ employee_skills : "employee_id"
  employees {
    SERIAL id PK
    TEXT employee_code UK "NOT NULL"
    TEXT full_name "NOT NULL"
    TEXT email "nullable"
    TEXT job_title "NOT NULL"
    TEXT department "NOT NULL"
    TEXT status "CHECK active_inactive_archived"
    TEXT notes "DEFAULT empty"
    TIMESTAMPTZ created_at "DEFAULT now()"
    TIMESTAMPTZ updated_at "DEFAULT now()"
  }
  skills ||--o{ employee_skills : "skill_id"
  skills {
    SERIAL id PK
    TEXT skill_code UK
    TEXT name UK
  }
  employee_skills {
    SERIAL id PK
    INTEGER employee_id FK "ON DELETE CASCADE"
    INTEGER skill_id FK "ON DELETE CASCADE"
    TEXT proficiency "NOT NULL"
    TEXT verification_status "NOT NULL"
    DATE last_verified_at "nullable"
    TIMESTAMPTZ created_at "DEFAULT now()"
  }
```

`UNIQUE (employee_id, skill_id)` on `employee_skills` keeps an employee from holding the same skill twice; deletion of an employee cascades to qualifications.

## Architecture

```mermaid
flowchart LR
  Browser[React SPA<br/>src/client/]
  Express[Express runtime<br/>src/server/app.ts]
  Session[Session service<br/>src/server/services/sessionService.ts]
  Repo[HRIS repository<br/>src/server/repositories/hrisRepository.ts]
  DB[(PostgreSQL)]
  Browser -- "fetch /api/*" --> Express
  Express -- "cookie" --> Session
  Express --> Repo
  Repo -- "pg pool" --> DB
```

The runtime is a single-process modular monolith. Authentication state lives in cookies signed by `SESSION_SECRET`; the session service validates and refreshes the row in `sessions` on each authenticated request before the repository runs the actual query.

## Interactions

### Create employee

```mermaid
sequenceDiagram
  participant Staff
  participant UI as React UI
  participant API as Express API
  participant Session as sessionService
  participant Repo as hrisRepository
  participant DB as PostgreSQL
  Staff->>UI: Submit "Add employee" form
  UI->>API: POST /api/employees
  API->>Session: validateCookie(token)
  Session->>DB: SELECT FROM sessions WHERE token=? AND expires_at>now()
  DB-->>Session: row
  Session-->>API: ok
  API->>Repo: createEmployee(payload)
  Repo->>DB: INSERT INTO employees (...) RETURNING *
  DB-->>Repo: new row
  Repo-->>API: Employee
  API-->>UI: 201 + Employee
  UI-->>Staff: Refresh dashboard, show new card
```

### Attach a skill to an employee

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
  Repo->>DB: INSERT INTO employee_skills (...) ON CONFLICT DO UPDATE
  DB-->>Repo: row
  Repo-->>API: EmployeeSkill
  API-->>UI: 200 + EmployeeSkill
  UI-->>Staff: Skill chip appears on employee card
```

## Employee lifecycle

```mermaid
stateDiagram-v2
  [*] --> active : create employee
  active --> inactive : mark inactive
  inactive --> active : reactivate
  active --> archived : archive
  inactive --> archived : archive
  archived --> [*]
  note right of inactive
    inactive employees stay visible
    but cannot be staffed on new
    assignments
  end note
  note right of archived
    archived is terminal in v1;
    revival requires a new spec
  end note
```

## Design notes

- Employee creation captures the base workforce identity needed for later qualification and staffing.
- Archiving is a lifecycle change, not a hard delete.
- Assignment staffing checks employee status before allowing placement.
