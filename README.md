# Mazarin Operational System (MOS), tampilan web (folder `mos-web`, Vercel)

Next.js 14 (App Router) + login email/kata sandi (NextAuth Credentials). Data tetap di Google Sheets lewat API Apps Script.
Tahap ini: kerangka, login terbatas, istilah baru, **Kartu Skor** + **Isi Kartu Skor Mingguan**.

## 1. Jalankan lokal
```bash
npm install
cp .env.example .env.local     # isi nilainya, atau pakai DEV_MOCK=1 untuk data contoh tanpa Google
npm run dev                    # http://localhost:3000
```
`DEV_MOCK=1` hanya jalan di mode development; di produksi diabaikan.

## 2. Pasang API Apps Script
Ikuti `apps-script/README-APPS-SCRIPT.md`.

## 3. Login email + kata sandi
- Daftar pengguna ada di sheet `MASTER_USER` (Email, Role, Status = Active). Kolom `Password_Hash` dibuat otomatis.
- Atur kata sandi pengguna (admin menjalankan di folder proyek):
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\tools\set-password.ps1 -Email nama@contoh.com
  ```
  Yang tersimpan hanya hash (bcrypt), bukan kata sandi asli. Pengguna bisa menggantinya sendiri di menu **Akun**.
- 5 kali salah berturut-turut mengunci email itu selama 15 menit. Kata sandi 10-72 karakter.
- Batasi akses edit spreadsheet ke pemilik saja: kolom `Password_Hash` memang hash, tapi tetap data sensitif.

## 4. GitHub
```bash
git init && git add . && git commit -m "Kerangka Irama Kerja MAZARIN"
git branch -M main
git remote add origin https://github.com/USERNAME/mos-web-mazarin.git   # buat repo PRIVATE dulu
git push -u origin main
```
`.env*` sudah di `.gitignore`. Jangan pernah meng-commit `.env.local` atau `.clasprc.json`.

## 5. Vercel
1. vercel.com → **Add New → Project** → impor repo GitHub tadi.
2. Environment Variables: semua isi `.env.example` (kecuali `DEV_MOCK`). `NEXTAUTH_URL` = alamat Vercel Anda.
3. Deploy. Setiap `git push` ke `main` otomatis deploy ulang.

## Arsitektur Utama: 1 Web Tunggal (`mazarin-mos`), Data Sheet Tetap Terpisah per Klien

Seluruh Tim Mazarin dan seluruh klien masuk lewat **1 alamat web yang sama**, sementara **Google Spreadsheet, Apps Script, dan `API_SECRET` tiap bisnis tetap terpisah 100%** (sesuai UU PDP & Pagar Aturan Mazarin):

1. **Cara Kerja Login & Isolasi Hak Akses:**
   - **Owner / Admin Mazarin:** Terdaftar aktif di tab `MASTER_USER` pada **Sheet Pusat Mazarin (`MAZ`)** dengan `Role = Owner` / `Admin` (atau `Allowed_Clients = *`). Setelah login, bisa berpindah ke semua klien lewat pemilih ruang kerja di Topbar.
   - **PIC Tertentu di Tim Mazarin:** Terdaftar di `MASTER_USER` pada Sheet Pusat `MAZ`. Isi kolom `Allowed_Clients` di ujung kanan `MASTER_USER` (misal `BFK,ASY`) **atau** isi `MOS_PIC_ACCESS_JSON` di Vercel. PIC tersebut **hanya** melihat dan hanya bisa membuka klien yang ditugaskan kepadanya. Bila staf baru belum diisi `Allowed_Clients`-nya, sistem otomatis membatasinya hanya ke ruang kerja internal `MAZ` (*fail-safe*).
   - **Akun Klien A (Owner / Staf Klien):** Terdaftar di `MASTER_USER` pada **Spreadsheet Klien A** saja. Saat login di pintu `/login` yang sama, sesi JWT-nya dikunci mutlak ke Klien A dan menu pemilih klien tidak ditampilkan sama sekali.
   - **Mode Rapat (`Kunci Layar`):** Saat Tim Mazarin melakukan *share screen* rapat mingguan bersama Klien A, klik tombol **Kunci Layar** di Topbar untuk menyembunyikan daftar klien lain dari layar.

2. **Menyiapkan Klien Baru di Dalam 1 Web Tunggal:**
   - Buat salinan Master Spreadsheet MOS untuk klien baru, bersihkan contoh di `DB_SCORECARD`, lalu tambahkan:
     - Akun Owner/Tim Klien di tab `MASTER_USER` (`Status = Active`), lalu atur sandinya dengan `.\tools\set-password.ps1 -Email owner@klien.com -ClientCode <KODE>`.
     - Satu baris akun jembatan Mazarin di tab `MASTER_USER` klien: `Email = pendamping@mazarin.internal`, `Nama = Pendamping Mazarin`, `Role = Pendamping`, `Status = Active`, dan **biarkan `Password_Hash` kosong** (agar tidak pernah bisa dipakai login langsung dari luar, hanya dipakai server ketika PIC Mazarin yang sah membuka ruang kerja tersebut).
   - Jalankan `.\tools\provision-instance.ps1 -ClientCode <KODE> -AppsScriptUrl "https://script.google.com/macros/s/.../exec"` untuk membuat rahasia `API_SECRET` baru klien tersebut.
   - Gabungkan seluruh konfigurasi klien ke variabel `MOS_TENANTS_JSON` untuk proyek Vercel tunggal `mazarin-mos`:
     ```powershell
     powershell -ExecutionPolicy Bypass -File .\tools\build-tenants-env.ps1
     ```
   - Salin nilai `MOS_TENANTS_JSON` (dan bila perlu `MOS_PIC_ACCESS_JSON`) dari `.env.multitenant.local` ke Environment Variables proyek Vercel `mazarin-mos`.

3. **Mode Terpisah per Klien (Khusus Klien Enterprise / White-Label):**
   Bila ada klien korporasi yang meminta domain khusus sendiri, kode `mos-web` tetap mendukung mode 1 bisnis tunggal secara otomatis cukup dengan mengosongkan `MOS_TENANTS_JSON` dan mengisi `APPS_SCRIPT_URL` + `APPS_SCRIPT_SECRET` klien tersebut.

## Istilah
Semua istilah tampilan ada di `lib/labels.ts`. Teks dari backend lama yang masih memuat istilah asli
dibersihkan di `apps-script/Api.js` (`neutralize_`).

## Berikutnya
Laporan Harian (Tahap 4), Rapat Mingguan baru (Tahap 5), kolom Channel di Kartu Skor (Tahap 6),
lalu pindahkan Lembar Arah, Fokus 90 Hari, Daftar Masalah, Tugas 7 Hari.
