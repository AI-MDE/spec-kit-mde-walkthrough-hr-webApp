# Runbook

Common operational tasks and their resolution paths.

## Server returns 401 to every authenticated request

Likely cause: `SESSION_SECRET` changed or sessions expired.

1. Check that the running process has the same `SESSION_SECRET` as when the cookie was issued.
2. Re-sign-in through `POST /api/session/login`. If that returns `401`, check `staff_users.is_active` for the user.
3. Check `sessions.expires_at` for unexpired rows belonging to the user.

## Dashboard endpoint returns 500

Likely cause: database connectivity or schema drift.

1. Confirm `DATABASE_URL` is reachable from the application host.
2. Run `npm run db:migrate` to confirm migrations are current.
3. Inspect logs for the failing query; the repository layer in `src/server/repositories/hrisRepository.ts` joins through five tables and a missing column will fail there.

## Staffing rejects an active employee

Likely cause: employee status drifted or the staffing-row precondition tripped.

1. Confirm the employee row reports `status = active`.
2. Check `assignment_staffing` for an existing row with the same `(assignment_id, employee_id)` — duplicates are blocked by the unique index.
3. Confirm the assignment status is `open` or `filled`; completed and cancelled assignments are terminal.

## Database container is unreachable

Likely cause: Docker daemon down, container stopped, or port collision.

1. `docker ps --filter "name=hris-full-web-app-pg"` — confirm running.
2. If stopped: `docker start hris-full-web-app-pg`.
3. If port 55432 is in use by something else, change `DATABASE_URL` to a free port and recreate the container with that mapping.

## Re-seeding wipes user data unexpectedly

The seed script uses `ON CONFLICT DO NOTHING` (or update) for every insert — running it against an existing database is safe and idempotent. If you observe data loss, the cause is `db/scripts/lib.mjs::resetDatabase`, which is called by the test runner against the `..._test` database. Confirm `DATABASE_URL` points at the correct database before running scripts.

## Tests fail in CI but pass locally

Likely cause: leftover test database state or different Postgres version.

1. Confirm the CI Postgres image matches the local one.
2. The test runner recreates the test database; if migrations introduced schema not also applied to the running database, run `npm run db:migrate` against the `..._test` database explicitly.
3. Run `npm test` with `DEBUG=*` if available to surface migration order issues.

## Doc screenshots have drifted from the running app

See [Screenshot capture](screenshot-capture.md). Capture is automated and idempotent — re-running it against the current build and seed will reset the screenshots in `docs/usage/screenshots/`.
