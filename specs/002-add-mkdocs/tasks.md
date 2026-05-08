# Tasks — Add MkDocs Documentation

## Spec Alignment

- [x] Review `specs/002-add-mkdocs/spec.md`
- [x] Review `specs/002-add-mkdocs/plan.md`

## Impact Tasks

- [x] Author `mkdocs/mkdocs.yml` with Material theme, Mermaid passthrough, and `mkdocs-literate-nav`
- [x] Author `mkdocs/scripts/install.ps1`, `setup.ps1`, `serve.ps1`
- [x] Add `requirements.txt` with `mkdocs`, `mkdocs-material`, `mkdocs-literate-nav`, `pymdown-extensions`
- [x] Update `package.json` with `docs:setup`, `docs:serve`, `docs:build`, `docs:screenshots` scripts and add `playwright` devDep
- [x] Update `.gitignore` to exclude `mkdocs/docs/` and `mkdocs/site/`
- [x] Author `tools/capture-docs-screenshots.mjs` (Playwright chromium capture)
- [x] Restructure `docs/` into the five-folder taxonomy: `business/`, `requirements/`, `design/`, `usage/`, `operate/` (DR-016)
- [x] Move `docs/users/*` to `docs/usage/*` (preserve git history via `git mv`)
- [x] Move `docs/system/*` to `docs/design/*` (preserve git history via `git mv`)
- [x] Capture `docs/usage/screenshots/{login,dashboard-employees,dashboard-skills,dashboard-assignments}.png`
- [x] Author `docs/business/{employee,skill,assignment}-management.md` (Why)
- [x] Author `docs/requirements/{employee,skill,assignment}-management.md` (What — FR/NFR + acceptance scenarios)
- [x] Rewrite `docs/design/{employee,skill,assignment}-management.md` with LDM, PDM, Architecture, Interaction, State diagrams (DR-017)
- [x] Update `docs/usage/{employee,skill,assignment}-management.md` to embed screenshots and seed-data tables (DR-017)
- [x] Author `docs/operate/{deployment,database,runbook,screenshot-capture}.md` (Run, cross-cutting)
- [x] Update `mkdocs/scripts/setup.ps1` to junction the five new folders and to generate a SUMMARY.md with the five sections
- [x] Update `tools/capture-docs-screenshots.mjs` output path to `docs/usage/screenshots/`
- [x] Update `.specify/memory/app/technology-stack.md` with the taxonomy and quality requirements
- [x] Mount `mkdocs/site/` at `/docs` in `src/server/app.ts`
- [x] Add `Docs` link to the dashboard header in `src/client/App.tsx`
- [x] Add `application documentation` link to the login screen in `src/client/App.tsx`
- [x] Re-capture `docs/usage/screenshots/*.png` so the dashboard shot includes the new `Docs` button and the login shot includes the documentation link
- [x] Update `docs/operate/deployment.md` with the `docs:setup`/`docs:build` deployment steps and the `/docs` route

## Validation Tasks

- [x] Run `npm run docs:setup` — verify junctions created and `mkdocs/docs/index.md` + `SUMMARY.md` generated
- [x] Run `mkdocs build --strict` — verify clean build
- [x] Run `npm run docs:screenshots` against the running app — verify all four screenshots captured
- [x] Visual spot-check of the rendered site for diagram and screenshot embedding
- [x] Create `specs/002-add-mkdocs/review.md`
- [x] Create `specs/002-add-mkdocs/validation-report.md`

## AI Implementation Context

### Read

- `specs/002-add-mkdocs/spec.md`
- `specs/002-add-mkdocs/plan.md`
- `c:\sk\sample-apps\hr\mkdocs\mkdocs.yml`
- `c:\sk\sample-apps\hr\mkdocs\scripts\setup.ps1`
- `migrations/001_initial.sql`
- `src/client/App.tsx`
- `db/scripts/lib.mjs`

### May Modify

- `mkdocs/`
- `tools/`
- `docs/`
- `package.json`
- `requirements.txt`
- `.gitignore`
- `.specify/memory/app/technology-stack.md`
- `logs/2026-05-08.md`

### Do Not Touch

- `specs/000-initial-project-setup/`
- `specs/001-full-web-app/`
- `src/`, `tests/`, `db/`, `migrations/`, `config/` (no application changes for this spec)
