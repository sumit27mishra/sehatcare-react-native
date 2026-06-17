$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Checking SehatCare project files..." -ForegroundColor Cyan
$required = @(
  ".\package.json",
  ".\app\index.tsx",
  ".\app\patient\[screen].tsx",
  ".\app\doctor\[screen].tsx",
  ".\app\receptionist\[screen].tsx",
  ".\app\admin\[screen].tsx",
  ".\src\components\ScreenRenderer.tsx",
  ".\src\config\screen-manifest.json"
)

foreach ($file in $required) {
  if (-not (Test-Path -LiteralPath $file)) {
    throw "Required file missing: $file"
  }
}

if (-not (Test-Path ".\node_modules")) {
  Write-Host "Installing dependencies..." -ForegroundColor Yellow
  npm install --legacy-peer-deps
}

Write-Host "Validating screen manifest..." -ForegroundColor Cyan
npm run validate:screens
npm run typecheck

Remove-Item -Recurse -Force ".\.expo" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force ".\node_modules\.cache" -ErrorAction SilentlyContinue

Write-Host "Starting SehatCare in the laptop browser..." -ForegroundColor Green
npx expo start --web -c
