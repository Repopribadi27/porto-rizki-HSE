import re, sys, os
sys.path.insert(0, '/home/hatch/workspace/custom-skills/word_docx_writing')
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
import docx_kit as kit

src = open('/home/hatch/workspace/porto-ahmad-rizki/gen_dokumen_tema_prompt.py', encoding='utf-8').read()
prompts = re.findall(r'prompt_block\("[^"]+", """(.*?)"""\)', src, re.S)
assert len(prompts) == 6, len(prompts)
assert all('ANTI AI-SLOP' in p for p in prompts), "anti-slop belum masuk semua prompt"

TOOLS = [
 dict(no=1, nama="Near-Miss QR + Triage CAPA", tema="Papan Sinyal Budaya",
      file="Prototipe-01-Near-Miss-QR-CAPA",
      isi="Formulir laporan observasi dan near miss via QR per area kerja "
          "(anonim, unggah foto), papan triage petugas K3 dengan matriks "
          "risiko 5×5, penugasan CAPA bertenggat, status laporan sampai "
          "tertutup, dan dasbor tren leading indicator per area dan kategori.",
      tema_desc="Papan sinyal ruang kendali budaya keselamatan: kartu laporan "
          "berbentuk tiket perforasi bernomor seri, peta grid area yang "
          "menyala amber, garis waktu status seperti jalur sinyal. Amber "
          "hanya untuk laporan baru dan risiko tinggi.",
      tokens=[("--bg", "#1B070D", "Latar utama halaman"),
              ("--panel", "#2A0E16", "Panel dan kartu tiket"),
              ("--surface", "#3D1424", "Permukaan terangkat, hover"),
              ("--surface-2", "#59202F", "Penekanan permukaan, header tiket"),
              ("--line", "rgba(213,167,177,.18)", "Garis rambut pemisah"),
              ("--rose", "#D5A7B1", "Aksen utama, simpul status aktif"),
              ("--ink", "#F6ECEE", "Teks utama"),
              ("--muted", "#C9A7AE", "Teks sekunder dan label"),
              ("--signal", "#E8A33D", "Amber sinyal: laporan baru, risiko tinggi"),
              ("--ok", "#3FA37C", "Status tertutup, risiko rendah"),
              ("--danger", "#E05A5A", "Risiko ekstrem, CAPA lewat tenggat")],
      warna_aturan=["Amber --signal maksimal 10% permukaan layar; hanya laporan baru, sel peta tersibuk, dan lencana risiko tinggi.",
                    "Matriks risiko: hijau #3FA37C (rendah), kuning #E8C33D (sedang), amber #E8A33D (tinggi), merah #E05A5A (ekstrem) — selalu disertai teks kategori.",
                    "Tiket tertutup memakai stempel hijau miring -4 derajat; tiket baru berdenyut amber dua kali lalu diam.",
                    "Tidak ada warna di luar tabel token; gradien hanya boleh sesama keluarga bordeaux, sangat halus."],
      typo="Judul serif display (Fraunces) 28/24px; isi sans (Inter) 14px; "
           "label, nomor seri, dan waktu mono (JetBrains Mono) 11px kapital "
           "berjarak 0,08em.",
      bentuk="Kartu tiket radius 10px dengan perforasi kiri dan garis putus-putus; "
             "panel radius 12px; peta area grid 4×3 sel persegi; garis waktu "
             "status 4 simpul; segmented control untuk jenis observasi dan filter.",
      layout="Desktop ≥1024px: grid 3 kolom 360px | 1fr | 320px maks 1440px. "
             "Tablet: 2 kolom, dasbor di bawah papan. Ponsel: satu kolom — "
             "ringkasan, formulir, papan, dasbor — navigasi bawah tetap, "
             "target sentuh min 48px, tanpa scroll horizontal."),
 dict(no=2, nama="LOTO Digital — Energy Isolation Planner", tema="Industrial Lockout",
      file="Prototipe-02-LOTO-Digital",
      isi="Register peralatan dan sumber energinya, izin isolasi, checklist "
          "isolasi terpandu per titik energi, QR lock/tag, verifikasi nol "
          "energi dengan foto, pelepasan isolasi berurutan terbalik, group "
          "lockout, audit trail, dan dasbor isolasi aktif/overdue.",
      tema_desc="Bahasa perangkat lockout fisik: tag gantung berlubang, kuning "
          "keselamatan, strip peringatan diagonal tipis, mono dominan, segel "
          "nol energi hijau. Keras, pasti, tidak ambigu.",
      tokens=[("--bg", "#160509", "Latar utama, paling pekat"),
              ("--panel", "#2A0E16", "Panel dan kartu peralatan"),
              ("--surface", "#3D1424", "Kartu tag titik isolasi"),
              ("--line", "rgba(213,167,177,.20)", "Garis tepi tag dan tabel"),
              ("--rose", "#D5A7B1", "Aksen sekunder"),
              ("--ink", "#F6ECEE", "Teks utama"),
              ("--muted", "#C9A7AE", "Label dan teks sekunder"),
              ("--lock", "#F2C230", "Kuning lockout: sinyal utama, strip peringatan"),
              ("--zero", "#3FA37C", "Segel nol energi terverifikasi"),
              ("--danger", "#E05A5A", "Overdue, peringatan bahaya")],
      warna_aturan=["Kuning --lock adalah satu-satunya warna sinyal; dipakai untuk status terisolasi, strip peringatan, dan tombol langkah aktif.",
                    "Strip diagonal 45 derajat kuning/bordeaux setinggi 8px, hanya header isolasi aktif dan tepi kartu overdue.",
                    "Hijau --zero hanya muncul pada segel nol energi dan status selesai — tidak untuk dekorasi.",
                    "Status peralatan selalu teks kapital + warna: Beroperasi (rose), Terisolasi (kuning), Perawatan (amber), Overdue (merah)."],
      typo="Mono dominan untuk label, nomor tag, status, waktu; sans tegas untuk "
           "isi 14px; serif display hanya judul utama. Label status kapital berjarak.",
      bentuk="Kartu tag gantung sudut atas berlubang; tombol sakelar industri "
             "radius 6px bayangan bawah keras 2px; segel nol energi lingkaran "
             "bergaris ganda; checklist langkah besar.",
      layout="Desktop: kiri daftar peralatan 320px, tengah detail + checklist, "
             "kanan audit trail 340px. Ponsel: tumpuk vertikal, tombol langkah "
             "sticky di bawah, target sentuh min 56px (sarung tangan)."),
 dict(no=3, nama="Kalkulator Rekayasa K3", tema="Engineering Instrument",
      file="Prototipe-03-Kalkulator-Rekayasa-K3",
      isi="Empat kalkulator: Fall Clearance, Dosis Kebisingan terhadap NAB "
          "85 dBA (Permenaker 5/2018), Iklim Kerja ISBB/WBGT terhadap tabel "
          "ambang batas, dan Ventilasi Ruang Terbatas (Permenaker 11/2023). "
          "Hasil real-time, status, rumus, dasar regulasi, salin hasil.",
      tema_desc="Alat ukur rekayasa presisi: angka hasil raksasa tabular, skala "
          "penggaris di tepi panel, gauge setengah lingkaran, skema garis "
          "jarak jatuh, lampu indikator status. Latar paling gelap agar angka "
          "menyala seperti layar instrumen.",
      tokens=[("--bg", "#120408", "Latar utama, paling gelap dari keenamnya"),
              ("--panel", "#200A12", "Panel instrumen"),
              ("--surface", "#2A0E16", "Permukaan masukan"),
              ("--tick", "rgba(213,167,177,.28)", "Skala penggaris dan garis ukur"),
              ("--rose", "#D5A7B1", "Aksen, jarum gauge, slider aktif"),
              ("--ink", "#F6ECEE", "Angka hasil dan teks utama"),
              ("--muted", "#C9A7AE", "Label teknis dan penjelasan"),
              ("--ok", "#3FA37C", "Status aman, zona gauge <85%"),
              ("--warn", "#E8A33D", "Peringatan, zona gauge 85–100%"),
              ("--danger", "#E05A5A", "Melebihi batas, zona gauge >100%")],
      warna_aturan=["Warna status hanya pada lampu indikator, zona gauge, dan angka selisih — panel tetap bordeaux gelap.",
                    "Gauge dosis: hijau <85%, amber 85–100%, merah >100%, selalu dengan angka persen dan teks status.",
                    "Segmen skema fall clearance berwarna per komponen (lanyard rose, peredam amber, tinggi pekerja muted, margin hijau) dengan legenda.",
                    "Sel NAB aktif pada tabel ISBB tersorot perunggu/rose tipis, bukan isian pekat."],
      typo="Angka hasil 56–72px mono tabular-nums; label teknis mono 11px kapital "
           "berjarak; judul serif display; penjelasan sans 14px.",
      bentuk="Panel bertepi tick marks skala; gauge SVG setengah lingkaran; "
             "skema garis vertikal berskala; slider kenop instrumen dengan angka "
             "di kedua ujung; lampu indikator lingkaran + teks.",
      layout="Tab 4 kalkulator di atas. Desktop: kiri masukan, kanan hasil besar "
             "+ visual; penjelasan di bawah hasil. Ponsel: hasil sticky di atas "
             "saat menggulir. Maks lebar 1200px."),
 dict(no=4, nama="SMK3 Self-Assessment PP 50/2012", tema="Audit Dossier",
      file="Prototipe-04-SMK3-Self-Assessment",
      isi="Penilaian mandiri kriteria SMK3 per tingkat (awal, transisi, "
          "lanjutan), penskoran otomatis per elemen dan total, radar chart "
          "capaian, daftar kesenjangan, catatan bukti, rekomendasi prioritas, "
          "dan ekspor laporan cetak.",
      tema_desc="Berkas audit resmi di meja gelap: lembar dokumen bergaris "
          "rambut, nomor kriteria mono, stempel skor melingkar perunggu, radar "
          "chart garis tipis, tabel booktabs. Serif paling dominan; gerak minim.",
      tokens=[("--bg", "#1B070D", "Meja gelap, latar utama"),
              ("--sheet", "#2A0E16", "Lembar dokumen"),
              ("--sheet-2", "#33121F", "Lembar hasil / kepala berkas"),
              ("--line", "rgba(213,167,177,.20)", "Garis rambut dan booktabs"),
              ("--rose", "#D5A7B1", "Aksen halus, garis radar"),
              ("--ink", "#F6ECEE", "Teks utama"),
              ("--muted", "#C9A7AE", "Catatan dan teks sekunder"),
              ("--bronze", "#B08A6A", "Stempel skor dan penekanan resmi"),
              ("--ok", "#3FA37C", "Kriteria terpenuhi"),
              ("--partial", "#E8A33D", "Terpenuhi sebagian"),
              ("--missing", "#E05A5A", "Belum terpenuhi")],
      warna_aturan=["Perunggu --bronze hanya untuk stempel skor, nomor berkas, dan penanda kriteria belum dijawab.",
                    "Warna jawaban hanya pada segmented control terpilih dan titik penanda — lembar tetap tenang.",
                    "Radar chart: garis rose, isian rose 12% transparan, garis target 85% putus-putus perunggu.",
                    "Versi cetak: lembar putih, tinta hitam, stempel perunggu tetap — tanpa latar gelap."],
      typo="Serif dominan (Fraunces judul, serif teks isi kriteria); mono nomor "
           "kriteria dan skor; sans hanya kontrol kecil. Tabel booktabs tanpa "
           "garis vertikal dan tanpa isian.",
      bentuk="Panel lembar dokumen berkepala berkas dan nomor halaman; stempel "
             "skor melingkar bergaris ganda miring -6 derajat; radar chart SVG "
             "garis tipis; segmented control jawaban.",
      layout="Desktop: kiri daftar elemen + progres 260px sticky, tengah lembar "
             "kuesioner, hasil panel kanan 360px pada layar ≥1280px. Ponsel: "
             "satu kolom, pemilih elemen horizontal, progres sticky."),
 dict(no=5, nama="Incident Investigation Wizard", tema="Case File Forensik",
      file="Prototipe-05-Investigation-Wizard",
      isi="Kronologi kejadian, penggalian 5 Why dalam pohon interaktif "
          "bercabang, pemetaan fishbone enam kategori yang tergambar otomatis, "
          "perumusan CAPA bertenggat, dan ekspor laporan investigasi.",
      tema_desc="Papan kasus penyidik: kartu bukti berlabel nomor dan pin, pohon "
          "sebab berbenang merah, fishbone besar sebagai pusat visual, garis "
          "waktu kronologi vertikal. Latar bordeaux seperti papan gabus gelap.",
      tokens=[("--board", "#1E0A10", "Papan kasus, latar utama"),
              ("--card", "#2A0E16", "Kartu bukti dan simpul pohon"),
              ("--card-2", "#3D1424", "Kartu terangkat / terpilih"),
              ("--line", "rgba(213,167,177,.20)", "Garis tepi kartu"),
              ("--rose", "#D5A7B1", "Aksen dan tulang fishbone"),
              ("--ink", "#F6ECEE", "Teks utama"),
              ("--muted", "#C9A7AE", "Label bukti dan waktu"),
              ("--thread", "#C0392B", "Benang merah hubungan sebab, pin akar"),
              ("--warn", "#E8A33D", "CAPA mendekati tenggat"),
              ("--ok", "#3FA37C", "CAPA tertutup")],
      warna_aturan=["Merah --thread hanya untuk garis hubungan sebab, pin penyebab akar, dan faktor fishbone dari akar.",
                    "Kartu bukti tetap bordeaux tenang; yang menonjol adalah benang dan pin-nya.",
                    "Faktor kontribusi berpenanda rose, penyebab akar merah — selalu dengan teks lencana.",
                    "CAPA: amber mendekati tenggat, merah lewat tenggat, hijau tertutup, selalu teks status."],
      typo="Judul serif display; isi sans 14px; nomor kasus, label bukti, dan "
           "waktu mono (INV-2026-007, BUKTI-03).",
      bentuk="Kartu bukti sudut kecil berpin lingkaran; pohon sebab SVG berbenang "
             "merah; fishbone SVG enam tulang; garis waktu vertikal berpenanda jam; "
             "penanda 4 langkah wizard.",
      layout="Header berkas kasus + penanda langkah dapat diklik bebas. Area "
             "kerja maks 1280px. Pohon dan fishbone geser horizontal di ponsel "
             "dengan petunjuk; panel lain tumpuk vertikal."),
 dict(no=6, nama="AI Hazard Spotter (Eksperimental)", tema="Vision Scan",
      file="Prototipe-06-AI-Hazard-Spotter",
      isi="Unggah foto area kerja atau pilih foto contoh, deteksi potensi "
          "bahaya AI vision (simulasi demo), anotasi bounding box pada foto, "
          "daftar temuan dengan keyakinan, saran pengendalian berhierarki lima "
          "tingkat, umpan balik tepat/tidak, label eksperimental wajib.",
      tema_desc="Antarmuka pemindaian visi komputer dalam keluarga bordeaux: "
          "sudut HUD membingkai foto, garis pindai rose menyapu, bounding box "
          "berlabel mono muncul berurutan, panel temuan seperti bacaan sensor. "
          "Satu-satunya yang futuristik — tanpa biru neon.",
      tokens=[("--bg", "#14060B", "Latar utama"),
              ("--panel", "#2A0E16", "Panel temuan"),
              ("--surface", "#3D1424", "Kartu temuan"),
              ("--line", "rgba(213,167,177,.22)", "Garis tepi dan HUD redup"),
              ("--rose", "#D5A7B1", "Aksen dan label"),
              ("--ink", "#F6ECEE", "Teks utama"),
              ("--muted", "#C9A7AE", "Penjelasan temuan"),
              ("--scan", "#E8939C", "Rose pindai: garis pindai, sudut HUD, kotak"),
              ("--warn", "#E8A33D", "Risiko sedang"),
              ("--danger", "#E05A5A", "Risiko tinggi"),
              ("--ok", "#3FA37C", "Risiko rendah / temuan tepat")],
      warna_aturan=["Rose pindai --scan untuk HUD, garis pindai, dan kotak risiko rendah; amber sedang; merah tinggi — label kotak selalu berlatar pekat agar terbaca di atas foto.",
                    "Saat satu temuan disorot, kotak lain meredup ke 35% opacity; kotak terpilih menebal 3px.",
                    "Tidak ada biru neon atau cyan; kesan futuristik datang dari HUD dan gerak pindai, bukan warna asing.",
                    "Label eksperimental memakai amber --warn agar terlihat tanpa berteriak."],
      typo="Label deteksi dan data mono 11px kapital; judul serif display; isi "
           "sans 14px; keyakinan persen mono tabular.",
      bentuk="Foto berbingkai sudut HUD empat penjuru; garis pindai berpendar; "
             "bounding box 2px berlabel sudut kiri atas; kartu temuan berbilah "
             "keyakinan; pemilih foto contoh thumbnail.",
      layout="Desktop: foto 2/3 kiri, panel temuan 1/3 kanan, pemilih foto di "
             "atas foto. Ponsel: foto rasio 4:3 di atas, temuan di bawah; kotak "
             "proporsional persen. Maks lebar 1280px."),
]

