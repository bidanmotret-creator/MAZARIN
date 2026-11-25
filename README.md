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

## Satu Kode Induk (`mos-web`), Pisah Data & Proyek Vercel per Bisnis
Kode `mos-web` tidak memuat data klien apa pun di dalam berkas sumbernya. Jangan menggandakan folder kode ini menjadi banyak repo; gunakan **1 repo GitHub private `mos-web` (`bidanmotret-creator/MAZARIN`)** untuk semua klien, sementara **data, rahasia, dan deployment Vercel wajib terpisah per bisnis** (UU PDP & pagar aturan Mazarin):
1. **Siapkan Environment Variables & Rahasia Baru per Klien (1 perintah):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\tools\provision-instance.ps1 -ClientCode BFK
   ```
   Perintah ini otomatis membaca nama brand dan konfigurasi nomor WA dari `client_config_<kode>.json`, menghasilkan `APPS_SCRIPT_SECRET` (`API_SECRET`) dan `NEXTAUTH_SECRET` acak 32-byte baru, lalu menyimpannya ke `.env.vercel.<kode>.local` (di-ignore oleh git, tanpa mencetak rahasia ke layar).
2. **Spreadsheet sendiri per bisnis:** File > Make a copy dari master MOS. Hapus data contoh di `DB_SCORECARD`, isi `MASTER_USER`.
3. **Project Apps Script sendiri per bisnis:** `.clasp.json` menunjuk Script ID bisnis tersebut, `clasp push` dari `clasp-uji`.
4. **Rahasia sendiri per bisnis:** Isi Script Property `API_SECRET` dengan nilai `APPS_SCRIPT_SECRET` dari `.env.vercel.<kode>.local` (jangan pernah dipakai ulang antar-klien), lalu buat deployment Web App baru.
5. **Atur kata sandi pengguna:** jalankan `tools/set-password.ps1` terhadap spreadsheet bisnis tersebut.
6. **Proyek Vercel terpisah per bisnis (dari 1 repo GitHub `mos-web` yang sama):**
   - Buat proyek Vercel baru (mis. `mos-bento`, `mos-asiyah`, `mos-mazarin`) yang terhubung ke repo GitHub `mos-web`.
   - Salin-tempel isi `.env.vercel.<kode>.local` ke Environment Variables proyek Vercel tersebut (`APPS_SCRIPT_URL`, `APPS_SCRIPT_SECRET`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_CLIENT_NAME`, serta opsional `NEXT_PUBLIC_OWNER_WA` dan `NEXT_PUBLIC_MAZARIN_WA`).
   - Setiap ada perbaikan kode di `mos-web`, sekali `git push` akan memperbarui tampilan semua proyek Vercel tanpa pernah mencampur data antar-klien.
7. **Setel 1 Nomor WA Resmi Pendamping Mazarin lintas seluruh klien:**
   ```powershell
   # Pratinjau (Dry-Run):
   powershell -ExecutionPolicy Bypass -File .\tools\set-mazarin-wa.ps1 -MazarinWa "628xxxxxxxxxx"
   # Simpan ke seluruh 8 client_config_*.json:
   powershell -ExecutionPolicy Bypass -File .\tools\set-mazarin-wa.ps1 -MazarinWa "628xxxxxxxxxx" -Apply
   ```

## Istilah
Semua istilah tampilan ada di `lib/labels.ts`. Teks dari backend lama yang masih memuat istilah asli
dibersihkan di `apps-script/Api.js` (`neutralize_`).

## Berikutnya
Laporan Harian (Tahap 4), Rapat Mingguan baru (Tahap 5), kolom Channel di Kartu Skor (Tahap 6),
lalu pindahkan Lembar Arah, Fokus 90 Hari, Daftar Masalah, Tugas 7 Hari.
