<#
  Merangkum konfigurasi ruang kerja klien (.env.local + .env.vercel.<kode>.local + client_config_*.json)
  menjadi satu berkas `.env.multitenant.local` berisi `MOS_TENANTS_JSON` untuk 1 proyek Vercel tunggal (`mazarin-mos`).

  Keamanan (FR-25):
  - Tidak pernah mencetak URL /exec maupun APPS_SCRIPT_SECRET / NEXTAUTH_SECRET ke layar terminal.
  - Berkas `.env.multitenant.local` otomatis diabaikan oleh `.gitignore` (pola `.env*`).

  Cara jalankan:
    powershell -ExecutionPolicy Bypass -File .\tools\build-tenants-env.ps1
#>
param(
  [Parameter(Mandatory = $false)][string]$VercelUrl = "https://mazarin-mos.vercel.app"
)

$ErrorActionPreference = "Stop"
$mosWebDir   = Split-Path $PSScriptRoot -Parent
$projectRoot = Resolve-Path (Join-Path $mosWebDir "..\..\..")

function Read-EnvMap([string]$path) {
  $map = @{}
  if (Test-Path $path) {
    Get-Content $path -Encoding UTF8 | ForEach-Object {
      if ($_ -match '^([A-Z0-9_]+)=(.*)$') {
        $map[$matches[1]] = $matches[2].Trim().Trim('"').Trim("'")
      }
    }
  }
  return $map
}

function New-CryptoBase64([int]$bytes = 32) {
  $buf = New-Object byte[] $bytes
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($buf)
  return [Convert]::ToBase64String($buf)
}

$baseLocal = Read-EnvMap (Join-Path $mosWebDir ".env.local")
$clientConfigs = Get-ChildItem -Path (Join-Path $projectRoot "02_RUANG_KERJA_KLIEN\*\01_Sumber_Kebenaran\client_config_*.json")

$cfgByCode = @{}
foreach ($f in $clientConfigs) {
  $j = (Get-Content $f.FullName -Raw -Encoding UTF8) | ConvertFrom-Json
  if ($j.client_code) {
    $cfgByCode[$j.client_code.ToUpper()] = $j
  }
}

$orderedCodes = @("MAZ", "BFK", "ASY", "ELF", "NAAMA", "BM", "DBU", "IIBF_BDL")
$tenants = @()
$summaryRows = @()