OUT = "/home/hatch/workspace/porto-ahmad-rizki/prototipe"
os.makedirs(OUT, exist_ok=True)

for t, prompt in zip(TOOLS, prompts):
    doc = Document()
    sec = doc.sections[0]
    sec.page_width = Cm(21.0); sec.page_height = Cm(29.7)
    sec.top_margin = Cm(2.5); sec.bottom_margin = Cm(2.5)
    sec.left_margin = Cm(2.5); sec.right_margin = Cm(2.5)
    kit.setup_styles_editorial(doc)
    kit.header_footer_editorial(doc, f"Prototipe {t['no']} — {t['nama']}",
                                f"Prototipe {t['no']} · {t['tema']}")
    doc.core_properties.title = f"Prototipe {t['no']} — {t['nama']}"
    doc.core_properties.author = "Ahmad Rizki Syah Putra"

    kit.cover_editorial(
        doc,
        f"Portofolio HSE · Prototipe {t['no']} dari 6",
        t['nama'].replace(" — ", "\n— "),
        f"Tema UI/UX “{t['tema']}” — isi tools, settingan warna dan coloring "
        "lengkap, tipografi, bentuk, layout, dan prompt siap pakai yang "
        "kompleks dan detail, termasuk aturan anti AI-slop yang wajib. "
        "Palet tetap keluarga Velvet Bordeaux website rizkisyah.my.id.",
        [("Disusun untuk", "Ahmad Rizki Syah Putra, S.T."),
         ("Tema", t['tema']),
         ("Palet induk", "Velvet Bordeaux — #F6ECEE · #D5A7B1 · #7E3546 · #2A0E16"),
         ("Tanggal", "12 Desember 2026")],
        "Satu file untuk satu prototipe. Tampilan dan layout akhir dibangun "
        "sendiri oleh pemilik portofolio memakai prompt di Bab 6.")

    def h1(x): doc.add_paragraph(x, style="Heading 1")
    def p(text):
        par = doc.add_paragraph()
        par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        par.add_run(text)
        return par
    def bullets(items):
        for it in items:
            par = doc.add_paragraph(style="List Bullet")
            par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            par.add_run(it)

    h1("1  Isi Tools")
    p(t['isi'])
    h1("2  Tema UI/UX")
    p(t['tema_desc'])
    h1("3  Settingan Warna & Coloring")
    p("Seluruh warna prototipe ini dikunci pada token berikut. Tidak ada "
      "warna di luar tabel ini; warna sinyal dipakai hemat sesuai aturan "
      "di bawah tabel. Kontras teks utama terhadap latar memenuhi minimal "
      "4,5:1, dan status selalu disertai teks, tidak hanya warna.")
    kit.caption_editorial(doc, "Tabel 1", f"Token warna — {t['tema']}")
    kit.plain_table(doc, ["Token", "Nilai", "Pemakaian"],
                    [list(x) for x in t['tokens']],
                    [3.2, 4.6, 8.2], aligns=["left", "left", "left"])
    p("Aturan coloring:")
    bullets(t['warna_aturan'])
    h1("4  Tipografi & Bentuk")
    p("Tipografi. " + t['typo'])
    p("Bentuk. " + t['bentuk'])
    h1("5  Layout")
    p(t['layout'])
    h1("6  Prompt Siap Pakai (Kompleks, Detail & Anti AI-Slop)")
    p("Tempel prompt berikut apa adanya ke alat pembangun. Prompt ini "
      "berdiri sendiri: peran, stack, tema, token warna, tipografi, "
      "layout per breakpoint, fitur dan interaksi, data contoh, "
      "aksesibilitas, larangan, kriteria selesai, dan bagian ANTI "
      "AI-SLOP yang wajib — hasil yang melanggarnya dianggap gagal.")
    for line in prompt.strip().split("\n"):
        q = doc.add_paragraph()
        q.paragraph_format.left_indent = Cm(0.6)
        q.paragraph_format.space_after = Pt(2)
        q.paragraph_format.line_spacing = 1.25
        r = q.add_run(line)
        r.font.name = "Consolas"; r.font.size = Pt(9)
    h1("7  Checklist QA & Anti AI-Slop Sebelum Dipasang ke Portofolio")
    bullets([
        "Tidak ada ciri AI slop: gradien ungu-biru, mesh gradient, blob, glassmorphism asal, kartu rounded-3xl seragam, bayangan tebal di semua kartu, tombol pill semua aksi, ikon emoji, hero slogan generik, statistik palsu, Lorem ipsum.",
        "Hierarki visual nyata: satu elemen paling menonjol per layar; skala huruf berbeda jelas antar tingkat.",
        "Detail khas tema hadir dan berfungsi, bukan tempelan; microcopy spesifik K3 Indonesia.",
        "Keadaan kosong, loading, dan galat dirancang sungguhan dengan pesan yang membantu.",
        "Semua tombol dan kontrol berfungsi; tidak ada tombol mati.",
        "Tampilan rapi di ponsel 360px dan desktop 1440px, tanpa scroll horizontal dan tanpa teks terpotong.",
        "Warna hanya dari tabel token Bab 3; warna sinyal hemat dan status selalu berteks.",
        "prefers-reduced-motion dihormati; fokus keyboard terlihat; target sentuh mencukupi.",
        "Kriteria selesai pada prompt Bab 6 terpenuhi satu per satu.",
    ])

    out = f"{OUT}/{t['file']}.docx"
    doc.save(out)
    print("tersimpan:", out)
