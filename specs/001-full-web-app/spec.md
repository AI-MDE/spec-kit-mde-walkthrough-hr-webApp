# Feature Specification: HRIS Full Web App

**Feature Branch**: `[001-full-web-app]`  
**Created**: 2026-05-08  
**Status**: Complete  
**Input**: User description: "create a full web-app"

## Summary

Create the first end-to-end internal HRIS web application for managing employees, skills, and assignments in one integrated workflow.

## Change Impact

- capability: `.specify/memory/app/capabilities/employee-management.md` (create)
- capability: `.specify/memory/app/capabilities/skill-management.md` (create)
- capability: `.specify/memory/app/capabilities/assignment-management.md` (create)
- business-requirement: `.specify/memory/app/business-requirements.md` (modify)
- glossary: `.specify/memory/app/glossary.md` (modify)
- technology-stack: `.specify/memory/app/technology-stack.md` (modify)
- data-model: `.specify/memory/app/data-model.md` (create)
- contract: `specs/001-full-web-app/contracts/` (create)
- code: `src/` (create)
- tests: `tests/` (create)
- user-documentation: `docs/users/employee-management.md` (create)
- system-documentation: `docs/system/employee-management.md` (create)
- user-documentation: `docs/users/skill-management.md` (create)
- system-documentation: `docs/system/skill-management.md` (create)
- user-documentation: `docs/users/assignment-management.md` (create)
- system-documentation: `docs/system/assignment-management.md` (create)

## Purpose / Outcome

Turn the HRIS project baseline into a usable internal web application where staff can maintain employee records, manage skills, and assign employees to work without relying on disconnected spreadsheets or ad hoc tracking.

## Target Areas

- `specs/001-full-web-app/`
- `.specify/memory/app/business-requirements.md`
- `.specify/memory/app/glossary.md`
- `.specify/memory/app/technology-stack.md`
- `.specify/memory/app/questions.md`
- `.specify/memory/app/data-model.md`
- `.specify/memory/app/capabilities/`
- `specs/001-full-web-app/contracts/`
- `package.json`
- `db/`
- `migrations/`
- `db/seeds/`
- `config/`
- `.env.example`
- `src/`
- `tests/`
- `docs/users/`
- `docs/system/`

## Out of Scope

- Payroll, benefits, or time-tracking workflows
- Employee self-service portals or external customer access
- Advanced analytics, forecasting, or BI dashboards
- Third-party integrations with identity providers, HR systems, or project-management tools
- Automated assignment optimization beyond basic qualification checks
- A detailed role-by-role permission matrix beyond a shared internal-staff access model

## Current Context

- The project already has a greenfield setup spec and baseline constitution for an internal HRIS application.
- Durable project memory defines the initial domain around employees, skills, and assignments.
- No application source code, UI, tests, or feature-specific contracts exist yet.
- The approved architecture profile is a web monolith intended for internal staff workflows.
- Concrete technology-stack choices and persistence wiring have not yet been promoted into app memory.

## Capability Links

- `.specify/memory/app/capabilities/employee-management.md`
- `.specify/memory/app/capabilities/skill-management.md`
- `.specify/memory/app/capabilities/assignment-management.md`

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Manage Employee Records (Priority: P1)

HR staff create, update, search, and review employee records so the application becomes the trusted source of active workforce information.

**Why this priority**: Employee records are the foundation for every downstream workflow. Skills and assignments depend on employees existing first.

**Independent Test**: Can be fully tested by creating a new employee, editing profile details, searching for the employee in the directory, and archiving the employee while preserving the record.

**Acceptance Scenarios**:

1. **Given** an authorized staff member is viewing the employee directory, **When** they create a new employee with required profile information, **Then** the employee appears in the directory and is available for later HRIS workflows.
2. **Given** an existing employee record, **When** staff update the employee's status or details, **Then** the latest information is visible across employee views without creating a duplicate record.
3. **Given** an employee is no longer active, **When** staff archive the employee, **Then** the record remains viewable for reference but is excluded from new assignment selection by default.

---

### User Story 2 - Manage Skill Profiles (Priority: P2)

Operations staff maintain a reusable skill catalog and connect skills to employees so the organization can see who is qualified for specific work.

**Why this priority**: Skill visibility is the next core layer after employee records and enables informed assignment decisions.

**Independent Test**: Can be fully tested by creating a skill, assigning it to an employee with a proficiency level or status, and confirming the employee profile shows the updated skill set.

**Acceptance Scenarios**:

1. **Given** staff need a new skill tracked by the HRIS, **When** they add the skill to the catalog, **Then** it becomes selectable for employee skill profiles.
2. **Given** an employee has a verified skill, **When** staff attach that skill to the employee profile, **Then** the skill relationship is stored and visible in employee and skill views.
3. **Given** a skill should no longer be used for new work, **When** staff retire or archive it, **Then** historical links remain visible while new assignment workflows do not treat it as an active default choice.

---

### User Story 3 - Manage Assignments (Priority: P3)

Managers and operations staff create assignments, define required skills, and place employees onto those assignments so staffing decisions are tracked in one system.

**Why this priority**: Assignment management completes the core business loop by connecting employees and skills to operational work.

