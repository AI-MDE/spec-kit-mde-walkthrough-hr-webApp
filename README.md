# spec-kit-mde-walkthrough-hr-webApp

A worked sample showing what the [`mde`](https://github.com/AI-MDE/spec-kit-preset-mde) Spec Kit preset produces end-to-end, from `specify init` to a built, tested, validated HRIS web application with its own documentation site and test-coverage reporting.

This repo is **not** a starting template. It is a frozen demonstration of the result you get when one user drives four scoped changes through the preset, with every prompt, decision, artifact, and validation step preserved.

## What this demonstrates

A single greenfield setup plus three scoped changes produces:

- a React 18 + Express 4 monolith on PostgreSQL, bundled with esbuild
- integration tests with Vitest + Supertest, with `@vitest/coverage-v8` reporting per [DR-018](https://github.com/AI-MDE/spec-kit-preset-mde/blob/main/defaults/design-rules.md)
- a MkDocs (Material) documentation site organized by the five-perspective taxonomy required by [DR-016](https://github.com/AI-MDE/spec-kit-preset-mde/blob/main/defaults/design-rules.md): Business / Requirements / Design / Usage / Operate
- screenshots captured automatically against the seeded database
- the built docs served by the running app at `/docs`, with a menu link in the dashboard
- durable project memory under `.specify/memory/`
- full spec lifecycle artifacts (`spec.md`, `plan.md`, `tasks.md`, `review.md`, `validation-report.md`, `session-log.md`, `checklists/`) under `specs/`

## Read this first

**[walkthrough.md](walkthrough.md)** — step-by-step narrative of the recorded run. Every step references the matching spec artifact and the matching row in [logs/2026-05-08.md](logs/2026-05-08.md). Long output blocks and artifact lists are collapsible.

## Related repos

| Repo | Purpose |
|---|---|
| [`AI-MDE/spec-kit-preset-mde`](https://github.com/AI-MDE/spec-kit-preset-mde) | The mde preset — commands, templates, defaults, design rules |
| [`AI-MDE/spec-kit-mde`](https://github.com/AI-MDE/spec-kit-mde) | The mde Spec Kit extension — sync hooks and command wrappers |
| [`AI-MDE/spec-kit-mde-walkthrough-hr-webApp`](https://github.com/AI-MDE/spec-kit-mde-walkthrough-hr-webApp) | This repo |

For canonical Spec Kit installation, see the upstream guide: **[github.github.com/spec-kit/installation.html](https://github.github.com/spec-kit/installation.html)**.

## Reproducing the walkthrough

The walkthrough was produced with preset and extension `v0.6.0`. To rerun the bootstrap on a fresh directory:

```text
specify init .
specify preset add mde --from https://github.com/AI-MDE/spec-kit-preset-mde/archive/refs/tags/v0.6.0.zip
specify extension add mde --from https://github.com/AI-MDE/spec-kit-mde/archive/refs/tags/v0.6.0.zip
```

From there, follow the steps in [walkthrough.md](walkthrough.md). The four spec folders under [specs/](specs/) are the historical record of what each `next` invocation produced.

## Running the generated app

If you want to bring up the HRIS web app this walkthrough produced:

```text
npm install
npm run build
npm run db:create
npm run db:migrate
npm run db:seed
npm test                            # runs integration tests with coverage
PORT=3001 node dist/server/index.js
```

The app listens on `http://127.0.0.1:3001/`. The bundled docs site is served at `http://127.0.0.1:3001/docs/` once `npm run docs:setup && npm run docs:build` has been run.

For operational details, see the [Operate docs](docs/operate/): [deployment](docs/operate/deployment.md), [database](docs/operate/database.md), [runbook](docs/operate/runbook.md), [screenshot capture](docs/operate/screenshot-capture.md), [test coverage](docs/operate/test-coverage.md).