foreach ($code in $orderedCodes) {
  $envPath = Join-Path $mosWebDir ".env.vercel.$($code.ToLower()).local"
  $envMap  = Read-EnvMap $envPath
  $cJson   = $cfgByCode[$code]

  if (-not $cJson -and $envMap.Count -eq 0) { continue }

  $brand = if ($cJson -and $cJson.brand_name) { [string]$cJson.brand_name }
           elseif ($envMap["NEXT_PUBLIC_CLIENT_NAME"]) { $envMap["NEXT_PUBLIC_CLIENT_NAME"] }
           else { $code }

  $url    = if ($envMap["APPS_SCRIPT_URL"]) { $envMap["APPS_SCRIPT_URL"] } else { "https://script.google.com/macros/s/ISI_DEPLOYMENT_ID_BARU/exec" }
  $secret = if ($envMap["APPS_SCRIPT_SECRET"]) { $envMap["APPS_SCRIPT_SECRET"] } else { New-CryptoBase64 32 }

  # Untuk MAZ (Sheet Pusat Mazarin), pakai URL & Secret aktif dari .env.local bila .env.vercel.maz.local masih placeholder
  if ($code -eq "MAZ" -and $url -match 'ISI_DEPLOYMENT_ID_BARU|XXXXXXXX' -and $baseLocal["APPS_SCRIPT_URL"] -and $baseLocal["APPS_SCRIPT_SECRET"]) {
    $url    = $baseLocal["APPS_SCRIPT_URL"]
    $secret = $baseLocal["APPS_SCRIPT_SECRET"]
  }

  $ownerWa   = ""
  $mazarinWa = ""
  if ($cJson -and $cJson.PSObject.Properties['integrator_channel']) {
    $ro = [string]$cJson.integrator_channel.client_owner_wa
    $rm = [string]$cJson.integrator_channel.mazarin_integrator_wa
    if ($ro -and $ro -notmatch '\[ISI') { $ownerWa = $ro }
    if ($rm -and $rm -notmatch '\[ISI') { $mazarinWa = $rm }
  }
  if (-not $ownerWa -and $envMap["NEXT_PUBLIC_OWNER_WA"]) { $ownerWa = $envMap["NEXT_PUBLIC_OWNER_WA"] }
  if (-not $mazarinWa -and $envMap["NEXT_PUBLIC_MAZARIN_WA"]) { $mazarinWa = $envMap["NEXT_PUBLIC_MAZARIN_WA"] }

  $isReady = ($url -notmatch 'ISI_DEPLOYMENT_ID_BARU|XXXXXXXX') -and ($url -match '^https://script\.google\.com/macros/s/') -and ($secret.Length -ge 32)

  $tenants += [ordered]@{
    code        = $code
    name        = $brand
    url         = $url
    secret      = $secret
    ownerWa     = $ownerWa
    mazarinWa   = $mazarinWa
    bridgeEmail = "pendamping@mazarin.internal"
    isHub       = ($code -eq "MAZ")
  }

  $summaryRows += [PSCustomObject]@{
    Kode       = $code
    NamaBisnis = $brand
    Peran      = if ($code -eq "MAZ") { "HUB PUSAT" } else { "KLIEN" }
    StatusURL  = if ($isReady) { "SIAP LIVE" } else { "MENUNGGU URL /exec" }
    WaOwner    = if ($ownerWa) { "TERISI" } else { "KOSONG" }
  }
}

$nextAuthSecret = if ($baseLocal["NEXTAUTH_SECRET"] -and $baseLocal["NEXTAUTH_SECRET"].Length -ge 32) {
  $baseLocal["NEXTAUTH_SECRET"]
} else {
  New-CryptoBase64 32
}

$tenantsJsonCompact = ($tenants | ConvertTo-Json -Compress -Depth 4)
$outPath = Join-Path $mosWebDir ".env.multitenant.local"

$content = @"
# =====================================================================
# KONFIGURASI 1 WEB MOS TUNGGAL (MULTI-KLIEN & PER-PIC)
# Proyek Vercel Tunggal : mazarin-mos ($VercelUrl)
# PERINGATAN KEAMANAN   : Berkas ini memuat rahasia semua ruang kerja.
#                         JANGAN di-commit ke Git dan JANGAN dibagi ke klien.
# =====================================================================

NEXTAUTH_URL=$VercelUrl
NEXTAUTH_SECRET=$nextAuthSecret
MOS_BRIDGE_EMAIL=pendamping@mazarin.internal

# Penugasan PIC Mazarin (opsional; bisa juga diatur lewat kolom Allowed_Clients di tab MASTER_USER Sheet MAZ)
# Contoh: {"owner@mazarin.com":["*"],"pic-a@mazarin.com":["MAZ","BFK","ASY"]}
MOS_PIC_ACCESS_JSON={}

# Registri koneksi terisolasi per klien (1 baris JSON untuk ditempel ke Vercel Environment Variables)
MOS_TENANTS_JSON=$tenantsJsonCompact
"@

[System.IO.File]::WriteAllText($outPath, $content, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "=== BERKAS 1-WEB MULTI-KLIEN BERHASIL DISUSUN ===" -ForegroundColor Cyan
Write-Host "Lokasi berkas (aman, di-ignore git): $outPath`n" -ForegroundColor Green
$summaryRows | Format-Table -AutoSize
Write-Host "Catatan: Rahasia tidak dicetak ke layar. Isi URL /exec klien yang masih berstatus 'MENUNGGU URL /exec' sebelum dipakai produksi." -ForegroundColor Yellow
