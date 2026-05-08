# Data Model

## Scope

Defines the shared application data model for the HRIS web application introduced by `001-full-web-app`.

## before

- No durable application data-model file exists yet.
- Employee, skill, and assignment concepts exist only in baseline business requirements and glossary memory.

## after

- **Staff User**
  - `id`
  - `email`
  - `full_name`
  - `password_hash`
  - `is_active`
- **Session**
  - `token`
  - `user_id`
  - `expires_at`
- **Employee**
  - `id`
  - `employee_code`
  - `full_name`
  - `email`
  - `job_title`
  - `department`
  - `status`
  - `notes`
- **Skill**
  - `id`
  - `skill_code`
  - `name`
  - `category`
  - `status`
  - `description`
- **Employee Skill**
  - `employee_id`
  - `skill_id`
  - `proficiency`
  - `verification_status`
  - `last_verified_at`
- **Assignment**
  - `id`
  - `assignment_code`
  - `title`
  - `summary`
  - `status`
  - `start_date`
  - `end_date`
  - `notes`
- **Assignment Requirement**
  - `assignment_id`
  - `skill_id`
  - `required_level`
- **Assignment Staffing**
  - `assignment_id`
  - `employee_id`
  - `staffing_status`
  - `assigned_at`

## conversion

- No historical schema conversion is required because the application begins without an existing database.
- Seed data establishes a first internal staff account plus representative employees, skills, and assignments for validation.

## Ownership

- Employee records are owned by the employee-management capability.
- Skill catalog data and employee-skill qualification links are owned by the skill-management capability.
- Assignments, requirements, and staffing relationships are owned by the assignment-management capability.
- Authentication users and sessions are shared application infrastructure for the internal web app.
