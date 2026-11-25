<#
  Menetapkan 1 Nomor WA Resmi Pendamping/Integrator Mazarin (dan opsional nomor WA Owner Klien)
  lintas seluruh berkas client_config_*.json di 02_RUANG_KERJA_KLIEN.

  Bawaan: mode DRY-RUN (hanya menampilkan pratinjau perubahan, tidak menulis berkas).
  Tambahkan -Apply untuk benar-benar menyimpan perubahan.

  Contoh pakai:
    # 1. Pratinjau (Dry-Run) pasang nomor WA Integrator Mazarin ke seluruh 8 klien:
    powershell -ExecutionPolicy Bypass -File .\tools\set-mazarin-wa.ps1 -MazarinWa "6281234567890"

    # 2. Terapkan langsung ke seluruh 8 klien (+ isi nomor WA Owner klien tertentu):
    powershell -ExecutionPolicy Bypass -File .\tools\set-mazarin-wa.ps1 -MazarinWa "6281234567890" -ClientCode "BFK" -OwnerWa "628117919119" -Apply
#>
param(
  [Parameter(Mandatory = $false)][string]$MazarinWa = "",
  [Parameter(Mandatory = $false)][string]$ClientCode = "",
  [Parameter(Mandatory = $false)][string]$OwnerWa = "",
  [switch]$Apply
)

$ErrorActionPreference = "Stop"
$projectRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..\..\..")
$clientConfigs = Get-ChildItem -Path (Join-Path $projectRoot "02_RUANG_KERJA_KLIEN\*\01_Sumber_Kebenaran\client_config_*.json")

function Clean-Wa([string]$raw) {
  $d = ($raw -replace '[^0-9]', '')
  if ($d.StartsWith("08")) { $d = "62" + $d.Substring(1) }
  return $d
}

$cleanMazarin = if ($MazarinWa) { Clean-Wa $MazarinWa } else { "" }
$cleanOwner   = if ($OwnerWa)   { Clean-Wa $OwnerWa }   else { "" }

if ($cleanMazarin -and $cleanMazarin -notmatch '^628[0-9]{7,13}$') {
  throw "Format MazarinWa tidak valid ($cleanMazarin). Gunakan format 628xxxxxxxxxx."
}
if ($cleanOwner -and $cleanOwner -notmatch '^628[0-9]{7,13}$') {
  throw "Format OwnerWa tidak valid ($cleanOwner). Gunakan format 628xxxxxxxxxx."
}
if ($cleanOwner -and -not $ClientCode) {
  throw "Parameter -ClientCode wajib diisi bila mengisi -OwnerWa (agar nomor owner tidak tertukar antar-klien)."
}

Write-Host "=== KONFIGURASI JALUR WA INTEGRATOR MAZARIN ($(if ($Apply) { 'APPLY / TULIS' } else { 'DRY-RUN / PRATINJAU' })) ===" -ForegroundColor Cyan

foreach ($file in $clientConfigs) {
  $rawText = Get-Content $file.FullName -Raw -Encoding UTF8
  $json = $rawText | ConvertFrom-Json

  if (-not $json.PSObject.Properties['integrator_channel']) {
    Write-Host "  [LEWATI] $($file.Name) belum memiliki blok integrator_channel" -ForegroundColor Yellow
    continue
  }

  $oldMazarin = $json.integrator_channel.mazarin_integrator_wa
  $oldOwner   = $json.integrator_channel.client_owner_wa
  $newMazarin = if ($cleanMazarin) { $cleanMazarin } else { $oldMazarin }
  $newOwner   = if ($cleanOwner -and ($json.client_code -ieq $ClientCode)) { $cleanOwner } else { $oldOwner }

  $changed = ($oldMazarin -ne $newMazarin) -or ($oldOwner -ne $newOwner)
  $statusTag = if ($changed) { if ($Apply) { "[DIPERBARUI]" } else { "[AKAN DIUBAH]" } } else { "[TETAP]" }

  Write-Host ("  {0,-15} {1,-8} ({2,-24}) | Mazarin WA: {3} -> {4} | Owner WA: {5} -> {6}" -f `
    $statusTag, $json.client_code, $json.brand_name, $oldMazarin, $newMazarin, $oldOwner, $newOwner)

  if ($changed -and $Apply) {
    $updatedText = $rawText
    if ($oldMazarin -ne $newMazarin) {
      $updatedText = $updatedText -replace ('"mazarin_integrator_wa"\s*:\s*"' + [regex]::Escape($oldMazarin) + '"'), ('"mazarin_integrator_wa": "' + $newMazarin + '"')
    }
    if ($oldOwner -ne $newOwner) {
      $updatedText = $updatedText -replace ('"client_owner_wa"\s*:\s*"' + [regex]::Escape($oldOwner) + '"'), ('"client_owner_wa": "' + $newOwner + '"')
    }
    [System.IO.File]::WriteAllText($file.FullName, $updatedText, (New-Object System.Text.UTF8Encoding($false)))
  }
}

if (-not $Apply) {
  Write-Host "`nMode DRY-RUN selesai. Tambahkan flag -Apply untuk menyimpan perubahan ke berkas." -ForegroundColor Yellow
} else {
  Write-Host "`nSeluruh perubahan berhasil disimpan." -ForegroundColor Green
}
