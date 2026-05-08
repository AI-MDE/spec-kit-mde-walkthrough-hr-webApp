# Deployment

## Runtime profile

The HRIS web app is a single Node.js process (Express + bundled React client) with PostgreSQL as the system of record. There is one bundle, one server, and one database — the deployment topology is intentionally minimal for v1.

## Required environment variables

| Variable | Default | Notes |
|---|---|---|
| `PORT` | `3000` | App listen port |
| `DATABASE_URL` | `postgresql://postgres:postgres@127.0.0.1:55432/hris_full_web_app` | Primary database; override per environment |
| `SESSION_SECRET` | `change-me` | Cookie-signing secret; **must** be overridden in production |
| `SEED_ADMIN_EMAIL` | `admin@hris.local` | Used by `db:seed` only |
| `SEED_ADMIN_PASSWORD` | `changeme123` | Used by `db:seed` only; rotate before first sign-in |

A copy is checked into `.env.example` at the repo root.

## First deployment

```text
npm install
npm run build
npm run docs:setup
npm run docs:build
DATABASE_URL=...  npm run db:create
DATABASE_URL=...  npm run db:migrate
DATABASE_URL=...  npm run db:seed       # only on a fresh environment
SESSION_SECRET=... DATABASE_URL=... PORT=3001 node dist/server/index.js
```

The bundled server is `dist/server/index.js`. The React client is bundled into `dist/client/` and served by the same Express runtime, so there is no separate static-host step.

The MkDocs site is served by the same Express runtime at `/docs` (i.e. `http://<host>:<port>/docs/`). Running `docs:setup` and `docs:build` before starting the server is required to make the in-app `Docs` link resolve; if `mkdocs/site/` is missing, `/docs` returns 404 but the rest of the app still works.

## Subsequent deployments

```text
npm ci
npm run build
npm run docs:setup
npm run docs:build
DATABASE_URL=... npm run db:migrate     # idempotent; safe to re-run
SESSION_SECRET=... DATABASE_URL=... PORT=3001 node dist/server/index.js
```

Skip `db:seed` on existing environments — it inserts seeded test data and is intended for fresh databases only.

The docs site is rebuilt every deployment so it stays in sync with whatever the code release ships.

## Validation after deployment

- `curl -sf http://<host>:<port>/` should return HTTP `200`.
- `POST /api/session/login` with valid staff credentials should return `200` and set the session cookie.
- The dashboard endpoint `/api/dashboard` should return employee, skill, and assignment data.

The integration test suite (`npm test`) runs the same shape end-to-end against a separate test database.

## Rollback

The migrations file `migrations/001_initial.sql` is the single source of schema. Rollback for v1 means restoring the prior database snapshot and redeploying the prior bundle; there are no migration-down scripts.
