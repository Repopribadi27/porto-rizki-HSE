import sys
sys.path.insert(0, '/home/hatch/workspace/custom-skills/word_docx_writing')
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
import docx_kit as kit

doc = Document()
sec = doc.sections[0]
sec.page_width = Cm(21.0); sec.page_height = Cm(29.7)
sec.top_margin = Cm(2.5); sec.bottom_margin = Cm(2.5)
sec.left_margin = Cm(2.5); sec.right_margin = Cm(2.5)
kit.setup_styles_editorial(doc)
kit.header_footer_editorial(doc, "Tema & Prompt Prototipe Tools HSE",
                            "Tema UI/UX dan Prompt Prototipe Tools HSE")
doc.core_properties.title = "Tema UI/UX dan Prompt Prototipe Tools HSE"
doc.core_properties.author = "Ahmad Rizki Syah Putra"

kit.cover_editorial(
    doc,
    "Portofolio HSE · Panduan Desain Prototipe",
    "Tema UI/UX &\nPrompt Prototipe\nTools HSE",
    "Isi setiap tools, tema tampilan yang berbeda-beda untuk tiap tools, "
    "dan prompt siap pakai yang kompleks dan detail — semuanya tetap dalam keluarga "
    "warna Velvet Bordeaux website rizkisyah.my.id.",
    [("Disusun untuk", "Ahmad Rizki Syah Putra, S.T."),
     ("Palet induk", "Velvet Bordeaux — #F6ECEE · #D5A7B1 · #7E3546 · #2A0E16"),
     ("Jumlah tools", "6 prototipe, 6 tema berbeda"),
     ("Tanggal", "12 Desember 2026")],
    "Dokumen ini adalah panduan desain dan prompt pengerjaan. Tampilan dan "
    "layout akhir dibangun sendiri oleh pemilik portofolio; dokumen ini "
    "menyediakan isi, tema, dan prompt-nya.")

kit.toc_plain(doc, [
    (1, "1  Aturan Warna: Satu Keluarga Velvet Bordeaux", "3"),
    (1, "2  Peta Tema: Enam Tools, Enam Karakter", "3"),
    (1, "3  Near-Miss QR + CAPA — Tema “Papan Sinyal Budaya”", "4"),
    (1, "4  LOTO Digital — Tema “Industrial Lockout”", "5"),
    (1, "5  Kalkulator Rekayasa K3 — Tema “Engineering Instrument”", "6"),
    (1, "6  SMK3 Self-Assessment — Tema “Audit Dossier”", "7"),
    (1, "7  Investigation Wizard — Tema “Case File Forensik”", "8"),
    (1, "8  AI Hazard Spotter — Tema “Vision Scan”", "9"),
    (1, "9  Cara Memakai Prompt Ini", "10"),
])


def h1(t): doc.add_paragraph(t, style="Heading 1")
def h2(t): doc.add_paragraph(t, style="Heading 2")


def p(text):
    par = doc.add_paragraph()
    par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    for marker in ("Isi tools. ", "Tema UI/UX. ", "Mengapa tema ini cocok. "):
        if text.startswith(marker):
            r = par.add_run(marker); r.bold = True
            text = text[len(marker):]
            text = text[0].upper() + text[1:]
            break
    par.add_run(text)
    return par


def bullets(items):
    for it in items:
        par = doc.add_paragraph(style="List Bullet")
        par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        if isinstance(it, tuple):
            r = par.add_run(it[0]); r.bold = True
            par.add_run(it[1])
        else:
            par.add_run(it)


def prompt_block(title, text):
    par = doc.add_paragraph()
    par.paragraph_format.space_before = Pt(10)
    par.paragraph_format.space_after = Pt(4)
    par.paragraph_format.keep_with_next = True
    r = par.add_run(title)
    r.bold = True
    r.font.size = Pt(10.5)
    for line in text.strip().split("\n"):
        q = doc.add_paragraph()
        q.paragraph_format.left_indent = Cm(0.6)
        q.paragraph_format.space_after = Pt(2)
        q.paragraph_format.line_spacing = 1.25
        r = q.add_run(line)
        r.font.name = "Consolas"
        r.font.size = Pt(9)


h1("1  Aturan Warna: Satu Keluarga Velvet Bordeaux")
p("Seluruh prototipe memakai keluarga warna yang sama dengan website "
  "portofolio agar terasa satu kesatuan merek: porcelain rose #F6ECEE "
  "sebagai tinta terang, muted rose #D5A7B1 sebagai aksen, burgundy "
  "#7E3546 sebagai warna utama, dan bordeaux pekat #2A0E16 sebagai "
  "dasar gelap, dengan turunan permukaan #1B070D dan #59202F. Yang "
  "berbeda antar-tools bukanlah palet induknya, melainkan karakter "
  "pemakaiannya: proporsi terang-gelap, satu warna sinyal khas per "
  "tools, tipografi, bentuk komponen, dan bahasa geraknya. Dengan cara "
  "ini keenam prototipe terasa berbeda-beda karakternya, tetapi siapa "
  "pun yang melihatnya tahu mereka berasal dari portofolio yang sama.")
bullets([
    ("Warna sinyal per tools ", "hanya satu, dipakai hemat untuk status "
     "dan penekanan: amber sinyal, kuning lockout, hijau ukur, perunggu "
     "audit, merah benang, dan rose pindai."),
    ("Tipografi dasar ", "tetap keluarga yang sama: serif display untuk "
     "judul, sans untuk isi, mono untuk data dan label teknis. Proporsi "
     "pemakaiannya yang dibedakan per tema."),
    ("Bentuk ", "mengikuti karakter tools: tiket, tag fisik, alat ukur, "
     "berkas dokumen, papan kasus, dan HUD pemindaian — bukan kartu "
     "membulat seragam."),
])

h1("2  Peta Tema: Enam Tools, Enam Karakter")
kit.caption_editorial(doc, "Tabel 1", "Peta tema UI/UX keenam prototipe")
kit.plain_table(doc,
    ["Tools", "Tema", "Warna Sinyal", "Karakter Bentuk"],
    [["Near-Miss QR + CAPA", "Papan Sinyal Budaya", "Amber #E8A33D",
      "Tiket laporan, peta area"],
     ["LOTO Digital", "Industrial Lockout", "Kuning #F2C230",
      "Tag fisik, garis peringatan"],
     ["Kalkulator Rekayasa", "Engineering Instrument", "Hijau ukur #3FA37C",
      "Gauge, skala ukur, angka besar"],
     ["SMK3 Self-Assessment", "Audit Dossier", "Perunggu #B08A6A",
      "Berkas resmi, stempel skor"],
     ["Investigation Wizard", "Case File Forensik", "Merah benang #C0392B",
      "Papan kasus, pohon sebab"],
     ["AI Hazard Spotter", "Vision Scan", "Rose pindai #E8939C",
      "Bounding box, sudut HUD"]],
    [4.2, 4.2, 3.4, 4.2],
    aligns=["left", "left", "left", "left"])

