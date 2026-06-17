$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$checks = [ordered]@{
  "package.json" = Test-Path ".\package.json"
  "launcher index" = Test-Path ".\app\index.tsx"
  "patient route" = Test-Path -LiteralPath ".\app\patient\[screen].tsx"
  "doctor route" = Test-Path -LiteralPath ".\app\doctor\[screen].tsx"
  "receptionist route" = Test-Path -LiteralPath ".\app\receptionist\[screen].tsx"
  "admin route" = Test-Path -LiteralPath ".\app\admin\[screen].tsx"
  "screen renderer" = Test-Path ".\src\components\ScreenRenderer.tsx"
  "screen manifest" = Test-Path ".\src\config\screen-manifest.json"
}

$checks.GetEnumerator() | Format-Table Name, Value -AutoSize
if ($checks.Values -contains $false) { exit 1 }
Write-Host "Complete project structure verified." -ForegroundColor Green
