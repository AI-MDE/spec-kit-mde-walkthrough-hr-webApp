# Design Rules

## Approved Rules

### DR-001 Validation at Domain Layer

Business invariants are enforced in the domain or service boundary, not only in transport or UI validation.

### DR-002 Data-Access Control via Repositories

Persistence access is routed through approved repositories or data-access services.

### DR-003 Transaction Boundaries

Each business command commits one aggregate-consistent unit of work.

### DR-004 Optimistic Locking

Mutable business records use version-aware concurrency control rather than silent overwrites.

### DR-005 Audit Trail

Create, transition, approval, reassignment, and override actions are durably logged with actor and timestamp context.

### DR-006 Structured Logging

Application logs are structured and correlation-friendly, without exposing sensitive data.

### DR-007 Referential Integrity

Foreign-key integrity is enforced inside the service-owned persistence boundary.

### DR-008 Surrogate IDs + Business Keys

Internal records use technical IDs while user-facing flows prefer explicit business keys when they exist.

### DR-009 Date Display

User-facing screens show short dates by default and only show time when it is business-significant.

### DR-010 System and Audit Field Visibility

System-generated identifiers, version fields, and audit timestamps stay hidden by default unless explicitly revealed.

### DR-011 Foreign Reference Display

Users see related business labels or business keys rather than raw foreign-key values.

### DR-012 Related Entity Selection - Dropdown

Small related-entity sets use direct dropdown selection.

### DR-013 Related Entity Selection - Popup Lookup

Medium related-entity sets use a richer lookup view with multiple descriptive fields.

### DR-014 Related Entity Selection - Search Required

Large related-entity sets require search criteria before querying.

### DR-015 Full E2E Test and Coverage

Feature implementations should include end-to-end validation with real database connections when code and data work begin.

### DR-016 Feature User and System Documentation

Each user-visible feature should maintain both end-user and system-facing documentation when capability work begins.