# ---------- 3 Near-Miss ----------
h1("3  Near-Miss QR + CAPA — Tema “Papan Sinyal Budaya”")
p("Isi tools. Formulir laporan observasi dan near miss via QR per area "
  "kerja (anonim, unggah foto), papan triage petugas K3 dengan matriks "
  "risiko 5×5, penugasan CAPA bertenggat, status laporan sampai "
  "tertutup, dan dasbor tren leading indicator per area dan kategori.")
p("Tema UI/UX. Papan sinyal ruang kendali budaya keselamatan: latar "
  "bordeaux pekat, kartu laporan berbentuk tiket dengan perforasi dan "
  "nomor seri mono, peta area sederhana berbentuk grid yang menyala "
  "amber pada area dengan laporan terbanyak, dan garis waktu status "
  "laporan seperti jalur sinyal. Amber #E8A33D hanya muncul untuk "
  "laporan baru dan risiko tinggi. Tipografi sans tegas dengan label "
  "mono kecil; gerak berupa denyut halus pada sinyal baru, bukan animasi "
  "dekoratif.")
p("Mengapa tema ini cocok. Near miss adalah sinyal lemah yang harus "
  "ditangkap sebelum menjadi kecelakaan; bahasa visual papan sinyal "
  "membuat konsep leading indicator terasa harfiah — laporan adalah "
  "sinyal, dasbor adalah penerimanya.")
