# Plan — Add MkDocs Documentation

## Planning Goal

Stand up MkDocs (Material) over the existing capability docs, with the same `mkdocs/` folder convention as the `hr` sample, and bring system and user docs up to the diagram and screenshot bar set in the spec.

## Inputs Reviewed

- `specs/002-add-mkdocs/spec.md`
- `.specify/memory/app/technology-stack.md`
- `.specify/memory/app/architecture.md`
- `c:\sk\sample-apps\hr\mkdocs\` (folder convention reference)
- `migrations/001_initial.sql` (for the Physical Data Model)
- `src/client/App.tsx` (to know which screens to capture)
- `db/scripts/lib.mjs` `seedDatabase` (to know the seed shape)

## Workstreams

### MkDocs scaffolding

- Create `mkdocs/mkdocs.yml` (Material theme, `pymdownx.superfences` with Mermaid passthrough, `mkdocs-literate-nav`).
- Create `mkdocs/scripts/{install.ps1, setup.ps1, serve.ps1}` adapting the `hr` patterns to the HRIS doc set.
- `setup.ps1` writes `mkdocs/docs/index.md` and `mkdocs/docs/SUMMARY.md` and creates junctions to `docs/users`, `docs/system`, `.specify/memory`, `specs`, `logs`.

### Operational glue

- `requirements.txt` lists `mkdocs`, `mkdocs-material`, `mkdocs-literate-nav`, `pymdown-extensions`.
- `package.json` gains `docs:setup`, `docs:serve`, `docs:build`, `docs:screenshots` scripts.
- `playwright` is added as a devDependency for the screenshot capture.
- `.gitignore` excludes `mkdocs/docs/` and `mkdocs/site/`.

### Diagrams in system docs

- Rewrite `docs/system/{employee,skill,assignment}-management.md` to include the five required diagram types using Mermaid (`erDiagram`, `flowchart`, `sequenceDiagram`, `stateDiagram-v2`).
- Make the Physical Data Model match `migrations/001_initial.sql` exactly so the docs are not aspirational.

### Screenshots in user docs

- Author `tools/capture-docs-screenshots.mjs` to drive Playwright's chromium against `http://127.0.0.1:3001/` with the seeded admin credentials.
- Capture login, dashboard-employees, dashboard-skills, dashboard-assignments at 1440x900.
- Embed each screenshot in the matching user doc next to a table of the seeded entities visible in the shot.

### Memory and validation

- Update `.specify/memory/app/technology-stack.md` with the new Documentation section.
- Run `mkdocs build --strict`, `npm run docs:setup`, `npm run docs:screenshots` end-to-end and capture the evidence in `validation-report.md`.

## Artifact Strategy

- `mkdocs/mkdocs.yml`
- `mkdocs/scripts/install.ps1`
- `mkdocs/scripts/setup.ps1`
- `mkdocs/scripts/serve.ps1`
- `tools/capture-docs-screenshots.mjs`
- `requirements.txt`
- `package.json` (modify)
- `.gitignore` (modify)
- `.specify/memory/app/technology-stack.md` (modify)
- `docs/users/{employee,skill,assignment}-management.md` (modify)
- `docs/users/screenshots/*.png` (create)
- `docs/system/{employee,skill,assignment}-management.md` (modify)
- `specs/002-add-mkdocs/{spec,plan,tasks,review,validation-report,session-log}.md`
- `specs/002-add-mkdocs/checklists/requirements.md`
