<#
  Mengatur / mengganti kata sandi seorang pengguna (dipakai admin).
  Jalankan dari folder proyek:
    # Default (memakai .env.local atau tenant MAZ di .env.multitenant.local):
    powershell -ExecutionPolicy Bypass -File .\tools\set-password.ps1 -Email nama@contoh.com

    # Menunjuk ruang kerja klien tertentu (mis. BFK, ASY, MAZ):
    powershell -ExecutionPolicy Bypass -File .\tools\set-password.ps1 -Email owner@klien.com -ClientCode BFK

  Syarat: pengguna sudah ada di tab MASTER_USER pada Spreadsheet sasaran dengan Status = Active.
  Kata sandi dikirim sebagai HASH bcrypt, bukan teks asli.
#>
param(
  [Parameter(Mandatory = $true)][string]$Email,
  [Parameter(Mandatory = $false)][string]$ClientCode = ""
)
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

if (-not (Test-Path node_modules\bcryptjs)) { throw "Jalankan 'npm install' dulu." }

$targetUrl = ""
$targetSecret = ""
$codeUpper = $ClientCode.Trim().ToUpper()

if ($codeUpper -and (Test-Path ".env.multitenant.local")) {
  Get-Content ".env.multitenant.local" | ForEach-Object {
    if ($_ -match '^MOS_TENANTS_JSON=(.+)$') {
      $arr = $matches[1] | ConvertFrom-Json
      foreach ($t in $arr) {
        if ($t.code -ieq $codeUpper) {
          $targetUrl = [string]$t.url
          $targetSecret = [string]$t.secret
          break
        }
      }
    }
  }
}

if ((-not $targetUrl) -and $codeUpper) {
  $clientEnv = ".env.vercel.$($codeUpper.ToLower()).local"
  if (Test-Path $clientEnv) {
    $m = @{}
    Get-Content $clientEnv | ForEach-Object { if ($_ -match '^([A-Z0-9_]+)=(.*)$') { $m[$matches[1]] = $matches[2].Trim() } }
    $targetUrl = $m["APPS_SCRIPT_URL"]
    $targetSecret = $m["APPS_SCRIPT_SECRET"]
  }
}

if (-not $targetUrl) {
  if (-not (Test-Path .env.local)) { throw ".env.local tidak ditemukan. Gunakan -ClientCode <KODE> atau siapkan .env.local." }
  $cfg = @{}
  Get-Content .env.local | ForEach-Object { if ($_ -match '^([A-Z0-9_]+)=(.*)$') { $cfg[$matches[1]] = $matches[2].Trim() } }
  $targetUrl = $cfg.APPS_SCRIPT_URL
  $targetSecret = $cfg.APPS_SCRIPT_SECRET
}

if (-not $targetUrl -or -not $targetSecret -or $targetUrl -match 'ISI_DEPLOYMENT_ID_BARU|XXXXXXXX') {
  throw "APPS_SCRIPT_URL / APPS_SCRIPT_SECRET untuk sasaran ini belum diisi dengan URL /exec aktif."
}

function Plain($s) {
  $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($b) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}
$labelSasaran = if ($codeUpper) { "$Email [$codeUpper]" } else { $Email }
$p1 = Plain (Read-Host "Kata sandi baru untuk $labelSasaran (10-72 karakter)" -AsSecureString)
$p2 = Plain (Read-Host "Ulangi kata sandi" -AsSecureString)
if ($p1 -ne $p2) { throw "Kedua isian tidak sama." }

$env:IRAMA_PASSWORD = $p1
try { $hash = (node tools/hash-password.mjs | Out-String).Trim() }
finally { Remove-Item Env:IRAMA_PASSWORD -ErrorAction SilentlyContinue }
if ($hash -notmatch '^\$2[aby]\$') { throw "Gagal membuat hash: $hash" }

$body = @{ secret = $targetSecret; email = $Email.Trim().ToLower(); action = "auth.setPassword"; payload = @{ hash = $hash } } | ConvertTo-Json -Depth 4
$r = Invoke-RestMethod -Uri $targetUrl -Method Post -ContentType "text/plain" -Body $body
if ($r.ok) { Write-Host "Kata sandi untuk $labelSasaran sudah diatur." -ForegroundColor Green }
else { throw "Gagal: $($r.message)" }
