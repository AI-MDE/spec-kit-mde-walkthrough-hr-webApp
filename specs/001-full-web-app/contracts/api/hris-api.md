# HRIS API Contracts

## Employee Management

- `POST /api/employees`
  - Create an employee record
- `PUT /api/employees/:id`
  - Update employee details or lifecycle status
- `POST /api/employees/:id/archive`
  - Archive an employee while keeping the record historically visible
- `POST /api/employees/:id/skills`
  - Link or update a skill qualification for an employee

## Skill Management

- `POST /api/skills`
  - Create a skill catalog entry
- `PUT /api/skills/:id`
  - Update skill details or lifecycle status
- `POST /api/skills/:id/archive`
  - Archive a skill while preserving historical references

## Assignment Management

- `POST /api/assignments`
  - Create an assignment record
- `PUT /api/assignments/:id`
  - Update assignment details or lifecycle status
- `POST /api/assignments/:id/requirements`
  - Define or update skill requirements for an assignment
- `POST /api/assignments/:id/staff`
  - Assign an eligible employee to an assignment

## Shared Application Endpoints

- `POST /api/session/login`
  - Authenticate an internal staff user and create a session
- `POST /api/session/logout`
  - Clear the active session
- `GET /api/dashboard`
  - Return the current staff user plus employee, skill, and assignment data for the internal UI