**Independent Test**: Can be fully tested by creating an assignment, recording required skills, assigning an eligible employee, and reviewing the assignment roster and status.

**Acceptance Scenarios**:

1. **Given** staff are creating a new assignment, **When** they define the assignment details and required skills, **Then** the assignment is saved with enough context for staffing decisions.
2. **Given** an assignment has open staffing needs, **When** staff select an employee with the required skills, **Then** the assignment records the employee placement and reflects the current staffing status.
3. **Given** an employee is inactive or missing required skills, **When** staff attempt to assign that employee to a qualifying assignment, **Then** the system blocks or warns on the invalid placement before confirmation.

### Edge Cases

- What happens when staff attempt to create a second active employee record with the same business identifier?
- How does the system handle archived skills or archived employees that are still referenced by historical assignments?
- What happens when an assignment is created before a qualified employee is available?
- How does the system handle empty-state directories when no employees, skills, or assignments have been entered yet?
- What happens when staff edit employee or skill details while those records are already linked to active assignments?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST restrict the HRIS web application to authenticated internal staff using a shared staff-access model for v1.
- **FR-002**: The system MUST allow staff to create, view, update, search, filter, and archive employee records.
- **FR-003**: The system MUST maintain a reusable catalog of skills that staff can create, update, search, and retire.
- **FR-004**: The system MUST allow staff to associate one or more skills with an employee profile and preserve those relationships over time.
- **FR-005**: The system MUST allow staff to create, view, update, search, and track assignments with status and staffing details.
- **FR-006**: The system MUST allow staff to define required skills for an assignment and review whether candidate employees meet those requirements.
- **FR-006a**: The system MUST support manual staffing decisions for assignments and is not required to automate candidate ranking or optimization in this spec.
- **FR-007**: The system MUST prevent or clearly warn against invalid staffing actions such as assigning archived employees or using retired skills as active requirements.
- **FR-008**: The system MUST provide linked navigation so staff can move between employee, skill, and assignment views without re-entering core context.
- **FR-009**: The system MUST preserve a historical record of archived employees, retired skills, and completed assignments for reference and audit-friendly review.
- **FR-010**: The system MUST support a complete core workflow in which staff can create an employee, add skills, create an assignment, and place the employee onto that assignment.

### Key Entities *(include if feature involves data)*

- **Employee**: A workforce record containing business identity, contact or profile details, lifecycle status, and relationships to skills and assignments.
- **Skill**: A catalog entry representing a capability or qualification that can be linked to one or more employees and referenced by assignments.
- **Employee Skill**: A relationship record showing which skills an employee has, including proficiency, verification, or active status details when applicable.
- **Assignment**: A work item or responsibility that can reference staffing status, timeline details, required skills, and linked employees.
- **Assignment Requirement**: A relationship between an assignment and the skills needed to staff it successfully.

## Contracts / Integration Surfaces

- Spec-owned UI contracts are expected for employee directory views, employee detail/create-edit views, skill catalog views, and assignment management views.
- Spec-owned API contracts are expected for CRUD and query surfaces covering employees, skills, employee-skill relationships, assignments, and assignment staffing.
- No external integration contracts are included in this scope.

## App Memory Impact

- Modify `.specify/memory/app/business-requirements.md` to promote the HRIS baseline into a concrete web-app scope.
- Modify `.specify/memory/app/glossary.md` if the spec introduces durable terms for staffing, statuses, or qualification language.
- Propose `.specify/memory/app/technology-stack.md` entries for the web-app delivery model, persistence layer, and authentication/session approach before implementation planning proceeds.
- Create `.specify/memory/app/data-model.md` to define the employee, skill, assignment, and relationship model.
- Create capability files for employee management, skill management, and assignment management.
- No constitution change is proposed in this spec.

## Questions

Approved spec-local scope decisions are recorded in `specs/001-full-web-app/questions.md`.

- Q1 limits v1 to staff-admin workflows rather than employee self-service.
- Q2 limits v1 staffing to manual assignment management rather than automatic matching or optimization.
- Q3 uses a simple shared internal-staff access model for v1 and defers a detailed role matrix.
- App-wide implementation defaults were approved in `.specify/memory/app/questions.md` for a React-based internal UI, PostgreSQL persistence, and app-managed session authentication.

Planning and implementation can proceed from the approved defaults above.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Internal staff can complete the end-to-end workflow of creating an employee, recording skills, creating an assignment, and placing the employee on that assignment in under 10 minutes during acceptance testing.
- **SC-002**: At least 90% of pilot users can locate a specific employee, skill, or assignment record on their first attempt without outside assistance.
- **SC-003**: At least 85% of assignment creation attempts during user acceptance testing are completed without follow-up correction for missing qualification or staffing data.
- **SC-004**: Historical employee, skill, and assignment records remain accessible for 100% of archived or completed items reviewed during validation.

## Assumptions

- The first release is optimized for desktop browser use by internal staff rather than mobile or public access.
- Employee self-service, payroll, benefits, reporting, and external integrations remain out of scope for this spec.
- Assignment placement is initiated manually by staff rather than through automated recommendation or optimization logic.
- A simple authenticated internal-staff access model is acceptable for v1, with detailed role segmentation deferred to a later scoped change.
