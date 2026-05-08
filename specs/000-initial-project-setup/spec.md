# Spec - Initial Project Setup

**Spec Folder**: `specs/000-initial-project-setup`  
**Created**: `2026-05-08`  
**Status**: Draft  
**Input**: User description: "This is a sample HRIS Application, managing Employees, skills and Assignments"

## Change Impact

- constitution: `.specify/memory/constitution.md` (create)
- memory: `.specify/memory/app/` (create)

## Summary

Establish the project baseline for a greenfield HRIS application so later scoped changes can build on explicit governance, domain framing, and app memory instead of inventing those decisions during implementation.

## Purpose / Outcome

Create the initial setup spec for a sample HRIS application centered on employee management, skill tracking, and assignment management. This setup work defines the initial project boundary, records the proposed architecture profile and design defaults, and prepares the constitution and app memory targets that will be populated after question approval in `next`.

## Target Areas

- `.specify/memory/constitution.md`
- `.specify/memory/app/`
- `specs/000-initial-project-setup/`

## Out of Scope

- Implementing application code, UI, database schema, or tests
- Finalizing employee, skill, or assignment workflows beyond setup framing
- Selecting non-default compliance, architecture, or policy decisions without user approval
- Promoting project memory changes before the setup questions are approved

## Current Context

- The repository currently contains Spec Kit and mde preset scaffolding only.
- No application source code, package manifests, or database schema are present.
- No existing scoped specs exist, so this request is treated as first-run greenfield setup.
- The initial business description indicates an HRIS domain with three core areas: employees, skills, and assignments.

## Application Profile

Profile: `web-monolith` (proposed default from Q1)  
Source: `.specify/presets/mde/defaults/profiles/web-monolith.md`

### Architecture Rules

- [x] AR-001 Modular Monolith
- [x] AR-002 Layered Application
- [x] AR-003 MVC + REST API
- [x] AR-004 Repository Pattern (where complexity warrants)
- [x] AR-005 Command-Query Separation

### Design Rules

- [x] DR-001 Validation at Domain Layer
- [x] DR-002 Data-Access Control via Repositories
- [x] DR-003 Transaction Boundaries
- [x] DR-004 Optimistic Locking
- [x] DR-005 Audit Trail
- [x] DR-006 Structured Logging
- [x] DR-007 Referential Integrity
- [x] DR-008 Surrogate IDs + Business Keys
- [x] DR-009 Date Display
- [x] DR-010 System and Audit Field Visibility
- [x] DR-011 Foreign Reference Display
- [x] DR-012 Related Entity Selection - Dropdown
- [x] DR-013 Related Entity Selection - Popup Lookup
- [x] DR-014 Related Entity Selection - Search Required
- [x] DR-015 Full E2E Test and Coverage
- [x] DR-016 Feature User and System Documentation

To remove a rule, uncheck it. To edit wording or scope, edit the line in place.
On `next`, checked rules promote to `.specify/memory/app/architecture.md` and `.specify/memory/app/design-rules.md`.

## Requirements

- FR-001: The setup spec MUST establish the project as a greenfield HRIS application with setup work scoped to governance and project memory only.
- FR-002: The setup spec MUST identify employees, skills, and assignments as the initial domain areas that later capability specs will elaborate.
- FR-003: The setup spec MUST constrain setup-era file changes to the constitution, app memory, and the setup spec artifacts.
- FR-004: The setup spec MUST capture unresolved setup decisions in `questions.md` using mde question lifecycle rules instead of resolving them implicitly in chat.
- FR-005: The setup spec MUST propose an initial architecture and design-rule profile suitable for an internal business application, subject to user approval before promotion.
- FR-006: The setup spec MUST prepare the project for later memory promotion into constitution, architecture, design rules, technology stack, business requirements, glossary, and capability files under `.specify/memory/app/`.

## Contracts / Integration Surfaces

None in this setup spec. Integration contracts, routes, events, and read models will be introduced by later scoped specs once the project baseline is accepted.

## App Memory Impact

- `.specify/memory/app/` will be created and populated after question approval in `next`.
- Expected first memory areas include business requirements, glossary, technology stack, architecture, design rules, and capability definitions for employee management, skill management, and assignment management.
- No app-memory promotion occurs during `setup`; this spec only authorizes and frames that work.

## Questions

Open setup questions are recorded in `specs/000-initial-project-setup/questions.md`.

- Q1 proposes the default architecture profile.
- Q2 through Q5 capture project identity and domain context.
- Q6 asks whether to accept the default architecture-rule and design-rule set.

If the defaults are acceptable, say `next`. If not, edit `questions.md` and/or the `Application Profile` checkboxes before advancing.

## Acceptance / Completion Criteria

- `specs/000-initial-project-setup/spec.md` exists and reflects first-run greenfield setup.
- `specs/000-initial-project-setup/questions.md` exists with Q1-Q6 in proposed state.
- The spec records the greenfield setup change impacts and target areas without authorizing implementation work.
- The Application Profile is pre-populated for review before promotion.
- The user can advance this scoped change with `next` after reviewing defaults.
