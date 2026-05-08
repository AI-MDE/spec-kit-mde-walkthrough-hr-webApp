# Assignment Management — System Reference

## Overview

Assignment management coordinates staffing demand with the employees and skills already maintained elsewhere in the HRIS. This page documents the logical and physical data models, the architecture, the key interactions, and the assignment and staffing lifecycles.

## Logical Data Model

```mermaid
erDiagram
  ASSIGNMENT ||--o{ ASSIGNMENT_REQUIREMENT : "needs"
  ASSIGNMENT ||--o{ ASSIGNMENT_STAFFING : "staffed by"
  ASSIGNMENT {
    string assignmentCode
    string title
    string summary
    string status
    date startDate
    date endDate
  }
  ASSIGNMENT_REQUIREMENT {
    string requiredLevel
  }
  ASSIGNMENT_STAFFING {
    string staffingStatus
  }
  SKILL ||--o{ ASSIGNMENT_REQUIREMENT : "specifies"
  EMPLOYEE ||--o{ ASSIGNMENT_STAFFING : "placed on"
```

An assignment is a unit of work; requirements declare the skills it needs; staffing rows record actual employee placements. The two join tables intentionally let the requirement and staffing lifecycles evolve independently of the parent assignment.

## Physical Data Model

```mermaid
erDiagram
  assignments ||--o{ assignment_requirements : "assignment_id"
  assignments ||--o{ assignment_staffing : "assignment_id"
  assignments {
    SERIAL id PK
    TEXT assignment_code UK "NOT NULL"
    TEXT title "NOT NULL"
    TEXT summary "NOT NULL"
    TEXT status "CHECK open_filled_completed_cancelled"
    DATE start_date "nullable"
    DATE end_date "nullable"
    TEXT notes "DEFAULT empty"
    TIMESTAMPTZ created_at
    TIMESTAMPTZ updated_at
  }
  assignment_requirements {
    SERIAL id PK
    INTEGER assignment_id FK "ON DELETE CASCADE"
    INTEGER skill_id FK "ON DELETE CASCADE"
    TEXT required_level "NOT NULL"
    UNIQUE assignment_skill_pair
  }
  assignment_staffing {
    SERIAL id PK
    INTEGER assignment_id FK "ON DELETE CASCADE"
    INTEGER employee_id FK "ON DELETE CASCADE"
    TEXT staffing_status "CHECK assigned_completed_removed"
    TIMESTAMPTZ assigned_at "DEFAULT now()"
    UNIQUE assignment_employee_pair
  }
```

Cascade-on-delete on both join tables means deleting an assignment removes its requirements and staffing rows; in v1 the application uses status changes rather than deletes for everything except seeded test data.

## Architecture

```mermaid
flowchart LR
  Browser[React SPA]
  Express[Express runtime]
  Repo[HRIS repository]
  DB[(PostgreSQL)]
  Browser -- "fetch /api/assignments" --> Express
  Browser -- "fetch /api/assignments/:id/requirements" --> Express
  Browser -- "fetch /api/assignments/:id/staff" --> Express
  Express --> Repo
  Repo -- "pg pool" --> DB
```

Assignment requirements and staffing share a single repository; the dashboard endpoint joins through them so the UI gets a fully populated `Assignment` object in one round-trip.

## Interactions

### Create an assignment, declare a requirement, staff an employee

```mermaid
sequenceDiagram
  participant Staff
  participant UI as React UI
  participant API as Express API
  participant Repo as hrisRepository
  participant DB as PostgreSQL
  Staff->>UI: "Create assignment" submit
  UI->>API: POST /api/assignments
  API->>Repo: createAssignment(payload)
  Repo->>DB: INSERT INTO assignments (...)
  DB-->>API: Assignment row
  API-->>UI: 201 + Assignment
  Staff->>UI: "Define assignment requirements" submit
  UI->>API: POST /api/assignments/:id/requirements
  API->>Repo: addRequirement(assignmentId, skillId, level)
  Repo->>DB: INSERT INTO assignment_requirements ON CONFLICT DO UPDATE
  DB-->>API: row
  API-->>UI: 200 + Requirement
  Staff->>UI: "Staff assignments" submit
  UI->>API: POST /api/assignments/:id/staff
  API->>Repo: staffAssignment(assignmentId, employeeId)
  Repo->>DB: INSERT INTO assignment_staffing (status='assigned')
  DB-->>API: row
  API-->>UI: 200 + Staffing
  UI-->>Staff: Card now shows requirement and staffing chips
```

## Assignment lifecycle

```mermaid
stateDiagram-v2
  [*] --> open : create assignment
  open --> filled : every requirement covered by staffing
  filled --> open : staffing removed before completion
  filled --> completed : work finished
  open --> cancelled : abandoned before staffing
  filled --> cancelled : abandoned after staffing
  completed --> [*]
  cancelled --> [*]
```

## Staffing lifecycle

```mermaid
stateDiagram-v2
  [*] --> assigned : staff assignment
  assigned --> removed : un-staff
  assigned --> completed : assignment marked completed
  removed --> [*]
  completed --> [*]
```

## Design notes

- Only active employees can be staffed on new assignments.
- Assignment requirements using retired or archived skills should be corrected before staffing proceeds.
- The first release intentionally uses manual staffing rather than recommendation logic.