prompt_block("Prompt siap pakai — Near-Miss QR + CAPA", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "Near-Miss & Safety Observation" sebagai demo
portofolio interaktif satu halaman, tanpa login, tanpa backend.
Hasil akhir harus terasa seperti produk nyata yang siap dipakai
perusahaan, bukan mockup statis: semua tombol berfungsi, semua
data berubah konsisten antar-panel.

STACK & BATASAN
- React + Tailwind CSS. State lokal (useState/useReducer), tanpa
  library UI berat. Ikon: SVG inline gaya garis 1.5px.
- Bahasa antarmuka: Bahasa Indonesia. Angka format Indonesia
  (koma desimal). Tanggal format "12 Des 2026".
- Hormati prefers-reduced-motion: matikan animasi denyut dan
  transisi masuk, ganti dengan perubahan seketika.

TEMA: "Papan Sinyal Budaya" — ruang kendali budaya keselamatan.
Near miss adalah sinyal lemah; antarmuka memperlakukan setiap
laporan sebagai sinyal yang masuk, ditriage, dan ditutup.
DESIGN TOKENS (keluarga Velvet Bordeaux, jangan keluar dari ini):
--bg:#1B070D; --panel:#2A0E16; --surface:#3D1424;
--surface-2:#59202F; --line:rgba(213,167,177,.18);
--rose:#D5A7B1; --ink:#F6ECEE; --muted:#C9A7AE;
--signal:#E8A33D (amber, HANYA laporan baru + risiko tinggi);
--ok:#3FA37C; --danger:#E05A5A; radius tiket 10px, panel 12px.
TIPOGRAFI: judul serif display (Fraunces), isi sans (Inter),
label/nomor seri/waktu mono (JetBrains Mono) huruf kecil berjarak
0.08em. Skala: judul 28/24, subjudul 16, isi 14, label 11.
BENTUK KHAS: kartu laporan seperti tiket — tepi kiri perforasi
(lubang-lubang kecil + garis putus-putus vertikal), nomor seri
mono "NM-2026-014", stempel status miring -4 derajat pada tiket
tertutup. Peta area: grid 4x3 sel persegi, intensitas amber
sebanding jumlah laporan aktif. Status: garis waktu horizontal
4 simpul (Baru, Ditriage, Perbaikan, Tertutup) dengan simpul
aktif menyala rose, simpul selesai hijau.

LAYOUT
- Desktop >=1024px: header ringkas (judul, jam sinyal terakhir,
  indikator "sinyal masuk hari ini"), lalu grid 3 kolom
  360px | 1fr | 320px, gap 16px, maks lebar 1440px.
- Tablet 640-1023px: 2 kolom, dasbor pindah ke bawah papan tiket.
- Ponsel <640px: satu kolom urutan: ringkasan sinyal, formulir,
  papan tiket, dasbor. Navigasi bawah tetap (Lapor, Papan,
  Dasbor) dengan target sentuh min 48px. Tidak ada scroll
  horizontal; teks tidak terpotong.

FITUR & INTERAKSI (semua harus berfungsi)
1. FORMULIR LAPOR: pilihan jenis (Kondisi Tidak Aman / Tindakan
   Tidak Aman / Near Miss) sebagai segmented control; pemilih
   area (12 area pabrik/konstruksi); deskripsi maks 280 karakter
   dengan penghitung; unggah foto dengan pratinjau dan tombol
   hapus; sakelar "Lapor anonim" (menyembunyikan kolom nama);
   validasi: jenis, area, deskripsi wajib — pesan galat di bawah
   kolom, bukan alert. Kirim -> tiket baru muncul di urutan
   teratas papan dengan animasi masuk 240ms, denyut amber 2 kali,
   toast "Sinyal NM-2026-015 diterima", formulir ter-reset.
2. PAPAN TIKET: filter status (Semua/Baru/Ditriage/Perbaikan/
   Tertutup) + filter area + pencarian teks; urutkan terbaru
   atau risiko tertinggi. Tiap tiket: nomor seri, jenis, area,
   ringkasan 2 baris, lencana risiko (Rendah/Sedang/Tinggi/
   Ekstrem berwarna), umur laporan ("2 jam lalu"), garis waktu
   status mini. Klik tiket -> panel detail (drawer kanan di
   desktop, layar penuh di ponsel).
3. DETAIL & TRIAGE: foto besar, deskripsi penuh, matriks risiko
   5x5 interaktif (sumbu Kemungkinan 1-5 x Keparahan 1-5, sel
   berwarna hijau-kuning-amber-merah; klik sel menetapkan skor
   dan kategori risiko otomatis); formulir CAPA: tindakan,
   penanggung jawab (daftar nama), tenggat (date picker);
   tombol transisi status sesuai alur (Triage -> Tugaskan CAPA
   -> Tandai Perbaikan Selesai -> Verifikasi & Tutup); riwayat
   perubahan status dengan waktu. Tiket risiko Ekstrem tidak
   bisa ditutup tanpa CAPA terisi — tampilkan alasannya.
4. DASBOR SINYAL: kartu KPI (laporan bulan ini, % tertutup,
   rata-rata hari penutupan, CAPA lewat tenggat berwarna merah);
   grafik batang tren 6 bulan (SVG, batang bulan berjalan amber);
   peta grid area dengan legenda; daftar 3 area tersibuk.
   Semua angka dihitung dari data tiket yang sama — mengirim
   laporan baru langsung mengubah KPI dan peta.

DATA CONTOH (realistis, konteks Indonesia)
12 area: Gudang Bahan, Area Pengelasan, Boiler, Tangki Timbun,
Area Pengemasan, Bengkel, Area Loading, Ruang Panel Listrik,
Jalur Forklift, Area Ketinggian, Laboratorium, Parkir Truk.
8 laporan awal beragam status dan risiko, mis: genangan oli di
Jalur Forklift, kabel terkelupas di Ruang Panel, pekerja tanpa
harness di Area Ketinggian, tumpukan karung miring di Gudang.
Nama penanggung jawab Indonesia; tenggat relatif terhadap hari ini.

AKSESIBILITAS & KUALITAS
Kontras teks min 4.5:1; fokus keyboard terlihat (outline rose
2px); semua kontrol berlabel aria; matriks risiko dapat dioperasikan
keyboard (panah + Enter); status tidak hanya dibedakan warna
(ada teks label). Target sentuh min 44px.
LARANGAN: gradien ungu-biru, kartu membulat seragam, emoji
sebagai ikon, bayangan tebal generik, teks Lorem ipsum,
tombol mati tanpa fungsi.
KRITERIA SELESAI: kirim laporan -> tiket + KPI + peta berubah;
triage mengubah kategori risiko; alur status sampai tertutup
berjalan; filter dan pencarian benar; tampilan rapi di 360px
dan 1440px tanpa overflow.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: tiket laporan harus benar-benar terasa
  tiket (perforasi, nomor seri, stempel), peta grid area harus
  terbaca sebagai peta sinyal — bukan kartu KPI generik berikon
  melayang dan bukan grafik batang bawaan library tanpa gaya.
""")

# ---------- 4 LOTO ----------
h1("4  LOTO Digital — Tema “Industrial Lockout”")
p("Isi tools. Register peralatan dan sumber energinya, izin isolasi, "
  "checklist isolasi terpandu per titik energi, QR lock/tag, verifikasi "
  "nol energi dengan foto, pelepasan isolasi berurutan, audit trail, dan "
  "dasbor isolasi aktif atau melewati batas waktu.")
p("Tema UI/UX. Bahasa visual perangkat lockout fisik: kuning "
  "keselamatan #F2C230 sebagai warna sinyal di atas bordeaux pekat, "
  "garis peringatan diagonal tipis pada header status, kartu titik "
  "isolasi berbentuk tag gantung dengan lubang gembok, ikon sumber "
  "energi yang tegas, dan tipografi mono dominan seperti label "
  "peralatan industri. Status nol energi ditandai segel hijau besar. "
  "Gerak mekanis dan pasti: checklist tercentang dengan bunyi visual "
  "yang tegas, tanpa kelembutan berlebihan.")
p("Mengapa tema ini cocok. LOTO adalah prosedur fisik yang keras dan "
  "tidak mengenal kompromi; tampilan yang meniru tag dan gembok "
  "aslinya membuat keseriusan itu langsung terbaca, sekaligus "
  "membedakannya dari tools lain yang lebih lunak.")
prompt_block("Prompt siap pakai — LOTO Digital", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "LOTO Digital — Energy Isolation Planner" sebagai
demo portofolio interaktif satu halaman, tanpa login, tanpa
backend. Ini alat keselamatan kritis: antarmuka harus terasa
keras, pasti, dan tidak mengenal ambigu — setiap status terbaca
dalam 1 detik, setiap tindakan tercatat di audit trail.

STACK & BATASAN
- React + Tailwind CSS, state lokal. Ikon SVG garis tegas 2px.
- Bahasa Indonesia; waktu format 24 jam "14.32 WIB".
- prefers-reduced-motion: tanpa animasi geser, perubahan seketika.

TEMA: "Industrial Lockout" — meniru perangkat lockout fisik:
tag gantung, gembok, strip peringatan.
DESIGN TOKENS (keluarga Velvet Bordeaux):
--bg:#160509; --panel:#2A0E16; --surface:#3D1424;
--line:rgba(213,167,177,.2); --rose:#D5A7B1; --ink:#F6ECEE;
--muted:#C9A7AE; --lock:#F2C230 (kuning lockout, warna sinyal);
--zero:#3FA37C (nol energi); --danger:#E05A5A.
Strip peringatan: diagonal 45 derajat kuning/bordeaux, tinggi
8px, hanya di header status isolasi aktif dan tepi kartu overdue.
TIPOGRAFI: mono dominan (label, nomor tag, status, waktu), sans
tegas untuk isi, serif display hanya judul utama. Huruf kapital
berjarak untuk label status.
BENTUK KHAS: kartu titik isolasi seperti tag gantung — sudut
atas berlubang (lingkaran kecil bergaris), lubang gembok; tombol
utama seperti sakelar industri (tepi tegas radius 6px, bayangan
bawah keras 2px); segel "NOL ENERGI TERVERIFIKASI" lingkaran
hijau bergaris ganda muncul saat semua titik selesai.

LAYOUT
- Desktop: kolom kiri daftar peralatan 320px, tengah detail
  peralatan + checklist, kanan audit trail 340px.
- Ponsel: tumpuk vertikal; checklist menjadi fokus utama dengan
  tombol langkah besar di bawah layar (sticky), target sentuh
  min 56px karena dipakai dengan sarung tangan. Tanpa scroll
  horizontal.

MODEL DATA
Peralatan: id, nama, kode, lokasi, status (Beroperasi /
Terisolasi / Perawatan), sumberEnergi[].
SumberEnergi: jenis (Listrik/Pneumatik/Hidrolik/Mekanik/
Gravitasi/Termal), titikIsolasi, caraIsolasi, caraVerifikasi.
SesiIsolasi: peralatan, petugas, mulai, batasWaktu, langkah[]
(status per titik), fotoVerifikasi, auditLog[].

FITUR & INTERAKSI
1. DAFTAR PERALATAN: kartu per peralatan dengan lencana status
   berwarna + teks; peralatan terisolasi menampilkan sisa waktu
   dan nama petugas; yang melewati batas waktu berstrip
   peringatan dan berdenyut merah halus. Filter status di atas.
2. DETAIL PERALATAN: skema sederhana peralatan (SVG garis),
   tabel sumber energi: jenis, titik isolasi, cara isolasi,
   cara verifikasi nol energi. Tombol "Mulai Isolasi" (nonaktif
   bila sudah terisolasi, dengan alasan tertulis).
3. CHECKLIST ISOLASI TERPANDU: langkah satu per satu, tidak
   bisa melompat; tiap langkah: instruksi tegas ("Matikan MCCB
   Panel P-3, pasang gembok LOTO-07"), tombol "Sudah Diisolasi"
   besar, lalu unggah foto verifikasi (pratinjau), lalu QR tag
   dihasilkan (gambar QR contoh) dengan nomor tag mono.
   Kemajuan: bilah langkah "Titik 2 dari 4". Langkah terakhir:
   verifikasi nol energi (coba start, ukur tegangan, buang
   tekanan sisa) -> segel NOL ENERGI muncul, status peralatan
   berubah Terisolasi, audit trail bertambah.
4. PELEPASAN ISOLASI: urutan terbalik otomatis dari langkah
   isolasi; tiap titik dilepas dengan konfirmasi "area bersih
   dari personel" sebelum titik terakhir; selesai -> status
   Beroperasi, sesi masuk riwayat.
5. GROUP LOCKOUT (tampilan): daftar pekerja yang memasang
   gembok pribadi pada hasp; isolasi tidak bisa dilepas selama
   masih ada gembok pribadi — tombol nonaktif dengan penjelasan.
6. AUDIT TRAIL: tabel waktu, petugas, tindakan, peralatan;
   entri baru masuk di atas dengan penanda kuning sesaat.
7. DASBOR RINGKAS: isolasi aktif, overdue, rata-rata durasi
   isolasi minggu ini.

DATA CONTOH
4 peralatan: Pompa Transfer P-101 (listrik + gravitasi fluida),
Kompresor Udara K-02 (listrik + pneumatik), Conveyor Pengemasan
CV-05 (listrik + mekanik), Boiler B-01 (listrik + termal +
tekanan uap). Satu sudah terisolasi sejak 3 jam lalu, satu
overdue 45 menit. Nama petugas Indonesia, nomor gembok LOTO-01
s.d. LOTO-12.
AKSESIBILITAS: status selalu teks + warna; fokus keyboard jelas;
kontras min 4.5:1; tombol langkah besar dan berjarak.
LARANGAN: gradien ungu-biru, sudut membulat besar, emoji ikon,
tombol mati, langkah yang bisa dilewati tanpa verifikasi.
KRITERIA SELESAI: isolasi penuh 4 titik sampai segel nol energi;
pelepasan urutan terbalik; audit trail mencatat semua; overdue
terlihat jelas; rapi di 360px dan 1440px.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: tag isolasi harus terasa benda fisik (lubang
  gantung, strip peringatan hemat), bukan kartu dashboard biasa
  berwarna kuning; segel nol energi adalah momen puncaknya,
  jangan diganti toast generik.
""")

