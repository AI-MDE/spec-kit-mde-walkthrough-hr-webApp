# Assignment Management Guide

## Purpose

Use assignment management to plan a piece of work, declare the skills it needs, and place qualified employees on it.

## Key Tasks

1. Create an assignment with a unique code, title, short summary, and start/end dates.
2. Define the skill requirements for the assignment with a required level.
3. Staff the assignment by attaching qualified employees.

## The Assignments view

The **Assignments** tab shows every assignment with its status badge, declared skill requirements, and current staffing.

![Assignments tab populated with seed data](screenshots/dashboard-assignments.png)

The seed data ships with two assignments:

| Code | Title | Status | Required skill | Staffing |
|------|-------|--------|----------------|----------|
| AS-100 | New Hire Orientation | open | Employee Relations (intermediate) | Alex Carter (E-100) |
| AS-101 | Quarterly Compliance Audit | open | Compliance Review (intermediate) | — |

## Defining requirements and staffing

Use the **Define assignment requirements** form to attach a skill and required level to an assignment, and the **Staff assignments** form to place an active employee on the assignment.

## Expected Behavior

- Assignments default to `open` and become eligible for staffing as soon as the requirements are recorded.
- Staffing checks the employee status: only `active` employees appear in the staffing selector.
- Completed and cancelled assignments stay visible for reporting but cannot accept new staffing.
