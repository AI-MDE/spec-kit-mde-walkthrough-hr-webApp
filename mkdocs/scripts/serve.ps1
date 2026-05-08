# mkdocs/scripts/serve.ps1
# Starts the mkdocs dev server for the HRIS full web app.
#
# Usage:
#   pwsh -File mkdocs/scripts/serve.ps1
#   pwsh -File mkdocs/scripts/serve.ps1 -Port 9000
#   pwsh -File mkdocs/scripts/serve.ps1 -Build       # one-shot static build
#
# Requires mkdocs/docs/ to exist. Run mkdocs/scripts/setup.ps1 first on a fresh clone.

[CmdletBinding()]
param(
  [int]$Port = 8765,
  [string]$Address = '127.0.0.1',
  [switch]$Build
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$mkdocsDir = Resolve-Path (Join-Path $scriptDir '..')
Set-Location $mkdocsDir

if (-not (Test-Path (Join-Path $mkdocsDir 'docs'))) {
  Write-Host "mkdocs/docs/ not found. Run: pwsh -File mkdocs/scripts/setup.ps1" -ForegroundColor Yellow
  exit 1
}

if ($Build) {
  & mkdocs build --strict
  exit $LASTEXITCODE
}

& mkdocs serve --dev-addr "${Address}:${Port}"