# ---------- 5 Kalkulator ----------
h1("5  Kalkulator Rekayasa K3 — Tema “Engineering Instrument”")
p("Isi tools. Empat kalkulator: Fall Clearance untuk kerja di "
  "ketinggian, Dosis Kebisingan terhadap NAB 85 dBA (Permenaker "
  "5/2018), Iklim Kerja ISBB/WBGT terhadap tabel ambang batas beban "
  "kerja, dan Ventilasi Ruang Terbatas (Permenaker 11/2023). Hasil "
  "real-time, status aman atau melebihi, penjelasan rumus dan dasar "
  "regulasi, serta tombol salin hasil.")
p("Tema UI/UX. Alat ukur rekayasa presisi: angka hasil sangat besar "
  "dengan tabular numerals, skala ukur dan tanda centang penggaris di "
  "tepi panel, gauge setengah lingkaran untuk dosis kebisingan, skema "
  "garis sederhana untuk jarak jatuh, dan hijau ukur #3FA37C sebagai "
  "warna sinyal status aman yang berubah amber lalu merah saat "
  "melebihi batas. Latar bordeaux paling gelap di antara keenamnya "
  "agar angka menyala seperti layar instrumen. Slider dan masukan "
  "angka terasa seperti kenop alat ukur: presisi, berdetak halus.")
p("Mengapa tema ini cocok. Kalkulator adalah instrumen; memperlakukannya "
  "sebagai alat ukur — bukan formulir biasa — menegaskan identitas "
  "“HSE yang bisa menghitung” dan membuat hasil hitungan menjadi "
  "bintang tampilannya.")
