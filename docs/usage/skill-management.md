# Skill Management Guide

## Purpose

Use skill management to maintain the shared qualification catalog and the employee-skill relationships used for staffing decisions.

## Key Tasks

1. Create a skill with a unique skill code, name, category, and short description.
2. Review the skill catalog to confirm coverage across categories.
3. Retire skills that the organization no longer recognizes — historical records remain visible but the skill cannot be added to new employees or assignments.

## The Skills view

The **Skills** tab lists every skill, its category, status, description, and the count of employees currently qualified against it.

![Skills tab populated with seed data](screenshots/dashboard-skills.png)

The seed data ships with three skills:

| Code | Name | Category | Status | Linked employees |
|------|------|----------|--------|------------------|
| SK-001 | Employee Relations | HR | active | 1 |
| SK-002 | Staff Scheduling | Operations | active | 1 |
| SK-003 | Compliance Review | HR | active | 1 |

## Linking employees and skills

Use the **Link employee skills** form on the right rail to attach a skill to an employee with a proficiency level (`basic`, `intermediate`, `advanced`, `expert`) and verification status (`verified`, `pending review`).

## Expected Behavior

- Active skills can be linked to employees and used on assignment requirements.
- Retired skills disappear from the active selectors but remain visible on existing employee cards and assignment requirements for historical context.
- The "employees linked" count updates as soon as a new employee-skill link is saved.
