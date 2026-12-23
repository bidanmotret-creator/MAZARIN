# Catatan Jujur: Yang Berhasil, Gagal, dan Dikerjakan Tapi Tidak Menghasilkan Apa-Apa (22 Des 2026)

> **Catatan Bukti:** Seluruh poin di bawah diambil langsung dari berkas operasional terverifikasi (`FLOWCHART_LEADS_MAZARIN_20261220.html`, `EVALUASI_FORMULA_IKLAN_MAZARIN_ARU_20261218.md`, `AUDIT_MOS_20261123.md`, `KEPUTUSAN_PEMILIK_SKILL_MOS_20261124.md`, `listening_20261124.md`, `client_config_mazarin.json`, dan log sesi 22 Des 2026). Angka yang tidak ada di berkas tidak ditebak.

---

## 1. Yang Berhasil (Terbukti di Data & Log)

### A. Performa Iklan, Konten & Penjualan Klien
1. **Materi kreatif pemenang berhasil menekan biaya per chat:**
   - **Bento for Kids:** Video *mulai jualan (mitra)* menghasilkan **48 chat @ Rp5,8 rb**; Video *Ebi Furay* **14 chat @ Rp9,7 rb**; audiens LLA/CA **Rp8,9 rb/chat** vs Broad **Rp21 rb/chat**; rata-rata 7 hari **29 chat @ Rp11.955** (`FLOWCHART_LEADS_MAZARIN_20261220.html`).
   - **Elfatih Farm:** Poster *harga nasi kotak* **16 chat @ Rp29,5 rb** dan poster *daftar harga kambing + masak* **14 chat @ Rp36,7 rb** (jauh di bawah rata-rata akun **Rp48,1 rb**); LLA/CA **Rp47 rb** vs Broad **Rp56 rb**.
   - **Depo Bina Usaha:** Kampanye *besi dan baja ringan* mencapai **69 chat @ Rp9,7 rb**.
   - **naama.id (Shopee Ads per 20 Des 17.00):** Tercatat **8 pesanan, omzet Rp1.893.000, ROAS 24,28**.
2. **Otomasi distribusi & tracking sebagian sudah hidup:**
   - **Elfatih:** CAPI + **16 audiens** terpasang (`10 Des`), **10 utas Threads/hari** terjadwal s.d. 25 Des (`hasil_live_threads_quiz_10x_20261218.json`), webhook chat aktif, dan uji bot balasan awal merespons **±12 detik** (`21 Des`).
   - **Bento:** **5 utas Threads Ebook** terjadwal (`log_live_threads_ebook_20261220.txt`), Threads *polling + panggilan kota* tembus **6–78 balasan**.
   - **Asiyah:** Kasir sudah tersambung langsung ke CRM, tombol web berkode sumber, dan jadwal konten IG/FB/Threads berjalan (`mbs_uploader_ledger.json`).
