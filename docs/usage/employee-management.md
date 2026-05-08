# Employee Management Guide

## Purpose

Use the employee management area to maintain the core workforce records that the rest of the HRIS depends on.

## Sign in

Use the seeded administrator account (`admin@hris.local` / `changeme123`) on a fresh install. Production deployments should change the password before first sign-in.

![HRIS sign-in screen](screenshots/login.png)

## Key Tasks

1. Create a new employee record with the employee code, full name, title, and department.
2. Review employee cards to confirm department, title, and lifecycle status.
3. Archive inactive employees when they should remain historically visible but no longer appear as active staffing candidates.

## The Employees view

After signing in, the **Employees** tab shows every employee in the system. Each card carries the employee code, name, title, department, status badge, and any linked skills.

![Employees tab populated with seed data](screenshots/dashboard-employees.png)

The seed data ships with three employees:

| Code | Name | Title | Department | Status | Skills |
|------|------|-------|------------|--------|--------|
| E-100 | Alex Carter | HR Partner | People Operations | active | Employee Relations (advanced), Compliance Review (intermediate) |
| E-101 | Jordan Lee | Project Analyst | Operations | active | Staff Scheduling (advanced) |
| E-102 | Morgan Silva | Program Coordinator | Operations | inactive | — |

## Expected Behavior

- New employees appear in the shared dashboard immediately after creation.
- Archived or inactive employees stay visible for reference but are excluded from new staffing actions.
- Skill qualifications linked to an employee appear on the employee card for quick review.
