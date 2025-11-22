<#
  create_zip.ps1
  Creates a ZIP of the `christmat` folder for delivery.
  Run from the repo root (PowerShell):
    .\christmat\create_zip.ps1
#>

$root = Join-Path -Path $PSScriptRoot -ChildPath 'christmat'
$zip = Join-Path -Path $PSScriptRoot -ChildPath 'christmat-package.zip'

if(Test-Path $zip){ Remove-Item $zip }

Compress-Archive -Path (Join-Path $root '*') -DestinationPath $zip -Force
Write-Host "Created package: $zip"
