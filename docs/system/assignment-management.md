# Assignment Management System Notes

## Overview

Assignment management coordinates staffing demand with the employees and skills already maintained elsewhere in the HRIS.

## Staffing Workflow

```mermaid
flowchart LR
  A[Create assignment] --> B[Add required skills]
  B --> C[Select active employee]
  C --> D{Employee has every required skill?}
  D -- No --> E[Reject staffing action]
  D -- Yes --> F[Persist assignment staffing]
  F --> G[Show staffed assignment on dashboard]
```

## Validation Rules

- Only active employees can be staffed on new assignments.
- Assignment requirements using retired or archived skills should be corrected before staffing proceeds.
- The first release intentionally uses manual staffing rather than recommendation logic.
