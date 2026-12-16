# Rencana Prototipe Tools HSE untuk Portofolio Rizki

Disusun 12 Des 2026 — hasil deep thinking Ino + konsultasi DeepSeek V4.1 Flash.
Prinsip: setiap prototipe harus bisa **didemokan interaktif langsung di porto**
(bukan screenshot), berlandaskan regulasi nyata, dan menunjukkan sinyal
fullstack yang berbeda-beda. Hindari duplikasi modul K3Tools yang sudah ada
(IBPR, patroli, APAR, statistik FR/SR, PTW dasar, regulasi, temuan internal).

## Peringkat prototipe

### 1. Near-Miss & Safety Observation QR + Triage CAPA — dampak terbesar
- Masalah: near miss jarang dilaporkan pekerja; laporan kertas hilang; tidak ada closure.
- Fitur demo: form lapor anonim + foto, triage risiko otomatis (matriks 5×5),
  penugasan CAPA, status closure, grafik leading indicator.
- Kenapa dilirik: menunjukkan paham *leading indicator* dan budaya K3 —
  bahasa manajer HSE modern, bukan cuma statistik kecelakaan (lagging).
- Sinyal fullstack: PWA/QR, upload foto, workflow state, notifikasi, analytics.
- Kesulitan: M. Beda jelas dari modul Temuan K3Tools (itu inspeksi internal;
  ini pelaporan pekerja).

### 2. LOTO Digital — Energy Isolation Planner
- Masalah: isolasi energi salah titik = fatality; tag kertas hilang; audit manual.
- Fitur demo: register peralatan + sumber energi (listrik, pneumatik, hidrolik,
  gravitasi), checklist isolasi langkah demi langkah, QR lock/tag, foto verifikasi,
  audit trail, dashboard isolasi aktif/overdue.
- Kenapa dilirik: kontrol risiko fatal paling serius di industri; sedikit fresh
  graduate yang berani menyentuh LOTO.
- Sinyal fullstack: state machine, RBAC, audit log, QR.
- Kesulitan: M.

### 3. Kalkulator Rekayasa K3 (suite) — quick win tercepat
- Isi: Fall Clearance (kerja di ketinggian), Dosis Kebisingan (NAB 85 dBA,
  Permenaker 5/2018), Heat Stress WBGT/ISBB, ventilasi ruang terbatas.
- Kenapa dilirik: memadukan S1 Teknik Sipil + AK3U dalam satu bukti —
  "HSE yang bisa menghitung", bukan cuma administratif. HRD bisa langsung
  mencoba dalam 10 detik tanpa login.
- Sinyal fullstack: frontend interaktif presisi, validasi, visualisasi hasil.
- Kesulitan: S. Cocok jadi prototipe pertama yang tayang.

### 4. SMK3 Self-Assessment PP 50/2012
- Fitur demo: kuesioner kriteria SMK3 (tingkat awal/transisi/lanjutan),
  skor otomatis, radar chart per elemen, rekomendasi gap.
- Kenapa dilirik: PP 50/2012 adalah tulang punggung audit K3 Indonesia;
  manajer HSE langsung paham nilainya untuk persiapan audit SMK3.
- Sinyal fullstack: scoring engine, data viz, ekspor laporan PDF.
- Kesulitan: M (konten kriterianya yang berat, bukan kodenya).

### 5. Incident Investigation Wizard (5 Why + Fishbone + CAPA)
- Fitur demo: wizard investigasi terpandu, pohon 5 Why interaktif,
  diagram fishbone yang tergambar otomatis, CAPA dengan tenggat.
- Kenapa dilirik: investigasi dangkal adalah keluhan klasik manajemen;
  alat ini menunjukkan cara berpikir akar masalah.
- Sinyal fullstack: UI interaktif kompleks, struktur data pohon, ekspor.
- Kesulitan: M.

### 6. AI Hazard Spotter (eksperimental, label jelas)
- Fitur demo: unggah foto area kerja → AI menandai potensi bahaya +
  saran pengendalian hierarki.
- Kenapa dilirik: wow factor tertinggi; membedakan dari semua pelamar HSE lain.
- Risiko: akurasi AI tidak boleh diklaim sebagai penilaian resmi —
  wajib label "demo eksperimental, bukan pengganti inspeksi AK3U".
- Sinyal fullstack: integrasi AI vision, API, UX hasil analisis.
- Kesulitan: M–L.

## Urutan bangun yang disarankan
1. Kalkulator Rekayasa K3 (S) — tayang cepat, bukti sipil+K3.
2. Near-Miss QR + CAPA (M) — dampak budaya K3 terbesar.
3. LOTO Digital (M) — bukti keseriusan risiko fatal.
4. SMK3 Self-Assessment (M) — bukti penguasaan regulasi.
5. Investigation Wizard / AI Hazard Spotter — sesuai energi.

## Format tampil di porto
Seksi baru "Prototipe Tools HSE": kartu per prototipe berisi demo interaktif
tertanam (sandbox tanpa login, data contoh), studi kasus mini
(masalah → solusi → dasar regulasi → stack), dan tautan versi penuh bila ada.
K3Tools tetap jadi produk flagship; prototipe menunjukkan keluasan.
