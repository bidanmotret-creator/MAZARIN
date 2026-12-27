"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BISNIS_MAP,
  PILAR_LIST,
  PILAR_MAP,
  TEORI_LIST,
  type BisnisKey,
  type PilarKey,
  type TeoriItem,
} from "@/lib/teoriData";
import { AgencyPodLoopSvg, GALERI_GRAFIK, TeoriVisual } from "@/components/TeoriVisuals";
import {
  AGENCY_TIERS,
  AGENCY_UPGRADES,
  AI_POD_ROLES,
  KISAH_AGENCY_LIST,
  ROADMAP_90_HARI,
} from "@/lib/agencyBlueprintData";

export type ModeBaca = "kartu" | "galeri" | "ringkas" | "agency";

const READ_STORAGE_KEY = "mos_pustaka_teori_dibaca_v1";

export default function TeoriClient({
  initialPilar = "ALL",
  initialMode = "kartu",
  initialBisnis = "ALL",
}: {
  initialPilar?: PilarKey | "ALL";
  initialMode?: ModeBaca;
  initialBisnis?: BisnisKey | "ALL";
}) {
  const [pilarAktif, setPilarAktif] = useState<PilarKey | "ALL">(initialPilar);
  const [bisnisAktif, setBisnisAktif] = useState<BisnisKey | "ALL">(initialBisnis);
  const [mode, setMode] = useState<ModeBaca>(initialMode);
  const [cari, setCari] = useState("");
  const [terbukaId, setTerbukaId] = useState<string>(TEORI_LIST[0].id);
  const [dibaca, setDibaca] = useState<Record<string, boolean>>({});
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(READ_STORAGE_KEY);
      if (raw) setDibaca(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // Abaikan bila localStorage tidak tersedia.
    } finally {
      setSiap(true);
    }
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(dibaca));
    } catch {
      // Abaikan.
    }
  }, [dibaca, siap]);

  const daftarTersaring = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return TEORI_LIST.filter((item) => {
      if (pilarAktif !== "ALL" && item.pilar !== pilarAktif) return false;
      if (bisnisAktif !== "ALL" && item.kisah.bisnis !== bisnisAktif) return false;
      if (!q) return true;
      const gabungan = [
        item.judul,
        item.subjudul,
        item.peneliti,
        item.jurnal,
        item.intiTeori,
        item.kisah.judulKisah,
        item.kisah.adegan,
        BISNIS_MAP[item.kisah.bisnis].nama,
        ...item.skillTerkait,
      ]
        .join(" ")
        .toLowerCase();
      return gabungan.includes(q);
    });
  }, [pilarAktif, bisnisAktif, cari]);

  const jumlahDibaca = useMemo(
    () => TEORI_LIST.filter((t) => dibaca[t.id]).length,
    [dibaca]
  );
  const persenBaca = Math.round((jumlahDibaca / TEORI_LIST.length) * 100);

  function toggleBaca(id: string) {
    setDibaca((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function pilihDariRingkas(item: TeoriItem) {
    setPilarAktif("ALL");
    setBisnisAktif("ALL");
    setCari("");
    setMode("kartu");
    setTerbukaId(item.id);
  }

  const semuaBisnis = Object.values(BISNIS_MAP);

  return (
    <div className="pt-root">
      {/* HERO BERWARNA */}
      <section className="pt-hero">
        <div className="pt-hero-bg" aria-hidden="true" />
        <div className="pt-hero-top">
          <div>
            <div className="pt-kicker-row">
              <span className="pt-kicker">📚 PUSTAKA ILMIAH &amp; STORYTELLING MAZARIN</span>
              <Link href="/framework" className="pt-back-fw">
                🧩 Buka Formula Framework 5W+1H →
              </Link>
            </div>
            <h1>33 Hukum Empiris Marketing, Iklan &amp; Lead Generation</h1>
            <p className="pt-hero-sub">
              Kumpulan teori jurnal <em>peer-reviewed</em> terbaik yang sudah diterjemahkan ke
              visualisasi penuh warna, aturan kerja 16 skill MOS, dan{" "}
              <strong>studi kasus cerita nyata</strong> lintas bisnis yang sedang Anda tangani.
            </p>
          </div>
          <div className="pt-progress-box">
            <div className="pt-progress-head">
              <span>Progres Baca Anda</span>
              <strong>
                {jumlahDibaca}/{TEORI_LIST.length} ({persenBaca}%)
              </strong>
            </div>
            <div className="pt-progress-bar">
              <i style={{ width: `${persenBaca}%` }} />
            </div>
            <small>Tandai tiap hukum selesai dibaca untuk memantau penguasaan tim.</small>
          </div>
        </div>

        <div className="pt-stat-strip">
          <div className="pt-stat s1">
            <b>33</b>
            <span>Hukum Jurnal Terverifikasi</span>
          </div>
          <div className="pt-stat s2">
            <b>15</b>
            <span>Grafik &amp; Diagram Warna</span>
          </div>
          <div className="pt-stat s3">
            <b>7</b>
            <span>Klaster Bisnis Klien Aktif</span>
          </div>
          <div className="pt-stat s4">
            <b>16</b>
            <span>Skill MOS Tersinkron</span>
          </div>
        </div>
      </section>

      {/* CATATAN KEJUJURAN ILMIAH */}
      <div className="pt-honesty">
        <strong>🧪 Catatan Kejujuran Ilmiah:</strong> Seluruh besaran efek dari jurnal (mis.
        ~49% kontribusi kreatif, -79,7% efek pembuka bot kaku, +270% dari 5 ulasan pertama)
        berstatus <b>hipotesis prior [D]</b> dari pasar riset aslinya — gunakan sebagai kompas
        strategi awal, lalu buktikan angka riilnya di <b>Kartu Skor &amp; Kasir</b> tiap klien [T].
      </div>

      {/* PANEL FILTER & MODE BACA */}
      <section className="pt-controls card">
        <div className="pt-control-top">
          <div className="pt-mode-tabs" role="tablist" aria-label="Pilih tampilan bacaan">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "kartu"}
              className={mode === "kartu" ? "pt-tab on" : "pt-tab"}
              onClick={() => setMode("kartu")}
            >
              🎨 Kartu Visual &amp; Kisah ({daftarTersaring.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "galeri"}
              className={mode === "galeri" ? "pt-tab on" : "pt-tab"}
              onClick={() => setMode("galeri")}
            >
              📊 Galeri 15 Grafik Kunci
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ringkas"}
              className={mode === "ringkas" ? "pt-tab on" : "pt-tab"}
              onClick={() => setMode("ringkas")}
            >
              🗂️ Peta Cepat 33 Hukum
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "agency"}
              className={mode === "agency" ? "pt-tab on" : "pt-tab"}
              onClick={() => setMode("agency")}
            >
              🏢 Blueprint AI Agency
            </button>
          </div>

          <div className="pt-search-wrap">
            <input
              type="text"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari teori, peneliti, bisnis, atau skill (mis. Asiyah, GTM, retargeting)..."
              aria-label="Cari teori atau studi kasus"
            />
            {cari && (
              <button
                type="button"
                className="pt-clear-btn"
                onClick={() => setCari("")}
                aria-label="Bersihkan pencarian"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Filter Pilar Warna-Warni */}
        {mode !== "agency" && (
        <div className="pt-filter-group">
          <span className="pt-filter-label">Pilar Teori:</span>
          <div className="pt-pills">
            <button
              type="button"
              className={pilarAktif === "ALL" ? "pt-pill on" : "pt-pill"}
              onClick={() => setPilarAktif("ALL")}
            >
              🌈 Semua Pilar (33)
            </button>
            {PILAR_LIST.map((p) => {
              const count = TEORI_LIST.filter((t) => t.pilar === p.key).length;
              const active = pilarAktif === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  className={active ? "pt-pill on" : "pt-pill"}
                  style={
                    active
                      ? { background: p.warna, color: "#fff", borderColor: p.warna }
                      : { background: p.warnaSoft, color: p.warna, borderColor: p.warnaBorder }
                  }
                  onClick={() => setPilarAktif(p.key)}
                >
                  {p.emoji} {p.singkat} ({count})
                </button>
              );
            })}
          </div>
        </div>
        )}

        {/* Filter Bisnis Studi Kasus */}
        {mode !== "agency" && (
        <div className="pt-filter-group">
          <span className="pt-filter-label">Lensa Bisnis Anda:</span>
          <div className="pt-pills">
            <button
              type="button"
              className={bisnisAktif === "ALL" ? "pt-pill bisnis on" : "pt-pill bisnis"}
              onClick={() => setBisnisAktif("ALL")}
            >
              🏢 Semua Bisnis
            </button>
            {semuaBisnis.map((b) => {
              const count = TEORI_LIST.filter((t) => t.kisah.bisnis === b.key).length;
              const active = bisnisAktif === b.key;
              return (
                <button
                  key={b.key}
                  type="button"
                  className={active ? "pt-pill bisnis on" : "pt-pill bisnis"}
                  style={
                    active
                      ? { background: b.warna, color: "#fff", borderColor: b.warna }
                      : { background: b.warnaSoft, color: b.warna, borderColor: "transparent" }
                  }
                  onClick={() => setBisnisAktif(b.key)}
                >
                  {b.emoji} {b.nama} ({count})
                </button>
              );
            })}
          </div>
        </div>
        )}
      </section>

      {/* MODE 1: KARTU VISUAL + KISAH STORYTELLING */}
      {mode === "kartu" && (
        <section className="pt-cards-wrap">
          {daftarTersaring.length === 0 ? (
            <div className="card empty">
              Tidak ada teori yang cocok dengan saringan tersebut. Coba reset filter atau kata kunci.
            </div>
          ) : (
            daftarTersaring.map((item) => {
              const pilar = PILAR_MAP[item.pilar];
              const bisnis = BISNIS_MAP[item.kisah.bisnis];
              const isOpen = terbukaId === item.id;
              const isRead = Boolean(dibaca[item.id]);

              return (
                <article
                  key={item.id}
                  className={`pt-card ${isOpen ? "open" : ""} ${isRead ? "read" : ""}`}
                  style={{ borderTopColor: pilar.warna }}
                >
                  {/* Header Kartu */}
                  <div className="pt-card-head">
                    <div className="pt-card-badges">
                      <span
                        className="pt-num-badge"
                        style={{ background: pilar.gradien }}
                      >
                        #{String(item.nomor).padStart(2, "0")}
                      </span>
                      <span
                        className="pt-pilar-tag"
                        style={{
                          background: pilar.warnaSoft,
                          color: pilar.warna,
                          borderColor: pilar.warnaBorder,
                        }}
                      >
                        {pilar.emoji} {pilar.singkat}
                      </span>
                      <span
                        className="pt-bisnis-tag"
                        style={{ background: bisnis.warnaSoft, color: bisnis.warna }}
                      >
                        {bisnis.emoji} Kisah: {bisnis.nama}
                      </span>
                    </div>

                    <div className="pt-metric-pill" style={{ borderColor: pilar.warnaBorder, background: pilar.warnaSoft }}>
                      <strong style={{ color: pilar.warna }}>{item.metrikUtama}</strong>
                      <span>{item.labelMetrik}</span>
                    </div>
                  </div>

                  <div className="pt-card-title-row">
                    <div>
                      <h2>{item.judul}</h2>
                      <p className="pt-subjudul">{item.subjudul}</p>
                      <div className="pt-citation">
                        <strong>📖 Sumber:</strong> {item.peneliti} ({item.tahun}) ·{" "}
                        <em>{item.jurnal}</em>
                      </div>
                    </div>
                  </div>

                  {/* Grid Visual + Penjelasan Inti */}
                  <div className="pt-body-grid">
                    <div className="pt-viz-box">
                      <TeoriVisual visualKey={item.visualKey} />
                    </div>

                    <div className="pt-explain-col">
                      <div className="pt-info-box">
                        <div className="pt-box-lbl" style={{ color: pilar.warna }}>
                          🔬 Inti Temuan Jurnal
                        </div>
                        <p>{item.intiTeori}</p>
                      </div>

                      <div className="pt-info-box psych">
                        <div className="pt-box-lbl">🧠 Kenapa Otak Pembeli Bereaksi Begitu?</div>
                        <p>{item.mekanismePsikologi}</p>
                      </div>
                    </div>
                  </div>

                  {/* KISAH STORYTELLING BISNIS NYATA */}
                  <div
                    className="pt-story-panel"
                    style={{
                      borderLeftColor: bisnis.warna,
                      background: `linear-gradient(135deg, ${bisnis.warnaSoft} 0%, #FFFFFF 65%)`,
                    }}
                  >
                    <div className="pt-story-head">
                      <span className="pt-story-kicker" style={{ color: bisnis.warna }}>
                        {bisnis.emoji} STUDI KASUS STORYTELLING · {bisnis.nama.toUpperCase()} ({bisnis.kategori})
                      </span>
                      <h3>&ldquo;{item.kisah.judulKisah}&rdquo;</h3>
                    </div>

                    <p className="pt-story-scene">{item.kisah.adegan}</p>

                    <div className="pt-compare-grid">
                      <div className="pt-cmp bad">
                        <strong>❌ Jebakan Cara Lama</strong>
                        <p>{item.kisah.jebakanLama}</p>
                      </div>
                      <div className="pt-cmp ok">
                        <strong>✅ Terapan Teori di Lapangan</strong>
                        <p>{item.kisah.terapanTeori}</p>
                      </div>
                    </div>

                    <div className="pt-hipotesis">
                      <strong>🎯 Efek yang Diharapkan (Uji di Kartu Skor):</strong>{" "}
                      {item.kisah.hasilHipotesis}
                    </div>
                  </div>

                  {/* Expandable: Aturan Operasional & Skill MOS */}
                  <div className="pt-card-foot">
                    <div className="pt-foot-actions">
                      <button
                        type="button"
                        className="pt-toggle-btn"
                        onClick={() => setTerbukaId(isOpen ? "" : item.id)}
                      >
                        {isOpen
                          ? "▲ Sembunyikan SOP & Daftar Skill"
                          : "▼ Lihat Aturan SOP Mazarin & Skill Terkait"}
                      </button>
                      <button
                        type="button"
                        className={isRead ? "pt-read-btn done" : "pt-read-btn"}
                        onClick={() => toggleBaca(item.id)}
                      >
                        {isRead ? "✅ Sudah Dibaca" : "○ Tandai Sudah Dibaca"}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="pt-sop-drawer">
                        <div className="pt-sop-list">
                          <strong>⚙️ Aturan Wajib Eksekusi Tim Mazarin:</strong>
                          <ul>
                            {item.aturanMazarin.map((a, idx) => (
                              <li key={idx}>{a}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-skills-row">
                          <span>Skill MOS yang sudah disuntik hukum ini:</span>
                          <div className="pt-skill-chips">
                            {item.skillTerkait.map((sk) => (
                              <code key={sk}>{sk}</code>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </section>
      )}

      {/* MODE 2: GALERI 15 GRAFIK KUNCI */}
      {mode === "galeri" && (
        <section className="pt-gallery-grid">
          {GALERI_GRAFIK.map((g) => (
            <div
              key={g.key}
              className="pt-gal-card card"
              style={{ borderTop: `4px solid ${g.pilarWarna}` }}
            >
              <h3 style={{ color: g.pilarWarna }}>{g.judul}</h3>
              <p className="muted">{g.ringkas}</p>
              <TeoriVisual visualKey={g.key} />
            </div>
          ))}
        </section>
      )}

      {/* MODE 3: PETA CEPAT 33 HUKUM */}
      {mode === "ringkas" && (
        <section className="card pt-table-card">
          <div className="pt-table-intro">
            <h2>Peta Cepat 33 Hukum Empiris MOS</h2>
            <p className="muted">
              Klik baris mana pun untuk langsung melompat ke ilustrasi lengkap dan kisah studi kasusnya.
            </p>
          </div>
          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Pilar</th>
                  <th>Hukum Empiris &amp; Peneliti</th>
                  <th>Angka Kunci</th>
                  <th>Kisah Bisnis</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {daftarTersaring.map((item) => {
                  const p = PILAR_MAP[item.pilar];
                  const b = BISNIS_MAP[item.kisah.bisnis];
                  const isRead = Boolean(dibaca[item.id]);
                  return (
                    <tr key={item.id} onClick={() => pilihDariRingkas(item)}>
                      <td>
                        <span className="pt-mini-num" style={{ background: p.warna }}>
                          {item.nomor}
                        </span>
                      </td>
                      <td>
                        <span style={{ color: p.warna, fontWeight: 700, fontSize: ".8rem" }}>
                          {p.emoji} {p.singkat}
                        </span>
                      </td>
                      <td>
                        <strong>{item.judul}</strong>
                        <div className="muted" style={{ fontSize: ".78rem" }}>
                          {item.peneliti} ({item.tahun})
                        </div>
                      </td>
                      <td>
                        <span
                          className="pt-mini-metric"
                          style={{ background: p.warnaSoft, color: p.warna }}
                        >
                          {item.metrikUtama}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: ".82rem", fontWeight: 600, color: b.warna }}>
                          {b.emoji} {b.nama}
                        </span>
                      </td>
                      <td>{isRead ? "✅" : "○"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {/* MODE 4: BLUEPRINT AI PERFORMANCE MARKETING AGENCY */}
      {mode === "agency" && (
        <section className="pt-agency-wrap">
          <div className="card pt-agency-banner">
            <span className="pt-agency-kicker">
              🚀 RINGKASAN RISET AGENSI AI TERBAIK (2025–2026) · BAHASA PRAKTIS UNTUK MAZARIN
            </span>
            <h2>Cara Membangun Agensi AI yang Mahal, Ramping &amp; Susah Ditiru</h2>
            <p className="muted">
              Menurut riset <strong>Forrester, McKinsey, dan Gartner</strong>: 9 dari 10 agensi memakai
              AI hanya supaya bisa bikin konten lebih murah — akhirnya terjebak perang harga karena
              klien bisa prompt sendiri. Agensi pemenang tidak lagi menjual &ldquo;tenaga admin&rdquo;,
              melainkan <strong>menanamkan sistem kerja &amp; mesin penjualan</strong> (seperti MOS) langsung
              ke bisnis klien.
            </p>

            <div className="pt-compare-grid">
              <div className="pt-cmp bad">
                <strong>❌ Cara Agensi Lama (Makin Sulit Untung)</strong>
                <p>
                  Jual paket &ldquo;12 desain + kelola iklan&rdquo;, tambah klien harus tambah banyak
                  karyawan, ukuran sukses cuma klik/chat murah, klien gampang keluar setelah 2 bulan.
                </p>
              </div>
              <div className="pt-cmp ok">
                <strong>✅ Cara Agensi AI Modern (Arah Mazarin)</strong>
                <p>
                  Pasang sistem kerja MOS + sambungkan iklan ke WA &amp; kasir, tim inti cukup 3 orang
                  dibantu 16 asisten AI, fokus pada kecepatan menemukan iklan pemenang &amp; omzet lunas.
                </p>
              </div>
            </div>

            <AgencyPodLoopSvg />
          </div>

          {/* Cerita Contoh & Studi Kasus Nyata */}
          <div className="pt-agency-sec">
            <h3>📖 3 Cerita Contoh &amp; Studi Kasus (Biar Langsung Kebayang Cara Kerjanya)</h3>
            <div className="pt-upg-list">
              {KISAH_AGENCY_LIST.map((k) => (
                <article
                  key={k.id}
                  className="pt-story-panel"
                  style={{
                    borderLeftColor: k.warna,
                    background: `linear-gradient(135deg, ${k.warnaSoft} 0%, #FFFFFF 60%)`,
                  }}
                >
                  <div className="pt-story-head">
                    <span className="pt-story-kicker" style={{ color: k.warna }}>
                      {k.emoji} {k.nomor} · {k.labelTopik.toUpperCase()}
                    </span>
                    <h3>&ldquo;{k.judul}&rdquo;</h3>
                  </div>
                  <p className="pt-story-scene">{k.adegan}</p>
                  <div className="pt-compare-grid">
                    <div className="pt-cmp bad">
                      <strong>❌ Jebakan Agensi Lama</strong>
                      <p>{k.caraLama}</p>
                    </div>
                    <div className="pt-cmp ok">
                      <strong>✅ Cara Agensi AI Mazarin</strong>
                      <p>{k.caraMazarin}</p>
                    </div>
                  </div>
                  <div className="pt-hipotesis">
                    <strong>💡 Pelajaran Inti:</strong> {k.pelajaranInti}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 4 Lapis Layanan & Harga */}
          <div className="pt-agency-sec">
            <h3>1. Cara Menyusun 4 Tahap Layanan &amp; Harga (Supaya Untung Tidak Bocor)</h3>
            <div className="pt-tier-grid">
              {AGENCY_TIERS.map((t) => (
                <div
                  key={t.lapis}
                  className="card pt-tier-card"
                  style={{ borderTop: `5px solid ${t.warna}` }}
                >
                  <span
                    className="pt-tier-badge"
                    style={{ background: t.warnaSoft, color: t.warna }}
                  >
                    {t.lapis}
                  </span>
                  <h4>{t.nama}</h4>
                  <p>
                    <strong>Kenapa penting:</strong> {t.kenapaPenting}
                  </p>
                  <p>
                    <strong>Cara menagih:</strong> {t.caraTagih}
                  </p>
                  <div className="pt-tier-maz" style={{ background: t.warnaSoft, borderColor: t.warna }}>
                    <strong style={{ color: t.warna }}>Bentuknya di Mazarin:</strong> {t.contohDiMazarin}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI-Native Pod */}
          <div className="pt-agency-sec">
            <h3>2. Bentuk Tim Ramping: 3 Orang Inti + 16 Asisten AI (Setara Tim 10–15 Orang)</h3>
            <div className="pt-pod-grid">
              {AI_POD_ROLES.map((r) => (
                <div
                  key={r.peran}
                  className="card pt-pod-card"
                  style={{ borderLeft: `5px solid ${r.warna}` }}
                >
                  <div className="pt-pod-head">
                    <strong>{r.peran}</strong>
                    <span style={{ background: r.warna }}>{r.badge}</span>
                  </div>
                  <p>{r.tugasHarianManusia}</p>
                  <div className="pt-pod-chips">
                    {r.dibantuOleh.map((sk) => (
                      <code key={sk}>{sk}</code>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7 Upgrade Prioritas */}
          <div className="pt-agency-sec">
            <h3>3. Tujuh Perbaikan Paling Berdampak untuk Mazarin Sekarang</h3>
            <div className="pt-upg-list">
              {AGENCY_UPGRADES.map((u) => (
                <div key={u.judul} className="card pt-upg-card">
                  <div className="pt-upg-top">
                    <span className="pt-prio" style={{ background: u.warna }}>
                      {u.prioritas}
                    </span>
                    <strong>{u.judul}</strong>
                  </div>
                  <div className="pt-compare-grid">
                    <div className="pt-cmp bad">
                      <strong>⚠️ Masalah yang Terjadi Sekarang</strong>
                      <p>{u.masalahSekarang}</p>
                    </div>
                    <div className="pt-cmp ok">
                      <strong>✅ Langkah Praktis di Mazarin</strong>
                      <p>{u.langkahDiMazarin}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap 90 Hari */}
          <div className="pt-agency-sec">
            <h3>4. Urutan Kerja 90 Hari (Pelan, Nyata, Tidak Bikin Kewalahan)</h3>
            <div className="pt-road-grid">
              {ROADMAP_90_HARI.map((rm) => (
                <div
                  key={rm.periode}
                  className="card pt-road-card"
                  style={{ borderTop: `5px solid ${rm.warna}` }}
                >
                  <span className="pt-road-tag" style={{ background: rm.warna }}>
                    {rm.periode}
                  </span>
                  <h4>{rm.tema}</h4>
                  <ul>
                    {rm.langkah.map((l, idx) => (
                      <li key={idx}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
