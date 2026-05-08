# Screenshot Capture

The screenshots embedded in [usage docs](../usage/) are captured automatically by `tools/capture-docs-screenshots.mjs` against the running, seeded application. This page documents how to refresh them when the UI or seed data changes.

## Prerequisites

- Application built: `npm run build`.
- PostgreSQL running and reachable via `DATABASE_URL`.
- Database created, migrated, and seeded:
  ```text
  npm run db:create
  npm run db:migrate
  npm run db:seed
  ```
- Application server running on port `3001`:
  ```text
  PORT=3001 node dist/server/index.js
  ```
- `playwright` installed in `node_modules/` (it is a `devDependency` of the project).

## Run the capture

```text
npm run docs:screenshots
```

This produces four PNGs at `docs/usage/screenshots/`:

| File | Page | Trigger |
|---|---|---|
| `login.png` | sign-in form | initial GET `/` |
| `dashboard-employees.png` | dashboard with the **Employees** tab active | post-login + click Employees |
| `dashboard-skills.png` | dashboard with the **Skills** tab active | click Skills |
| `dashboard-assignments.png` | dashboard with the **Assignments** tab active | click Assignments |

The viewport is fixed at `1440x900` so the screenshots remain comparable across captures. Each screenshot is `fullPage: true` so the right-rail forms are visible.

## Authentication

The script logs in with `SEED_ADMIN_EMAIL` (`admin@hris.local`) and `SEED_ADMIN_PASSWORD` (`changeme123`) from the environment, falling back to those defaults. In environments where the seeded credentials differ, set these variables before running.

## Configuration

| Environment variable | Default | Purpose |
|---|---|---|
| `SCREENSHOT_BASE_URL` | `http://127.0.0.1:3001` | Override when the app runs on a different host or port |
| `SEED_ADMIN_EMAIL` | `admin@hris.local` | Login email |
| `SEED_ADMIN_PASSWORD` | `changeme123` | Login password |

## When to re-capture

- Any UI change to the React client (`src/client/`).
- Any seed-data change in `db/scripts/lib.mjs::seedDatabase` that affects the data shown on the dashboard.
- Any new tab, section, or page added to the dashboard — extend `tools/capture-docs-screenshots.mjs` rather than adding a separate script.

## Failure modes

- `ECONNREFUSED` or hangs: the app server is not running on `SCREENSHOT_BASE_URL`. Start it before running the capture.
- `Authentication required`: seeded credentials do not match what the app is running with. Re-seed or override `SEED_ADMIN_*`.
- Playwright cannot launch chromium: `npx playwright install chromium` once per machine to download the browser binary.
