<#
  Menyiapkan berkas Environment Variables terisolasi untuk deployment proyek Vercel baru per klien
  dari 1 repo induk mos-web (sesuai aturan UU PDP & 1 bisnis = 1 salinan data/rahasia).

  Apa yang dilakukan skrip ini:
  1. Membaca brand_name, integrator_channel.mazarin_integrator_wa, dan integrator_channel.client_owner_wa
     dari client_config_<kode>.json klien bersangkutan.
  2. Menghasilkan APPS_SCRIPT_SECRET (API_SECRET) baru dan NEXTAUTH_SECRET baru yang acak kriptografis (32 byte base64).
  3. Menyimpan berkas `.env.vercel.<kode>.local` (otomatis diabaikan oleh .gitignore karena berawalan `.env*`).
     Rahasia TIDAK dicetak ke layar agar aman dari log percakapan.
  4. Menampilkan daftar langkah pemasangan Spreadsheet + Apps Script + Vercel untuk klien tersebut.

  Contoh pakai:
    powershell -ExecutionPolicy Bypass -File .\tools\provision-instance.ps1 -ClientCode BFK
    powershell -ExecutionPolicy Bypass -File .\tools\provision-instance.ps1 -ClientCode ASY -AppsScriptUrl "https://script.google.com/macros/s/xxx/exec" -VercelDomain "mos-asiyah.vercel.app"
#>
param(
  [Parameter(Mandatory = $true)][ValidateSet("MAZ","BFK","ASY","ELF","NAAMA","BM","DBU","IIBF_BDL")][string]$ClientCode,
  [Parameter(Mandatory = $false)][string]$AppsScriptUrl = "https://script.google.com/macros/s/ISI_DEPLOYMENT_ID_BARU/exec",
  [Parameter(Mandatory = $false)][string]$VercelDomain = ""
)

$ErrorActionPreference = "Stop"
$mosWebDir   = Split-Path $PSScriptRoot -Parent
$projectRoot = Resolve-Path (Join-Path $mosWebDir "..\..\..")

$clientConfigs = Get-ChildItem -Path (Join-Path $projectRoot "02_RUANG_KERJA_KLIEN\*\01_Sumber_Kebenaran\client_config_*.json")
$targetFile = $null
$targetJson = $null

foreach ($f in $clientConfigs) {
  $j = (Get-Content $f.FullName -Raw -Encoding UTF8) | ConvertFrom-Json
  if ($j.client_code -ieq $ClientCode) {
    $targetFile = $f
    $targetJson = $j
    break
  }
}

if (-not $targetJson) {
  throw "Konfigurasi untuk kode klien '$ClientCode' tidak ditemukan."
}

function New-CryptoBase64([int]$bytes = 32) {
  $buf = New-Object byte[] $bytes
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($buf)
  return [Convert]::ToBase64String($buf)
}

$slugMap = @{
  "MAZ"      = "mos-mazarin"
  "BFK"      = "mos-bento"
  "ASY"      = "mos-asiyah"
  "ELF"      = "mos-elfatih"
  "NAAMA"    = "mos-naama"
  "BM"       = "mos-bidanmotret"
  "DBU"      = "mos-binausaha"
  "IIBF_BDL" = "mos-iibf"
}

$projectName = $slugMap[$ClientCode.ToUpper()]
$nextAuthUrl = if ($VercelDomain) {
  if ($VercelDomain -match '^https?://') { $VercelDomain } else { "https://$VercelDomain" }
} else {
  "https://$projectName.vercel.app"
}

$ownerWa   = ""
$mazarinWa = ""
if ($targetJson.PSObject.Properties['integrator_channel']) {
  $rawOwner = [string]$targetJson.integrator_channel.client_owner_wa
  $rawMaz   = [string]$targetJson.integrator_channel.mazarin_integrator_wa
  if ($rawOwner -notmatch '\[ISI') { $ownerWa = $rawOwner }
  if ($rawMaz   -notmatch '\[ISI') { $mazarinWa = $rawMaz }
}

$apiSecret      = New-CryptoBase64 32
$nextAuthSecret = New-CryptoBase64 32
$outFileName    = ".env.vercel.$($ClientCode.ToLower()).local"
$outFilePath    = Join-Path $mosWebDir $outFileName

$envContent = @"
# =====================================================================
# ENVIRONMENT VARIABLES VERCEL — $($targetJson.brand_name) ($ClientCode)
# Proyek Vercel Anjuran : $projectName
# Repo GitHub Induk     : bidanmotret-creator/MAZARIN
# PERINGATAN KEAMANAN   : Berkas ini memuat rahasia (.env* di-ignore git).
#                         JANGAN di-commit ke GitHub dan JANGAN dibagi ke klien.
# =====================================================================

APPS_SCRIPT_URL=$AppsScriptUrl
APPS_SCRIPT_SECRET=$apiSecret
NEXTAUTH_SECRET=$nextAuthSecret
NEXTAUTH_URL=$nextAuthUrl
NEXT_PUBLIC_CLIENT_NAME=$($targetJson.brand_name)
NEXT_PUBLIC_OWNER_WA=$ownerWa
NEXT_PUBLIC_MAZARIN_WA=$mazarinWa
"@

[System.IO.File]::WriteAllText($outFilePath, $envContent, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "=== PROVISIONING INSTANCE MOS-WEB: $($targetJson.brand_name) ($ClientCode) ===" -ForegroundColor Cyan
Write-Host "Berkas env terisolasi berhasil dibuat di: $outFilePath" -ForegroundColor Green
Write-Host "(Nilai APPS_SCRIPT_SECRET & NEXTAUTH_SECRET sudah digenerate acak 32-byte dan disimpan di berkas tersebut tanpa dicetak ke layar.)`n"

Write-Host "Urutan Pasang Instance '$projectName':" -ForegroundColor Yellow
Write-Host "  1. Spreadsheet Baru : Buat salinan (Make a copy) dari Master Spreadsheet MOS untuk $($targetJson.brand_name)."
Write-Host "     - Bersihkan baris contoh di DB_SCORECARD."
Write-Host "     - Isi email pengguna aktif di tab MASTER_USER (Status = Active)."
Write-Host "  2. Apps Script Baru : Push kode dari folder '../clasp-uji' ke Script ID spreadsheet baru tersebut."
Write-Host "     - Buka Project Settings -> Script Properties -> Tambahkan:"
Write-Host "       * API_SECRET = (salin nilai APPS_SCRIPT_SECRET dari berkas $outFileName)"
Write-Host "       * KARTUSKOR_SUMBER_URL & KARTUSKOR_SUMBER_TOKEN (bila menarik Kartu Skor otomatis dari CRM klien)"
Write-Host "     - Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone)."
Write-Host "     - Tempel URL /exec hasilnya ke APPS_SCRIPT_URL di $outFileName."
Write-Host "  3. Proyek Vercel    : Buat proyek '$projectName' di Vercel dari repo GitHub 'bidanmotret-creator/MAZARIN'."
Write-Host "     - Salin-tempel seluruh isi berkas '$outFileName' ke bagian Environment Variables di Vercel -> Deploy."
Write-Host "  4. Kata Sandi Login : Setelah APPS_SCRIPT_URL terisi, salin $outFileName ke .env.local sementara lalu jalankan:"
Write-Host "     powershell -ExecutionPolicy Bypass -File .\tools\set-password.ps1 -Email email@klien.com"
