# Architecture

## Profile

- Selected profile: `web-monolith`
- Approved by: `000-initial-project-setup`
- Recorded on: `2026-05-08`

## Architecture Rules

### AR-001 Modular Monolith

The application is one deployable system organized into modules with explicit internal boundaries.

### AR-002 Layered Application

The default structure is UI/API -> application/services -> domain -> infrastructure, with dependencies flowing downward only.

### AR-003 MVC + REST API

The application supports internal staff workflows through a web UI and REST-style APIs from the same deployment unit.

### AR-004 Repository Pattern

Persistence access should be isolated behind repositories or data-access services when domain complexity justifies the abstraction.

### AR-005 Command-Query Separation

State-changing commands and read-only queries should remain conceptually distinct, without forcing full CQRS unless the domain later needs it.
