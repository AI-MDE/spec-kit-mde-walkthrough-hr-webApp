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
- [x] Capture `docs/users/screenshots/{login,dashboard-employees,dashboard-skills,dashboard-assignments}.png`
- [x] Update `docs/users/employee-management.md` to embed screenshots and a seed-data table
- [x] Update `docs/users/skill-management.md` to embed screenshots and a seed-data table
- [x] Update `docs/users/assignment-management.md` to embed screenshots and a seed-data table
- [x] Rewrite `docs/system/employee-management.md` with LDM, PDM, Architecture, Interaction, State diagrams
- [x] Rewrite `docs/system/skill-management.md` with LDM, PDM, Architecture, Interaction, State diagrams
- [x] Rewrite `docs/system/assignment-management.md` with LDM, PDM, Architecture, Interaction, State diagrams
- [x] Update `.specify/memory/app/technology-stack.md` with the Documentation section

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
