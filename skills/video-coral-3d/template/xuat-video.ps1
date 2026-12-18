# Xuất một composition ra out\<Id>.mp4
# Ví dụ:  .\xuat-video.ps1 -Composition Coral3DExample
param(
  [string]$Composition = "Coral3DExample",
  [int]$Crf = 18
)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force out | Out-Null
$outFile = "out\$Composition.mp4"
if (Test-Path "scripts\scan-poses.mjs") { node scripts/scan-poses.mjs }
# Không ép --concurrency: Remotion tự chọn theo số nhân CPU của máy.
npx remotion render $Composition $outFile --crf=$Crf
Write-Host "Đã xuất: $outFile"