prompt_block("Prompt siap pakai — Kalkulator Rekayasa K3", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "Kalkulator Rekayasa K3" sebagai demo portofolio
interaktif satu halaman, tanpa login. Ini instrumen ukur digital:
angka hasil adalah bintangnya, masukan terasa seperti kenop alat
ukur, dan setiap hasil disertai dasar regulasi yang jujur.

STACK & BATASAN
- React + Tailwind CSS, state lokal, perhitungan murni di klien.
- Bahasa Indonesia, koma desimal, satuan selalu tampil.
- prefers-reduced-motion: jarum gauge dan angka berubah tanpa
  animasi.

TEMA: "Engineering Instrument" — alat ukur rekayasa presisi.
DESIGN TOKENS (keluarga Velvet Bordeaux, paling gelap):
--bg:#120408; --panel:#200A12; --surface:#2A0E16;
--tick:rgba(213,167,177,.28); --rose:#D5A7B1; --ink:#F6ECEE;
--muted:#C9A7AE; --ok:#3FA37C; --warn:#E8A33D; --danger:#E05A5A.
TIPOGRAFI: angka hasil 56-72px mono tabular-nums (tidak
melompat saat berubah); label teknis mono 11px kapital berjarak;
judul serif display; penjelasan sans 14px.
BENTUK KHAS: tepi panel berskala penggaris (tick marks CSS/SVG
di sisi kiri dan atas), gauge setengah lingkaran SVG dengan
jarum, skema garis vektor untuk jarak jatuh, slider dengan
detik skala dan angka di kedua ujung, status sebagai lampu
indikator lingkaran + teks.

LAYOUT
Tab empat kalkulator di atas (dapat digeser horizontal di
ponsel). Desktop: dua kolom — kiri masukan, kanan hasil besar +
visual + status; penjelasan rumus dan regulasi di bawah hasil.
Ponsel: hasil besar sticky di atas saat menggulir masukan,
sehingga perubahan selalu terlihat. Maks lebar 1200px.

EMPAT KALKULATOR (rumus wajib benar)
1. FALL CLEARANCE: masukan panjang lanyard (m), perpanjangan
   peredam kejut (m), tinggi pekerja (m), margin keselamatan
   (m), ketinggian titik tambat dari lantai (m). Hasil: jarak
   bebas jatuh minimum = lanyard + peredam + tinggi pekerja +
   margin; sisa ruang = ketinggian tambat - kebutuhan; status
   Aman / Pas / Tidak Aman. Visual: skema garis vertikal
   berskala dengan segmen berwarna per komponen dan garis lantai.
2. DOSIS KEBISINGAN: daftar segmen (tingkat dBA, durasi jam)
   dapat ditambah/dihapus, maks 6 segmen. Dosis % = jumlah
   (durasi / T) x 100, T = 8 / 2^((L-85)/3) jam (aturan tukar
   3 dB, NAB 85 dBA 8 jam, Permenaker 5/2018). TWA 8 jam
   ditampilkan. Gauge 0-200% dengan zona hijau <85%, amber
   85-100%, merah >100%. Rekomendasi teks berubah mengikuti
   status (rotasi kerja, pelindung telinga, rekayasa sumber).
3. IKLIM KERJA ISBB: masukan suhu basah alami, suhu bola, suhu
   kering (sakelar dalam/luar ruangan mengubah rumus: dalam =
   0,7 basah + 0,3 bola; luar = 0,7 basah + 0,2 bola + 0,1
   kering), beban kerja (Ringan/Sedang/Berat), porsi kerja
   (75-100%, 50-75%, 25-50%, 0-25%). Hasil ISBB, NAB dari tabel
   Permenaker 5/2018, selisih, status, dan rekomendasi pola
   kerja-istirahat. Tabel NAB kecil ditampilkan dengan sel aktif
   tersorot.
4. VENTILASI RUANG TERBATAS: volume ruang (m3), target
   pertukaran udara ACH atau debit blower (m3/menit) — dua mode
   saling menghitung. Hasil: debit dibutuhkan, waktu satu
   pertukaran, perkiraan waktu pembersihan 5 pertukaran.
   Catatan: pendamping prosedur izin masuk, bukan pengganti
   pengukuran gas (Permenaker 11/2023).

FITUR BERSAMA
Hasil real-time tanpa tombol hitung; validasi rentang masukan
dengan pesan halus; tombol "Salin Hasil" menyalin ringkasan teks
rapi (nama kalkulator, masukan, hasil, status, dasar regulasi)
ke clipboard dengan toast konfirmasi; tombol reset per
kalkulator; nilai contoh awal yang masuk akal dan berstatus
beragam (satu aman, satu melebihi) agar pengunjung langsung
melihat perbedaan.
AKSESIBILITAS: slider berlabel dan dapat dioperasikan keyboard
dengan nilai terbaca; status teks + warna; kontras min 4.5:1.
LARANGAN: gradien ungu-biru, angka melompat (wajib tabular),
emoji ikon, klaim berlebihan. Catatan kaki wajib: "Demo
portofolio — bukan pengganti penilaian dan pengukuran oleh
Ahli K3."
KRITERIA SELESAI: keempat rumus terverifikasi terhadap contoh
hitung manual; salin hasil bekerja; rapi 360px dan 1440px.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: angka hasil adalah bintangnya — bila angka
  tenggelam di antara kartu-kartu seragam, itu slop. Skala
  penggaris, gauge, dan skema garis harus presisi dan terbaca,
  bukan hiasan garis acak.
""")

# ---------- 6 SMK3 ----------
h1("6  SMK3 Self-Assessment — Tema “Audit Dossier”")
p("Isi tools. Penilaian mandiri kriteria SMK3 PP 50/2012 per tingkat "
  "(awal, transisi, lanjutan), penskoran otomatis per elemen dan "
  "total, radar chart capaian, daftar kesenjangan, catatan bukti, "
  "perbandingan antarperiode, dan ekspor laporan ringkas.")
p("Tema UI/UX. Berkas audit resmi di atas meja gelap: panel seperti "
  "lembar dokumen dengan garis rambut dan nomor kriteria mono, stempel "
  "skor melingkar perunggu #B08A6A yang muncul saat penilaian selesai, "
  "radar chart bergaris tipis seperti cap air, dan tabel kriteria "
  "booktabs tanpa isian warna. Serif paling dominan di antara keenam "
  "tools; gerak sangat minim dan bermartabat — dokumen tidak melompat.")
p("Mengapa tema ini cocok. SMK3 adalah dunia audit dan dokumen "
  "kepatuhan; bahasa berkas resmi membuat alat ini terasa dapat "
  "dipercaya manajemen dan auditor, bukan mainan dashboard.")
prompt_block("Prompt siap pakai — SMK3 Self-Assessment", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "SMK3 Self-Assessment PP 50/2012" sebagai demo
portofolio interaktif satu halaman, tanpa login. Alat ini harus
terasa seperti berkas audit resmi yang dapat dipercaya manajemen:
tenang, rapi, dan setiap skor dapat ditelusuri ke kriterianya.

STACK & BATASAN
- React + Tailwind CSS, state lokal. Radar chart SVG buatan
  sendiri (tanpa library chart berat).
- Bahasa Indonesia. Gaya cetak bersih untuk ekspor laporan.
- Gerak sangat minim; hormati prefers-reduced-motion.

TEMA: "Audit Dossier" — berkas audit resmi di meja gelap.
DESIGN TOKENS (keluarga Velvet Bordeaux):
--bg:#1B070D; --sheet:#2A0E16; --sheet-2:#33121F;
--line:rgba(213,167,177,.2); --rose:#D5A7B1; --ink:#F6ECEE;
--muted:#C9A7AE; --bronze:#B08A6A (stempel & penekanan);
--ok:#3FA37C; --partial:#E8A33D; --missing:#E05A5A.
TIPOGRAFI: serif dominan (Fraunces judul, serif teks untuk isi
kriteria), mono untuk nomor kriteria dan skor, sans hanya untuk
kontrol kecil. Tabel booktabs: garis atas-bawah tebal tipis,
tanpa garis vertikal, tanpa isian warna.
BENTUK KHAS: panel lembar dokumen dengan nomor halaman dan
kepala berkas ("Penilaian Mandiri SMK3 — PP 50/2012"), stempel
skor melingkar perunggu bergaris ganda yang berputar -6 derajat,
radar chart garis tipis seperti cap air di atas lembar hasil.

LAYOUT
Desktop: kolom kiri daftar elemen + progres (260px, sticky),
tengah lembar kuesioner, hasil tampil sebagai lembar tersendiri
setelah tombol "Lihat Hasil" atau panel kanan 360px bila layar
>=1280px. Ponsel: satu kolom, pemilih elemen horizontal di atas,
progres sticky. Maks lebar 1280px.

MODEL & ISI
Tingkat penilaian: Awal / Transisi / Lanjutan (mengubah jumlah
kriteria contoh dan label cakupan). Lima elemen contoh mengikuti
struktur PP 50/2012: 1) Pembangunan & Pemeliharaan Komitmen,
2) Pembuatan & Pendokumentasian Rencana K3, 3) Pengendalian
Perancangan & Peninjauan Kontrak, 4) Pengendalian Dokumen,
5) Pembelian & Pengendalian Produk. Tiap elemen 5 kriteria
bernomor (1.1, 1.2, dst.) ditulis realistis. Catatan jujur:
"Contoh kriteria untuk demo; penilaian resmi memakai daftar
kriteria PP 50/2012 secara utuh."

FITUR & INTERAKSI
1. KUESIONER: tiap kriteria pilihan Terpenuhi (1) / Sebagian
   (0,5) / Belum (0) sebagai segmented control berlabel teks,
   kolom catatan bukti opsional yang dapat dibuka-tutup.
   Progres per elemen dan total (persen terjawab) selalu
   terlihat; kriteria belum dijawab ditandai titik perunggu.
2. PENSKORAN: skor elemen = rata-rata kriteria elemen; skor
   total = rata-rata seluruh kriteria; kategori kesiapan:
   <60% "Perlu Pembenahan Mendasar", 60-84% "Berkembang",
   >=85% "Siap Audit". Skor berubah langsung saat jawaban diubah.
3. HASIL: stempel skor total melingkar, radar chart 5 sumbu
   capaian elemen dengan garis target 85%, tabel skor per elemen
   booktabs, daftar kesenjangan (kriteria Belum lalu Sebagian)
   terurut per elemen dengan catatan buktinya, rekomendasi
   prioritas 3 langkah berdasarkan elemen terlemah.
4. EKSPOR: tombol "Cetak Laporan" memakai gaya cetak: lembar
   putih, tinta hitam, kepala berkas, skor, tabel elemen,
   daftar kesenjangan — tanpa elemen navigasi.
5. DATA CONTOH AWAL: perusahaan manufaktur fiktif, sekitar 60%
   kriteria terisi campuran agar hasil langsung bermakna; tombol
   "Kosongkan" dan "Isi Contoh" untuk mencoba dari nol.
AKSESIBILITAS: pilihan jawaban radio sungguhan berlabel; radar
chart disertai tabel data yang sama; kontras min 4.5:1; fokus
keyboard terlihat.
LARANGAN: gradien ungu-biru, kartu membulat seragam, emoji
ikon, mengklaim sebagai audit resmi atau sertifikasi.
KRITERIA SELESAI: ubah jawaban -> skor, radar, kesenjangan
berubah konsisten; cetak rapi satu-dua halaman; rapi 360px dan
1440px tanpa overflow.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: lembar berkas harus terasa dokumen resmi
  (kepala berkas, nomor kriteria, booktabs, stempel perunggu),
  bukan dashboard SaaS generik dengan kartu skor warna-warni.
""")

