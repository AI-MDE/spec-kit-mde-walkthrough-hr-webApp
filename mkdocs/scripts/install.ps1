# mkdocs/scripts/install.ps1
# One-shot: install Python deps -> create mkdocs/docs/ junctions -> serve.
#
# Usage:
#   pwsh -File mkdocs/scripts/install.ps1
#   pwsh -File mkdocs/scripts/install.ps1 -NoServe   # install + setup, then exit
#   pwsh -File mkdocs/scripts/install.ps1 -Force     # rebuild mkdocs/docs/ even if present

[CmdletBinding()]
param(
  [switch]$NoServe,
  [switch]$Force,
  [int]$Port = 8765,
  [string]$Address = '127.0.0.1'
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$root      = Resolve-Path (Join-Path $scriptDir '..\..')
Set-Location $root

# 1. Locate python and install required packages.
$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) { $python = Get-Command py -ErrorAction SilentlyContinue }
if (-not $python) {
  Write-Host "Python not found on PATH. Install Python 3.10+ first." -ForegroundColor Red
  exit 1
}

$requirements = Join-Path $root 'requirements.txt'
if (Test-Path $requirements) {
  Write-Host "Installing Python deps from requirements.txt" -ForegroundColor Cyan
  & $python.Source -m pip install --upgrade --disable-pip-version-check -r $requirements
} else {
  Write-Host "requirements.txt not found at repo root. Installing the defaults." -ForegroundColor Yellow
  & $python.Source -m pip install --upgrade --disable-pip-version-check mkdocs mkdocs-material pymdown-extensions
}
if ($LASTEXITCODE -ne 0) {
  Write-Host "pip install failed (exit $LASTEXITCODE)." -ForegroundColor Red
  exit $LASTEXITCODE
}

# 2. Create mkdocs/docs/ (junctions + generated index.md).
$setupArgs = @()
if ($Force) { $setupArgs += '-Force' }
& (Join-Path $scriptDir 'setup.ps1') @setupArgs
if ($LASTEXITCODE -ne 0) {
  Write-Host "setup.ps1 failed (exit $LASTEXITCODE)." -ForegroundColor Red
  exit $LASTEXITCODE
}

if ($NoServe) {
  Write-Host "`nDone. To serve: pwsh -File mkdocs/scripts/serve.ps1" -ForegroundColor Green
  exit 0
}

# 3. Serve.
& (Join-Path $scriptDir 'serve.ps1') -Port $Port -Address $Address