3. **Sistem Manajemen Internal & Blueprint Klien (Sesi 22 Des 2026):**
   - Dashboard interaktif ([MAZARIN-PEOPLE-DATA-SCORECARD.html](file:///D:/DOKUMEN%20KARVIEN/WEB%20MAZARIN%20PROJECT/00_PUSAT_AGENSI/docs/MAZARIN-PEOPLE-DATA-SCORECARD.html)) dan **10 tab aktif** di Google Sheet `EOS Mazarin Management` selesai dibangun, tervalidasi bebas `#ERROR!`, mencakup *People, Data, Scorecard (Leading/Lagging), Goal Cascade, Daily Checklist, Marketing Impact & LTV, Funnel & Org (TOFU/MOFU/BOFU + 9 fungsi),* serta *Client Rollout*.

---

## 2. Yang Gagal / Bocor / Masih Mandek

1. **Iklan boncos atau mati dibiarkan terlalu lama:**
   - **Arutara Studio (`18 Des 2026`):** Dari **12 komponen formula Mazarin**, hanya **1 sesuai** (`7 tidak sesuai, 1 sebagian, 1 perlu keputusan, 2 belum dinilai`). Video wisuda dibiarkan jalan **37 hari** hingga biaya melonjak ke **Rp42.004/chat** (7d, CTR link **0,31%**, hook rate **4,6%**). Iklan tayang **24 jam** termasuk pukul **22.00–00.00 (Rp27–38 rb/chat)** padahal studio tutup **18.00**. Status: **dilarang scale-up**.
   - **Elfatih:** Biaya per chat 7 hari masih tinggi (**Rp44.711**, baru **46 chat** vs target **≥ 100**), dan **555 dari 602 leads (92,2%)** di CRM **tidak punya sumber yang jelas**.
   - **Bidan Motret:** Iklan macet sejak **24 Nov** (BidCap Rp15.000 tidak tembus lelang).
   - **Depo Bina Usaha:** Kampanye pemenang (*69 chat @ Rp9,7 rb*) mati sejak **13 Des**.
2. **Stok konten besok sering kosong & antrean CS menumpuk:**
   - Di catatan `20–21 Des`: stok konten besok untuk **Elfatih & Bento = 0** (padahal target 5/hari). Di snapshot `3 Des`: seluruh 8 klien stok H+1 = **0**, dan Bento sempat menumpuk **26 chat belum dibalas + 30 follow-up D0–D7 terlambat**.
   - Perbaikan bot Bento tertahan menunggu deploy sejak **16 Des**.
3. **Kesenjangan data & beban orang (Single Point of Failure):**
   - Dari **8 klien** di `Data_Matrix` (`3 Des`), baru **2 klien (BFK, ELF)** yang Meta API & CRM-nya terhubung ke radar otomatis.
   - **Seat 2 (Performance/Integrator)** dan **Seat 3 (Ecosystem Ops)** masih **0 orang** — seluruh pengawasan dan eksekusi menumpuk di Owner (Seat 1).
   - **Sesi 22 Des (teknis):** Upaya upload `.xlsx` langsung lewat browser gagal karena pembatasan path workspace, dan rumus awal `COUNTIF` di Sheet sempat `#ERROR!` karena lokal Indonesia wajib memakai titik koma (`;`).

---

## 3. Yang Dikerjakan Tapi Tidak Menghasilkan Apa-Apa (*Zero Impact / Busywork*)

1. **Banyak traffic & aset konten/iklan dikerjakan, tapi ujung uangnya tidak terukur (putus di tengah):**
   - Di `FLOWCHART_LEADS_MAZARIN_20261220.html`, metrik hilir hampir semuanya masih **kosong / belum diukur**: *Order lunas per minggu, Omzet & AOV, Biaya iklan per order lunas, Chat digali kebutuhannya, Chat bayar DP,* dan *Repeat order*. Artinya, kerja keras menghasilkan **chat & konten** belum bisa dibuktikan apakah benar-benar menjadi **profit bersih**.
   - **Database 208 pelanggan lama Bento** sudah ada, pesan follow-up sudah siap salin, tetapi jumlah pelanggan lama yang dihubungi masih **belum diukur** (potensi repeat order terbuang).
2. **Website & landing page terpasang, tapi tanpa pelacak & kode sumber:**
   - Web utama **Elfatih** belum berkode sumber (pixel hanya di quiz); web katalog **Bento** ID Pixel & GA4 kosong + tombol WA web belum berkode sumber; web **Asiyah** pixel tidak ditemukan. Traffic masuk ke web tidak memberi umpan balik ke algoritma iklan.
3. **Iklan pemenang tidak dijaga / materi jenuh dibiarkan jalan:**
   - Materi pemenang Bento (*48 chat @ Rp5,8 rb*) justru **tidak tayang selama 7 hari**.
   - Materi gambar *Self Photo* Arutara dibiarkan jalan **9 bulan** dengan CTR link **0,28%** (orang lihat tapi tidak klik).
4. **Membangun sistem, dokumen & riset yang belum dipakai rutin:**
   - **MOS (`mos-web` & `clasp-uji`, ~8.167 baris JS):** Selesai dibangun sejak November, tetapi audit `23 Nov` mencatat belum ada bukti dipakai rutin di klien mana pun; di internal Mazarin sendiri, **14 dari 16 KPI Scorecard** masih **TBD/kosong**.
   - **9 Kotak Kanvas Penawaran (`S3`):** Masih `[ISI]` sejak `24 Nov` padahal jadi bahan utama konten akuisisi Mazarin.
   - **Akun Mazarin sendiri (`client_config_mazarin.json` & `listening_20261124.md`):** Riset sudah menyaring `517` postingan Threads (`272` basi dibuang, `189` dianalisis, `8` ide disiapkan), namun komentar masuk di akun sendiri = **0**, akun Threads/IG/WA/kapasitas Mazarin di config masih bertanda **`[ISI]`**, dan stok video ekspor (`karvien_mobil_cerita_mazarin.mp4`, `8 Des`) belum tersambung ke Scorecard akuisisi Mazarin.
   - **Artefak cadangan sesi 22 Des:** File `MAZARIN-PEOPLE-DATA-SCORECARD.xlsx` dan `setup_mazarin_sheet.gs` tertinggal dari update terakhir di Google Sheet live (`expandScorecardsAndThreads()` baru dijalankan langsung di Apps Script editor, belum disinkronkan balik ke `.xlsx`/`.gs` lokal).

---

## Prioritas Tindakan Cepat (Pangkas Kerja Tanpa Dampak)
1. **Berhenti menambah fitur/dokumen baru** sebelum **data ujung (Order Lunas, Omzet, Repeat Order, CAC)** terisi rutin di `Marketing_Impact` & `Scorecard`.
2. **Tutup kebocoran tracking & jadwal:** pasang pixel/kode sumber di semua tombol WA web + nyalakan ulang pemenang yang mati (`Bento 48 chat`, `DBU 69 chat`) + matikan/batasi jam iklan di luar jam CS.
3. **Aktifkan `Daily_Checklist` & isi `9 Kotak Kanvas Penawaran` Mazarin** supaya target mingguan dan konten tidak berhenti di folder draf.
4. **Aturan Wajib Utas Pemancing (Interaksi / Giveaway / Promo):** Setiap thread yang memancing interaksi, giveaway, atau promo wajib punya **selipan utas penjelas value lengkap** (seperti pola penawaran Self Photo) supaya orang yang masuk lewat utas pemancing tetap mengenal layanan inti dan berpotensi menjadi **pembeli reguler tanpa harus ikut promo/giveaway**.

---

## Pola Thread Bento untuk Menghasilkan Leads Kemitraan (Terverifikasi di Berkas BFK)

Diambil dari `FLOWCHART_LEADS_MAZARIN_20261220.html`, `threads_queue_bfk_ebook_20261220.json`, `threads_curhat_owner_bfk_20261215.md`, `threads_jabodetabek_nonupf_mitra_bfk.md`, `threads_queue_bfk.json`, dan `CAMPAIGN_REKRUT_MITRA_JABODETABEK_20261214.md`:

| # | Pola Thread | Contoh / Struktur Nyata BFK | Kode Sumber & Bukti | Peran di Funnel |
|---|---|---|---|---|
| **1** | **Polling Kota + Gimik Interaksi (+ Selipan Value)** | Hook polling angka (1/2/3/4) atau sebut kota/kecamatan (`THR-BFK-JABO-01..16`), lalu selipkan utas value lengkap produk (Non MSG, Non Pengawet, Non UPF, Halal, BPOM) & ajakan `AGEN` / `MAU PAKET` | Terbukti **6 sampai 78 balasan** (`FLOWCHART_LEADS_MAZARIN_20261220.html`) | **TOFU → MOFU** (tarik jangkauan & bangun kata kunci pencarian) |
| **2** | **Edukasi Rumus Bisnis + Umpan Lead Magnet E-Book** | Hook rumus/pertanyaan pemilik toko (*target jual/hari, rumus liter freezer `bungkus × volume × 1,3`, pilih jalan produksi/maklon/reseller, rumus `1 andalan + 2 pendamping`, hitung upah owner*) + **Reply:** klaim gratis **Buku 1 dari 12 E-Book Bisnis Frozen Food** | `THR-BFK-EBOOK-01..05` (terjadwal live 20–24 Des di `log_live_threads_ebook_20261220.txt`) | **MOFU** (saring calon mitra serius lewat umpan digital) |
| **3** | **Curhat Jujur Owner ("Cerita Dapur & Aturan Wilayah")** | 2–4 kalimat teks polos dari sudut pandang pemilik (drama stok vs freezer, susahnya jaga Non-MSG, alasan aturan **1 kecamatan 1 reseller & 1 kota 1 agen** anti perang harga, kirim cold-chain). **Balas komentar:** *Value-First* dulu tanpa link; baru kirim WA berkode jika diminta | `THR-BFK-OWNER-01..08` (`threads_curhat_owner_bfk_20261215.md`) | **TOFU → MOFU** (bangun trust sesama pemilik usaha & IRT) |
| **4** | **Penawaran Kemitraan Langsung + Pintu Masuk Ringan** | Hook kendala modal/belum punya freezer → Reply 1: solusi kirim (Paxel/bus untuk frozen; J&T/JNE/Indah Cargo untuk Kremesan) → Reply 2: skema bertingkat (**Kremesan 50 pack mulai Rp675rb tanpa freezer** / Reseller 50 pack / Agen 300 pack) → Reply 3: cek slot wilayah (`AGEN`) | `THR-BFK-W1-02` (`threads_queue_bfk.json`) & `CAMPAIGN_REKRUT_MITRA_JABODETABEK_20261214.md` | **BOFU** (konversi langsung ke WA Owner/Admin berkode sumber) |

> **Pagar Wajib Saat Memakai 4 Pola Ini:** Jangan membuka harga paket hemat ritel (`Rp75.000`) di kolom komentar publik Threads, jangan menjanjikan wilayah kosong sebelum admin cek Peta Agen, dan selalu sematkan **kode sumber unik** + **selipan value lengkap** agar leads non-promo tetap terukur di CRM.

---

## Audit Lintas Klien: Thread dengan Klik Link / Leads / Interaksi Tertinggi & Polanya (22 Des 2026)

### 1. Fakta Kejujuran Data: Klik Link Per Thread Belum Terukur
- **Belum ada data angka `klik link per thread` (`link_clicks`) di seluruh klien.**
- Penyebab di sistem saat ini:
  1. `01_MESIN_OTOMASI\repliz-engine\performance_log.py` (`performance_input.csv`) hanya punya kolom `views, likes, replies, reposts, dms, leads` (**belum ada kolom `link_clicks`**), dan CSV Bento (`performance_input.csv`) masih kosong seluruh kolom angkanya.
  2. `repliz_api_client.py` yang dipakai di laporan evaluasi hanya menarik `/public/schedule` & `/public/comment` (bukan statistik klik link Threads Insights).
  3. Tracking klik berbasis parameter `?src=thr_*` (`elfatihfarm.com/quiz/?src=...`) dan kode WA per segmen (`THR-GA-*` Arutara, `THR-ASY-BOOKING` Asiyah, `THR-BFK-EBOOK-*` Bento) baru berjalan/dibuat 18–22 Des dan rekap klik per utasnya belum ditarik ke `04_Laporan_Data`.

### 2. Thread dengan Respons / Leads / Sinyal Tertinggi yang Terbukti di Data Lintas Klien `[T]`

| Klien | Thread / Format Terbukti Tertinggi | Angka / Bukti Tercatat `[T]` | Pola yang Dipakai |
|---|---|---|---|
| **Bento for Kids** (`@bento.forkids`) | **#1** 5 Des 08.01 (`DgjDN5ok4c-`) | **78 balasan** | Panggilan kota Jabodetabek + pengandaian kirim tester 5 ibu aktif + minta sebut kota & usia anak |
| **Bento for Kids** | **#2** 7 Des 08.00 (`DgoMyIUk95t`) | **21 balasan** | Masalah spesifik (anak bosan menu bekal) + pengandaian 1 pack coba + pilih 1 dari 3 varian |
| **Bento for Kids** | **#3** 6 Des 08.00 (`DgloALhEzHA`) | **14 balasan** | Polling ibu muda Jabodetabek + pilih situasi (`A/B/C`) + domisili |
| **Bento for Kids** | **#4** 4 Des 08.03 (`DggeuPLk01K`) & **#5** 3 Des 16.31 (`Dge0CrmiRu5`) | **10** & **6 balasan** | Pilih angka `1–4` varian + sebut kota *(vs pertanyaan terbuka 1–2 balasan & monolog 0 balasan; 128 utas lain 0 komentar)* |
| **Bento for Kids** | Utas Kemitraan 5 Des 11.00 (`DgjXylqCT8S`) | Memicu komentar **`AGEN`** (`@wijuwita`) + **prospek langsung chat WA** | Panggilan segmen IRT Jabodetabek + skema Reseller 50 / Agen 300 + batas wilayah + CTA 1 kata **`AGEN`** |
| **Elfatih Farm** (`@elfatihfarm`) | Utas pasca-USG (8 Des) & Nasi Kotak (7 Des) + paket **35 utas E-Book** & **70 utas Quiz (`?src=thr_*`)** | Memicu komentar keberatan biaya (*"mikir ada duitnya dl"*) & minat order (*"Bisa prasmanan ga kk?"*) | Panggilan kecamatan (Sukarame, Way Halim, Kemiling, Kedaton, Rajabasa) + Lead Magnet E-Book/Quiz + link di **Balasan #1** (bukan post utama) |
| **Arutara / Self Photo** (`@selfphotostudio.lpg`) | Utas **Giveaway Voucher Self Photo** (`PAKET_THREADS_GIVEAWAY_PER_SEGMEN_20261222.md`) | Terbukti menarik leads WA sehingga ditingkatkan ke 10 slot/hari (22 Des) | Post utama bebas link + panggil micro-niche (`UIN/ITERA`, `ultah`, `keluarga`) + keyword `GIVEAWAY` -> **Balasan #1 Value Lengkap Studio** -> **Balasan #2 Link Maps + WA berkode** |
| **Asiyah Baby Spa** | Konten keluhan **Hiperlaktasi / ASI deras** (`draf_laporan_mingguan_20261207.md` & `THR-ASY-FLOW-01`) | Tangkapan layar Threads tentang hiperlaktasi memicu testimoni asli + komentar; diarahkan ke `BOOKING` | Masalah menyusui spesifik + edukasi non-menakutkan + keyword `BOOKING` -> link `wa.me` berkode `THR-ASY-BOOKING` di Balasan #1 |
| **Mazarin & Klien Lain** (`DBU, BM, GN, IIBF, NAAMA`) | `MAZARIN` 1 draf (`KANVAS`); klien lain belum ada laporan performa Threads | **Belum terukur / 0 data** | — |

### 3. Pola Universal Penarik Komentar & Klik Link (Lintas Semua Klien)
1. **Jam Emas Pagi (`08.00 WIB`):** 4 dari 5 pemenang Bento tayang 08.00–08.03 WIB; Arutara juga mengunci polling A/B/C di slot 08.00 WIB.
2. **Baris #1 = Panggilan Kota/Kecamatan + Persona:** Menyebut wilayah lokal spesifik (`Jabodetabek`, `Bandar Lampung`, `Sukarame`, `Way Halim`, `UIN/ITERA`) memicu relevansi dan distribusi algoritma lokal.
3. **Aksi 2 Detik (`A/B/C`, `1/2/3/4`, atau 1 Kata Pemicu):** Jauh mengalahkan pertanyaan terbuka panjang (`6–78 balasan` vs `1–2 balasan`, monolog `0 balasan`).
4. **Post Utama Bebas Link → Link & Value Lengkap di Balasan (`Thread Reply`):** Menjaga jangkauan di post pembuka, menjelaskan value lengkap di Balasan #1 (pola Self Photo), dan menaruh link WA / Quiz / Maps berkode `?src=` atau `[Kode: THR-...]` di Balasan #1/#2.
5. **Tindakan Tracking Wajib:** Tambahkan pelacakan **klik link per slot/utas** (`?src=<queue_id>` atau redirect link + kolom `link_clicks` di rekap mingguan) agar ke depan yang diukur bukan hanya *balasan*, tetapi juga **klik link & closing per utas**.