# ---------- 7 Investigation ----------
h1("7  Investigation Wizard — Tema “Case File Forensik”")
p("Isi tools. Kronologi kejadian, penggalian 5 Why dalam pohon "
  "interaktif, pemetaan faktor penyebab ke fishbone enam kategori yang "
  "tergambar otomatis, perumusan CAPA bertenggat, lampiran foto, dan "
  "ekspor laporan investigasi.")
p("Tema UI/UX. Papan kasus penyidik: kartu bukti seperti foto polaroid "
  "tegas bersudut kecil, pohon 5 Why yang dihubungkan garis merah "
  "benang #C0392B, fishbone besar sebagai pusat visual, penanda pin "
  "pada penyebab akar, dan garis waktu kronologi vertikal. Latar "
  "bordeaux seperti papan gabus gelap; mono untuk nomor kasus dan "
  "waktu kejadian. Gerak berupa garis yang tergambar saat hubungan "
  "sebab ditambahkan.")
p("Mengapa tema ini cocok. Investigasi adalah pekerjaan forensik; "
  "bahasa papan kasus membuat proses menggali akar masalah terasa "
  "hidup dan menunjukkan cara berpikir penyelidik, bukan pengisi "
  "formulir.")
prompt_block("Prompt siap pakai — Incident Investigation Wizard", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "Incident Investigation Wizard" sebagai demo
portofolio interaktif satu halaman, tanpa login. Alat ini
menunjukkan cara berpikir penyelidik: dari kronologi, menggali
akar dengan 5 Why, memetakan fishbone, sampai CAPA yang
tertutup. Semua langkah saling terhubung datanya.

STACK & BATASAN
- React + Tailwind CSS, state lokal. Pohon sebab dan fishbone
  digambar SVG buatan sendiri.
- Bahasa Indonesia. prefers-reduced-motion: garis hubungan
  tampil seketika tanpa animasi gambar.

TEMA: "Case File Forensik" — papan kasus penyidik.
DESIGN TOKENS (keluarga Velvet Bordeaux):
--board:#1E0A10; --card:#2A0E16; --card-2:#3D1424;
--line:rgba(213,167,177,.2); --rose:#D5A7B1; --ink:#F6ECEE;
--muted:#C9A7AE; --thread:#C0392B (benang merah hubungan sebab
& pin akar); --warn:#E8A33D; --ok:#3FA37C.
TIPOGRAFI: judul serif display, isi sans, nomor kasus/waktu/
label bukti mono ("BUKTI-03", "INV-2026-007").
BENTUK KHAS: kartu bukti bersudut kecil dengan label nomor dan
pin lingkaran di atasnya; garis benang merah menghubungkan
simpul pohon sebab; fishbone besar tulang punggung horizontal
dengan 6 tulang kategori; garis waktu kronologi vertikal
berpenanda jam.

