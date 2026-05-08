# Database Operations

## Topology

The HRIS app uses one PostgreSQL database. In local development it runs in a Docker container named `hris-full-web-app-pg` on port `55432`; in production it is whatever `DATABASE_URL` points at. There is also a separate `..._test` database used by the integration test suite — `db/scripts/run-tests.mjs` recreates and migrates it before each test run.

## Lifecycle scripts

| Command | Purpose | Idempotent |
|---|---|---|
| `npm run db:create` | Create the target database if it does not exist. | yes |
| `npm run db:migrate` | Apply pending migrations from `migrations/`. | yes |
| `npm run db:seed` | Insert the seeded admin staff user, employees, skills, and assignments. | yes (on conflict do nothing / update) |
| `npm test` | Recreate the `..._test` database, migrate, run the integration suite. | yes |

All four scripts read `DATABASE_URL` from the environment (or from `.env` via `node --env-file=.env`).

## Schema and migrations

- Source of truth: `migrations/001_initial.sql`.
- Migrations are SQL-only and apply through `db/scripts/migrate.mjs`. There are no migration-down scripts for v1.
- Adding a new migration: drop a numbered file into `migrations/` and run `npm run db:migrate`. The script tracks applied migrations in `schema_migrations`.
- `db/scripts/lib.mjs` is the shared library for all four scripts; changes to connection handling, hashing, or `withClient` semantics belong there.

## Seed data inventory

| Table | Rows |
|---|---|
| `staff_users` | `admin@hris.local` (HRIS Administrator) |
| `employees` | `E-100 Alex Carter` (active), `E-101 Jordan Lee` (active), `E-102 Morgan Silva` (inactive) |
| `skills` | `SK-001 Employee Relations`, `SK-002 Staff Scheduling`, `SK-003 Compliance Review` (all active) |
| `assignments` | `AS-100 New Hire Orientation`, `AS-101 Quarterly Compliance Audit` (both open) |
| `employee_skills` | `E-100/SK-001 advanced`, `E-100/SK-003 intermediate`, `E-101/SK-002 advanced` |
| `assignment_requirements` | `AS-100/SK-001 intermediate`, `AS-101/SK-003 intermediate` |
| `assignment_staffing` | `AS-100/E-100 assigned` |

Screenshots embedded in [usage docs](../usage/) are captured against this exact data set; changing the seed without updating the screenshots will drift the docs from reality.

## Reset and rebuild

`db/scripts/lib.mjs` exposes a `resetDatabase` helper that drops every table; the test runner uses it. For development resets, drop and recreate the database container, then rerun `db:create / db:migrate / db:seed`.

## Backups

Out of scope for v1. Production deployments inherit the host platform's PostgreSQL backup story.
