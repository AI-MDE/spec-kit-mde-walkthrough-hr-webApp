# mkdocs/scripts/setup.ps1
# Recreates mkdocs/docs/ (gitignored) on a fresh clone:
#   - junctions to live project content (users, system, memory, specs, logs)
#   - generated index.md
#
# Usage:
#   pwsh -File mkdocs/scripts/setup.ps1
#   pwsh -File mkdocs/scripts/setup.ps1 -Force   # rebuild even if mkdocs/docs/ exists
#
# Windows-only. Junctions need no admin rights.

[CmdletBinding()]
param(
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$root      = Resolve-Path (Join-Path $scriptDir '..\..')
$docs      = Join-Path $root 'mkdocs\docs'
Set-Location $root

if (Test-Path $docs) {
  if (-not $Force) {
    Write-Host "mkdocs/docs/ already exists. Pass -Force to rebuild." -ForegroundColor Yellow
    exit 0
  }
  Write-Host "Removing existing mkdocs/docs/ ..." -ForegroundColor Yellow
  foreach ($name in 'business','requirements','design','usage','operate','memory','specs','logs') {
    $j = Join-Path $docs $name
    if (Test-Path $j) { cmd /c rmdir "`"$j`"" | Out-Null }
  }
  Remove-Item -Recurse -Force $docs
}

New-Item -ItemType Directory -Path $docs | Out-Null

$links = @(
  @{ Name = 'business';     Source = 'docs\business' },
  @{ Name = 'requirements'; Source = 'docs\requirements' },
  @{ Name = 'design';       Source = 'docs\design' },
  @{ Name = 'usage';        Source = 'docs\usage' },
  @{ Name = 'operate';      Source = 'docs\operate' },
  @{ Name = 'memory';       Source = '.specify\memory' },
  @{ Name = 'specs';        Source = 'specs' },
  @{ Name = 'logs';         Source = 'logs' }
)

foreach ($l in $links) {
  $linkPath  = Join-Path $docs $l.Name
  $targetAbs = Join-Path $root $l.Source
  if (-not (Test-Path $targetAbs)) {
    Write-Host "Skipping $($l.Name): $($l.Source) does not exist." -ForegroundColor Yellow
    continue
  }
  cmd /c mklink /J "`"$linkPath`"" "`"$targetAbs`"" | Out-Null
  Write-Host "  mkdocs\docs\$($l.Name) -> $($l.Source)"
}

$indexContent = @'
# HRIS Full Web App

Internal HRIS for managing employees, their skills, and their assignments. This site documents the application across five perspectives - Business (Why), Requirements (What), Design (How), Usage (Use), and Operate (Run) - alongside live views of the durable project artifacts.

## Documentation perspectives (DR-016)

Pick the perspective that matches the question you are trying to answer.

### Business - *Why*

The business case, stakeholders, and value behind each capability.

- [Employee management](business/employee-management.md)
- [Skill management](business/skill-management.md)
- [Assignment management](business/assignment-management.md)

### Requirements - *What*

Functional and non-functional requirements per capability.

- [Employee management](requirements/employee-management.md)
- [Skill management](requirements/skill-management.md)
- [Assignment management](requirements/assignment-management.md)

### Design - *How*

Logical Data Model, Physical Data Model, Architecture, Interaction, and State diagrams.

- [Employee management](design/employee-management.md)
- [Skill management](design/skill-management.md)
- [Assignment management](design/assignment-management.md)

### Usage - *Use*

End-user walk-throughs with screenshots captured against the seed-populated database.

- [Employee management](usage/employee-management.md)
- [Skill management](usage/skill-management.md)
- [Assignment management](usage/assignment-management.md)

### Operate - *Run*

Cross-cutting deployment, database lifecycle, and runbook documentation.

- [Deployment](operate/deployment.md)
- [Database](operate/database.md)
- [Runbook](operate/runbook.md)
- [Screenshot capture](operate/screenshot-capture.md)
- [Test coverage](operate/test-coverage.md)

### Project

Live views of the durable project artifacts.

- [Constitution](memory/constitution.md)
- [App memory](memory/app/)
- [Specs](specs/)
- [Logs](logs/)

## How this documentation is built

The site is generated with [MkDocs](https://www.mkdocs.org/) using the [Material](https://squidfunk.github.io/mkdocs-material/) theme. Mermaid diagrams render natively through `pymdownx.superfences`.

Common commands:

```powershell
pwsh -File mkdocs/scripts/install.ps1   # one-shot: pip install + setup + serve
pwsh -File mkdocs/scripts/setup.ps1     # just (re)create mkdocs/docs/
pwsh -File mkdocs/scripts/serve.ps1     # just serve (http://127.0.0.1:8765)
```

Or via npm:

```text
npm run docs:setup        # recreate mkdocs/docs/ junctions
npm run docs:build        # static site at mkdocs/site/
npm run docs:serve        # local preview at http://127.0.0.1:8765
npm run docs:screenshots  # capture user-guide screenshots from the running app
```
'@

Set-Content -Path (Join-Path $docs 'index.md') -Value $indexContent -Encoding utf8
Write-Host "  mkdocs\docs\index.md (generated)"

$summaryContent = @'
# Navigation

- [Home](index.md)
- Business - Why
    - [Employee management](business/employee-management.md)
    - [Skill management](business/skill-management.md)
    - [Assignment management](business/assignment-management.md)
- Requirements - What
    - [Employee management](requirements/employee-management.md)
    - [Skill management](requirements/skill-management.md)
    - [Assignment management](requirements/assignment-management.md)
- Design - How
    - [Employee management](design/employee-management.md)
    - [Skill management](design/skill-management.md)
    - [Assignment management](design/assignment-management.md)
- Usage - Use
    - [Employee management](usage/employee-management.md)
    - [Skill management](usage/skill-management.md)
    - [Assignment management](usage/assignment-management.md)
- Operate - Run
    - [Deployment](operate/deployment.md)
    - [Database](operate/database.md)
    - [Runbook](operate/runbook.md)
    - [Screenshot capture](operate/screenshot-capture.md)
    - [Test coverage](operate/test-coverage.md)
- Project
    - [Constitution](memory/constitution.md)
    - [App memory](memory/app/)
    - [Specs](specs/)
    - [Logs](logs/)
'@

Set-Content -Path (Join-Path $docs 'SUMMARY.md') -Value $summaryContent -Encoding utf8
Write-Host "  mkdocs\docs\SUMMARY.md (generated)"

Write-Host "`nViewer ready. Run: pwsh -File mkdocs/scripts/serve.ps1" -ForegroundColor Green