LAYOUT
Header berkas kasus (nomor kasus, judul kejadian, status
investigasi, tim). Di bawahnya penanda 4 langkah wizard yang
dapat diklik bebas (bukan terkunci). Area kerja maks lebar
1280px. Pohon sebab dan fishbone dapat digeser horizontal di
ponsel dengan petunjuk geser; panel lain tumpuk vertikal.

ALUR & FITUR
1. KRONOLOGI: formulir kejadian (tanggal-jam, lokasi, pekerjaan
   saat kejadian, korban/saksi) + garis waktu peristiwa yang
   dapat ditambah, diubah urutannya naik-turun, dan dihapus;
   tiap peristiwa berjam dan berlabel bukti.
2. 5 WHY: pohon interaktif mulai dari simpul kejadian; tombol
   "+ Mengapa?" pada simpul menambah anak, "+ Cabang" menambah
   saudara; teks simpul dapat disunting di tempat; simpul dapat
   ditandai "Penyebab Akar" (pin merah + lencana) atau
   "Faktor Kontribusi"; kedalaman tampil sebagai label Why-1
   s.d. Why-5; hapus simpul meminta konfirmasi bila punya anak.
3. FISHBONE: enam kategori (Manusia, Mesin, Metode, Material,
   Lingkungan, Pengukuran); faktor dapat ditambah per kategori
   lewat klik tulang; diagram SVG tergambar ulang otomatis;
   faktor yang berasal dari penyebab akar diberi penanda merah
   dan dapat ditautkan dari langkah 2 (tombol "Petakan ke
   Fishbone" pada simpul akar).
4. CAPA & LAPORAN: tabel tindakan (tindakan, mengacu penyebab
   akar mana, penanggung jawab, tenggat, status); CAPA lewat
   tenggat berlabel amber/merah; ringkasan laporan: kronologi
   ringkas, penyebab akar, fishbone mini, tabel CAPA; tombol
   cetak laporan dengan gaya cetak bersih.
DATA CONTOH: kasus "Pekerja terpeleset di area pengemasan"
terisi sebagian: kronologi 5 peristiwa, pohon 5 Why dua cabang
sampai akar sistemik (jadwal pembersihan tidak mengikuti pola
tumpahan + tidak ada penanda area basah), fishbone terisi 8
faktor, 3 CAPA. Pengunjung dapat melanjutkan atau mengosongkan.
AKSESIBILITAS: simpul pohon dapat difokus dan disunting via
keyboard; fishbone disertai daftar teks per kategori; status
teks + warna; kontras min 4.5:1.
LARANGAN: gradien ungu-biru, emoji ikon, menyalahkan pekerja
sebagai akar tunggal pada data contoh, tombol mati.
KRITERIA SELESAI: tambah cabang Why dan tandai akar -> fishbone
dan pilihan CAPA ikut berubah; cetak laporan rapi; rapi 360px
dan 1440px.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: benang merah, pin, dan kartu bukti harus
  benar-benar menghubungkan sebab-akibat secara visual; pohon
  dan fishbone yang hanya berupa kotak-kotak generik tanpa
  garis hubungan yang jelas dianggap slop.
""")

# ---------- 8 AI Spotter ----------
h1("8  AI Hazard Spotter — Tema “Vision Scan”")
p("Isi tools. Unggah foto area kerja atau pilih foto contoh, deteksi "
  "potensi bahaya oleh AI vision, anotasi penanda pada foto, daftar "
  "temuan dengan tingkat keyakinan, saran pengendalian berhierarki "
  "lima tingkat, dan label eksperimental yang jelas.")
p("Tema UI/UX. Antarmuka pemindaian visi komputer: foto memenuhi "
  "layar, sudut HUD membingkai area pindai, garis pindai rose "
  "#E8939C menyapu foto saat analisis berjalan, bounding box berlabel "
  "mono muncul satu per satu pada temuan, dan panel temuan di sisi "
  "kanan seperti hasil bacaan sensor. Ini satu-satunya tools yang "
  "boleh terasa futuristik — tetapi tetap dalam keluarga bordeaux, "
  "bukan biru neon generik.")
p("Mengapa tema ini cocok. Produknya sendiri adalah teknologi "
  "pemindaian; HUD dan bounding box adalah bahasa jujur dari cara "
  "kerja AI vision, sehingga wow factor-nya datang dari substansi, "
  "bukan hiasan.")
prompt_block("Prompt siap pakai — AI Hazard Spotter", """
PERAN & TUJUAN
Kamu adalah senior product designer + frontend engineer. Bangun
prototipe web "AI Hazard Spotter" sebagai demo portofolio
interaktif satu halaman, tanpa login. Ini demo eksperimental:
deteksi disimulasikan dari data contoh yang ditanam pada foto
contoh. Label "Demo eksperimental — hasil deteksi bukan
pengganti inspeksi dan penilaian risiko oleh Ahli K3" wajib
terlihat tanpa perlu menggulir.

STACK & BATASAN
- React + Tailwind CSS, state lokal. Foto contoh: gunakan
  gambar area kerja bebas pakai atau ilustrasi SVG area pabrik
  bila foto tidak tersedia; koordinat bounding box dalam persen
  agar responsif.
- Bahasa Indonesia. prefers-reduced-motion: tanpa garis pindai
  menyapu dan tanpa kedip HUD; hasil tampil seketika.

TEMA: "Vision Scan" — antarmuka pemindaian visi komputer, tetap
dalam keluarga bordeaux (bukan biru neon generik).
DESIGN TOKENS:
--bg:#14060B; --panel:#2A0E16; --surface:#3D1424;
--line:rgba(213,167,177,.22); --rose:#D5A7B1; --ink:#F6ECEE;
--muted:#C9A7AE; --scan:#E8939C (rose pindai);
--warn:#E8A33D; --danger:#E05A5A; --ok:#3FA37C.
TIPOGRAFI: label deteksi dan data mono 11px kapital; judul serif
display; isi sans.
BENTUK KHAS: foto besar dibingkai sudut HUD di empat penjuru
(garis siku rose), garis pindai horizontal berpendar menyapu
atas-bawah saat menganalisis, bounding box bergaris 2px dengan
label mono di sudut kiri atas kotak (nama bahaya + keyakinan %),
panel temuan seperti bacaan sensor dengan bilah keyakinan.

LAYOUT
Desktop: foto 2/3 kiri, panel temuan 1/3 kanan; di atas foto
pemilih 3 foto contoh + unggah. Ponsel: foto di atas (rasio
4:3), panel temuan di bawah; bounding box tetap proporsional.
Maks lebar 1280px.

FITUR & INTERAKSI
1. SUMBER FOTO: 3 foto contoh (area pengelasan, gudang, area
   ketinggian) masing-masing dengan 4-5 bahaya tertanam dan
   koordinat kotak; tombol unggah foto sendiri menampilkan
   pratinjau dan pesan jujur bahwa deteksi unggahan adalah
   simulasi contoh.
2. PEMINDAIAN: tombol "Pindai Bahaya" -> garis pindai menyapu
   1,5 detik dengan teks status berganti ("Menganalisis area...",
   "Mendeteksi APD...", "Memetakan bahaya..."), lalu bounding
   box muncul satu per satu berjeda 180ms, panel temuan terisi
   seirama. Tombol berubah menjadi "Pindai Ulang".
3. TEMUAN: kartu per bahaya — nama, kategori (APD, Ketinggian,
   Listrik, Housekeeping, Mekanik), tingkat risiko
   (Tinggi/Sedang/Rendah berwarna + teks), bilah keyakinan %,
   penjelasan satu kalimat mengapa berbahaya, dan saran
   pengendalian mengikuti hierarki lima tingkat (sebutkan
   tingkatnya: Eliminasi/Substitusi/Rekayasa Teknik/
   Administratif/APD). Klik kartu menyorot kotaknya (kotak lain
   meredup); klik kotak menggulir ke kartunya. Sakelar
   "Tampilkan/Sembunyikan Kotak".
4. RINGKASAN: jumlah temuan per tingkat risiko, skor kondisi
   area sederhana, tombol "Jadikan Draf Laporan Observasi"
   yang menyalin ringkasan temuan ke clipboard dengan toast.
5. UMPAN BALIK: tiap temuan tombol "Tepat" / "Tidak Tepat"
   yang tercatat dan mengubah penanda kartu — menunjukkan
   kesadaran bahwa AI bisa salah.
AKSESIBILITAS: daftar temuan adalah sumber utama (kotak hanya
pelengkap visual) dan dapat dioperasikan keyboard; risiko teks
+ warna; kontras label kotak min 4.5:1 dengan latar label pekat.
LARANGAN: biru neon, gradien ungu-biru, emoji ikon, klaim
akurasi nyata, menyimpan foto unggahan.
KRITERIA SELESAI: pindai tiga foto contoh menghasilkan temuan
berbeda yang kotaknya tepat pada bahaya; sorot dua arah bekerja;
label eksperimental terlihat; rapi 360px dan 1440px.

ANTI AI-SLOP (WAJIB — hasil yang melanggar ini dianggap gagal):
- Dilarang keras tampilan generik hasil AI: gradien ungu-biru,
  mesh gradient, blob melayang, glassmorphism asal tempel,
  kartu rounded-3xl seragam di semua tempat, bayangan tebal
  lembut di semua kartu, tombol pill untuk semua aksi, ikon
  emoji, ilustrasi stok orang tersenyum, hero besar kosong
  berisi slogan generik ("Solusi Terbaik untuk Keselamatan
  Anda"), statistik palsu tanpa sumber, dan teks Lorem ipsum.
- Hierarki visual harus nyata: satu elemen paling menonjol per
  layar, sisanya mendukung. Ukuran huruf berbeda jelas antar
  tingkat (judul, subjudul, isi, label) — bukan semua 16px.
- Spacing mengikuti skala 4/8px yang konsisten; rata kiri tegas
  mengikuti grid; tidak ada elemen melayang tanpa alasan fungsi.
- Radius sudut mengikuti karakter tema ini saja dan konsisten;
  garis rambut 1px untuk pemisah, bukan kotak berwarna-warni.
- Warna hanya dari token yang ditetapkan; warna sinyal hemat
  maksimal 10% layar. Tidak ada warna "hiasan" tambahan.
- Semua teks spesifik domain K3 Indonesia: nama area, peralatan,
  regulasi, dan istilah nyata. Microcopy tombol menyebut aksi
  persisnya ("Tugaskan CAPA", bukan "Submit" atau "Klik di sini").
- Keadaan kosong, loading, dan galat dirancang sungguhan dengan
  pesan yang membantu — bukan layar putih atau spinner generik.
- Detail khas tema wajib hadir dan berfungsi (bukan tempelan):
  lihat bagian BENTUK KHAS di atas; bila detail itu hilang,
  hasilnya dianggap slop.
- Uji akhir: screenshot ponsel 360px dan desktop 1440px harus
  terlihat seperti produk yang dirancang manusia untuk konteks
  ini, bukan templat dashboard generik yang diganti warnanya.

- Khusus tools ini: HUD dan bounding box harus presisi menempel
  pada bahaya di foto; jangan tambahkan efek sci-fi generik
  (grid neon, teks matriks, cincin berputar) yang tidak
  berhubungan dengan deteksi.
""")

h1("9  Cara Memakai Prompt Ini")
p("Setiap prompt di dokumen ini berdiri sendiri dan siap ditempel ke "
  "alat pembangun yang dipakai, satu prompt untuk satu tools. Urutan "
  "pengerjaan yang disarankan tetap sama dengan dokumen rencana "
  "sebelumnya: Kalkulator Rekayasa K3 lebih dulu sebagai bukti cepat, "
  "lalu Near-Miss QR, LOTO Digital, SMK3 Self-Assessment, dan terakhir "
  "Investigation Wizard atau AI Hazard Spotter. Setelah satu tools "
  "jadi, uji tampilannya di ponsel dan desktop, periksa tidak ada "
  "konten yang terpotong, lalu pasang demonya ke seksi Prototipe Tools "
  "HSE di portofolio beserta studi kasus mininya.")
p("Apabila hasil bangunannya melenceng dari tema, koreksi dengan tiga "
  "kalimat penegas: kembalikan palet ke keluarga Velvet Bordeaux, "
  "tegaskan karakter bentuk temanya, dan larang bentuk kartu membulat "
  "seragam serta gradien ungu-biru. Tiga penegas itu hampir selalu "
  "cukup untuk mengembalikan hasil ke jalur yang dirancang di sini.")

out = "/home/hatch/workspace/porto-ahmad-rizki/Tema-dan-Prompt-Prototipe-Tools-HSE.docx"
doc.save(out)
print("tersimpan:", out)
