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
  foreach ($name in 'users','system','memory','specs','logs') {
    $j = Join-Path $docs $name
    if (Test-Path $j) { cmd /c rmdir "`"$j`"" | Out-Null }
  }
  Remove-Item -Recurse -Force $docs
}

New-Item -ItemType Directory -Path $docs | Out-Null

$links = @(
  @{ Name = 'users';  Source = 'docs\users' },
  @{ Name = 'system'; Source = 'docs\system' },
  @{ Name = 'memory'; Source = '.specify\memory' },
  @{ Name = 'specs';  Source = 'specs' },
  @{ Name = 'logs';   Source = 'logs' }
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

Internal HRIS for managing employees, their skills, and their assignments. This site is the user-facing and system-facing reference for the application; the durable specifications and project memory are mirrored in the left sidebar straight from the project tree, no copying.

## Capabilities

The first release of the application covers three capabilities. Pick the perspective that matches what you are doing.

### User Guide

Walk-throughs aimed at internal staff who use the application day to day. Each page includes screenshots captured against the seed-populated database.

- [Employee management](users/employee-management.md)
- [Skill management](users/skill-management.md)
- [Assignment management](users/assignment-management.md)

### System Reference

Architecture, data model, and workflow detail aimed at engineers extending the system. Each page includes the logical and physical data models, an architecture diagram, interaction diagrams, and state diagrams where relevant.

- [Employee management](system/employee-management.md)
- [Skill management](system/skill-management.md)
- [Assignment management](system/assignment-management.md)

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
- User Guide
    - [Employee management](users/employee-management.md)
    - [Skill management](users/skill-management.md)
    - [Assignment management](users/assignment-management.md)
- System Reference
    - [Employee management](system/employee-management.md)
    - [Skill management](system/skill-management.md)
    - [Assignment management](system/assignment-management.md)
- Project
    - [Constitution](memory/constitution.md)
    - [App memory](memory/app/)
    - [Specs](specs/)
    - [Logs](logs/)
'@

Set-Content -Path (Join-Path $docs 'SUMMARY.md') -Value $summaryContent -Encoding utf8
Write-Host "  mkdocs\docs\SUMMARY.md (generated)"

Write-Host "`nViewer ready. Run: pwsh -File mkdocs/scripts/serve.ps1" -ForegroundColor Green
