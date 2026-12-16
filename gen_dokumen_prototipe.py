import sys
sys.path.insert(0, '/home/hatch/workspace/custom-skills/word_docx_writing')
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
import docx_kit as kit

doc = Document()
sec = doc.sections[0]
sec.page_width = Cm(21.0)
sec.page_height = Cm(29.7)
sec.top_margin = Cm(2.5)
sec.bottom_margin = Cm(2.5)
sec.left_margin = Cm(2.5)
sec.right_margin = Cm(2.5)

kit.setup_styles_editorial(doc)
kit.header_footer_editorial(doc, "Prototipe Tools HSE — Ahmad Rizki Syah Putra",
                            "Rencana Prototipe Tools HSE")
doc.core_properties.title = "Rencana Prototipe Tools HSE untuk Portofolio"
doc.core_properties.author = "Ahmad Rizki Syah Putra"

kit.cover_editorial(
    doc,
    "Portofolio HSE · Fullstack Developer",
    "Prototipe Tools HSE\nuntuk Dilirik",
    "Penjelasan lengkap enam prototipe perangkat keselamatan kerja yang "
    "membuat portofolio dilirik HRD dan manajer HSE — masalah lapangan, "
    "fitur, dasar regulasi, dan urutan pengerjaannya.",
    [("Disusun untuk", "Ahmad Rizki Syah Putra, S.T."),
     ("Profil", "Calon Ahli K3 Umum KEMNAKER RI · S1 Teknik Sipil · Fullstack Developer"),
     ("Produk yang sudah ada", "K3Tools — platform web K3, 18 modul (k3tools.my.id)"),
     ("Portofolio", "rizkisyah.my.id"),
     ("Tanggal", "12 Desember 2026")],
    "Dokumen ini adalah rencana pengembangan portofolio. Seluruh prototipe "
    "dirancang sebagai demo interaktif yang dapat dicoba langsung di website "
    "portofolio, bukan sekadar tangkapan layar.")

kit.toc_plain(doc, [
    (1, "1  Strategi: Mengapa Prototipe, Bukan Sekadar Daftar Keahlian", "3"),
    (1, "2  Ringkasan Peringkat Enam Prototipe", "3"),
    (1, "3  Penjelasan Lengkap Setiap Prototipe", "4"),
    (2, "3.1  Near-Miss & Safety Observation QR + Triage CAPA", "4"),
    (2, "3.2  LOTO Digital — Energy Isolation Planner", "5"),
    (2, "3.3  Kalkulator Rekayasa K3", "6"),
    (2, "3.4  SMK3 Self-Assessment PP 50/2012", "7"),
    (2, "3.5  Incident Investigation Wizard", "8"),
    (2, "3.6  AI Hazard Spotter (Eksperimental)", "8"),
    (1, "4  Rincian Fitur Setiap Prototipe", "8"),
    (1, "5  Urutan Pengerjaan dan Roadmap", "11"),
    (1, "6  Format Tampil di Portofolio", "11"),
    (1, "7  Risiko, Batasan, dan Kejujuran Klaim", "12"),
    (1, "8  Kesimpulan dan Rekomendasi", "12"),
])


def h1(text):
    doc.add_paragraph(text, style="Heading 1")


def h2(text):
    doc.add_paragraph(text, style="Heading 2")


def p(text, italic=False, bold_prefix=None):
    for marker in ("Masalah di lapangan. ", "Konsep prototipe. "):
        if text.startswith(marker) and bold_prefix is None:
            bold_prefix = marker
            text = text[len(marker):]
            text = text[0].upper() + text[1:]
            break
    par = doc.add_paragraph()
    par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    if bold_prefix:
        r = par.add_run(bold_prefix)
        r.bold = True
    r = par.add_run(text)
    r.italic = italic
    return par


def bullets(items):
    for it in items:
        par = doc.add_paragraph(style="List Bullet")
        par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        if isinstance(it, tuple):
            r = par.add_run(it[0])
            r.bold = True
            par.add_run(it[1])
        else:
            par.add_run(it)


h1("1  Strategi: Mengapa Prototipe, Bukan Sekadar Daftar Keahlian")
p("Portofolio saat ini sudah memiliki satu produk besar, K3Tools, yaitu "
  "platform web keselamatan kerja dengan 18 modul yang mencakup IBPR, "
  "patroli shift, pengelolaan APAR, statistik kecelakaan, izin kerja, "
  "hingga pustaka regulasi. Produk itu membuktikan kemampuan membangun "
  "sistem yang utuh. Namun satu produk, betapapun besarnya, hanya "
  "menunjukkan satu sisi. HRD dan manajer HSE menilai calon Ahli K3 dari "
  "keluasan cara berpikirnya: apakah ia memahami budaya keselamatan, "
  "pengendalian risiko fatal, perhitungan rekayasa, dan kerangka regulasi "
  "— dan apakah ia mampu mewujudkan pemahaman itu menjadi alat kerja nyata.")
p("Prototipe adalah jawaban paling meyakinkan untuk pertanyaan tersebut. "
  "Berbeda dengan daftar keahlian yang hanya berupa klaim, prototipe yang "
  "dapat dicoba langsung di website portofolio adalah bukti. Perekrut "
  "tidak perlu membayangkan; ia mengklik, mengisi, dan melihat hasilnya "
  "dalam hitungan detik. Di sinilah keunggulan ganda profil ini bekerja: "
  "sebagai Calon Ahli K3 Umum bersertifikasi KEMNAKER RI sekaligus "
  "fullstack developer, setiap prototipe menunjukkan dua kompetensi "
  "sekaligus — penguasaan substansi K3 dan kemampuan rekayasa perangkat lunak.")
p("Ada tiga prinsip yang memandu pemilihan enam prototipe dalam dokumen ini. "
  "Pertama, tidak ada duplikasi: prototipe tidak mengulang modul yang sudah "
  "ada di K3Tools, melainkan mengisi ruang yang belum tersentuh. Kedua, "
  "setiap prototipe membuktikan hal yang berbeda, sehingga keseluruhan "
  "portofolio terbaca sebagai peta kompetensi yang lengkap. Ketiga, setiap "
  "prototipe berlandaskan regulasi atau praktik baku yang nyata, karena "
  "manajer HSE akan langsung mengenali — dan menghargai — landasan itu, "
  "sekaligus langsung mencium prototipe yang hanya berupa gimmick teknologi "
  "tanpa substansi keselamatan.")

h1("2  Ringkasan Peringkat Enam Prototipe")
p("Tabel berikut merangkum peringkat prototipe berdasarkan dampak terhadap "
  "penilaian perekrut, tingkat kesulitan pengerjaan, dan sinyal kompetensi "
  "utama yang ditunjukkannya. Penjelasan lengkap setiap prototipe terdapat "
  "pada Bab 3.")
kit.caption_editorial(doc, "Tabel 1", "Peringkat prototipe tools HSE untuk portofolio")
kit.plain_table(doc,
    ["Peringkat", "Prototipe", "Bukti Kompetensi Utama", "Kesulitan"],
    [["1", "Near-Miss & Safety Observation QR + Triage CAPA",
      "Budaya K3, leading indicator", "Sedang"],
     ["2", "LOTO Digital — Energy Isolation Planner",
      "Pengendalian risiko fatal", "Sedang"],
     ["3", "Kalkulator Rekayasa K3",
      "Perhitungan rekayasa sipil + K3", "Kecil"],
     ["4", "SMK3 Self-Assessment PP 50/2012",
      "Penguasaan regulasi dan audit", "Sedang"],
     ["5", "Incident Investigation Wizard",
      "Analisis akar masalah", "Sedang"],
     ["6", "AI Hazard Spotter (eksperimental)",
      "Inovasi dan integrasi AI", "Sedang–Besar"]],
    [2.2, 6.4, 5.2, 2.2],
    aligns=["center", "left", "left", "center"])

h1("3  Penjelasan Lengkap Setiap Prototipe")

h2("3.1  Near-Miss & Safety Observation QR + Triage CAPA")
p("Masalah di lapangan. kecelakaan kerja hampir selalu didahului oleh kejadian nyaris celaka "
  "(near miss) yang tidak pernah dilaporkan. Pekerja enggan melapor karena "
  "formulir kertas merepotkan, takut disalahkan, atau merasa laporannya "
  "tidak akan ditindaklanjuti. Akibatnya perusahaan hanya belajar dari "
  "kecelakaan yang sudah terjadi — indikator tertinggal (lagging "
  "indicator) — dan kehilangan kesempatan mencegah yang berikutnya.")
p("Konsep prototipe. setiap area kerja memiliki kode QR. Pekerja memindainya, lalu mengisi "
  "formulir singkat dari ponsel: jenis observasi (kondisi tidak aman, "
  "tindakan tidak aman, atau near miss), foto, dan deskripsi — dapat "
  "dilakukan secara anonim. Laporan masuk ke papan triage petugas K3 yang "
  "menilai risiko dengan matriks 5×5, menugaskan tindakan perbaikan dan "
  "pencegahan (CAPA) kepada penanggung jawab, dan memantau statusnya "
  "hingga tertutup. Dasbor menampilkan tren laporan per area dan per "
  "kategori sebagai leading indicator budaya keselamatan.")
bullets([
    ("Fitur inti: ", "formulir QR anonim dengan unggah foto, triage risiko "
     "matriks 5×5, penugasan CAPA dengan tenggat, status closure, dan "
     "grafik tren leading indicator."),
    ("Dasar praktik: ", "prinsip pelaporan near miss dan safety observation "
     "dalam sistem manajemen K3; sejalan dengan semangat PP 50/2012 tentang "
     "pelaporan dan perbaikan berkelanjutan."),
    ("Mengapa dilirik: ", "istilah leading indicator adalah bahasa manajer "
     "HSE modern. Fresh graduate yang membangun alat budaya keselamatan — "
     "bukan hanya alat administrasi — menunjukkan kematangan berpikir yang "
     "jarang. Ini berbeda jelas dari modul Temuan di K3Tools yang bersifat "
     "inspeksi internal petugas; prototipe ini memberdayakan pekerja."),
    ("Sinyal fullstack: ", "PWA dan QR, unggah berkas, alur kerja berstatus, "
     "notifikasi, dan analitik data."),
])

h2("3.2  LOTO Digital — Energy Isolation Planner")
p("Masalah di lapangan. pekerjaan perawatan pada mesin dan instalasi berenergi adalah salah "
  "satu penyebab fatalitas tertinggi di industri. Prosedur penguncian dan "
  "penandaan sumber energi (Lockout/Tagout, LOTO) di banyak tempat masih "
  "mengandalkan tag kertas yang mudah hilang, tidak tercatat siapa "
  "mengisolasi apa, dan sulit diaudit. Satu titik energi yang terlewat — "
  "listrik, pneumatik, hidrolik, atau energi gravitasi — dapat berakibat fatal.")
p("Konsep prototipe. register peralatan beserta seluruh sumber energinya dan titik "
  "isolasinya. Ketika pekerjaan perawatan dimulai, sistem memandu petugas "
  "melalui checklist isolasi langkah demi langkah untuk setiap sumber "
  "energi, menghasilkan QR lock/tag yang ditempel pada titik isolasi, "
  "meminta foto verifikasi keadaan nol energi (zero energy state), dan "
  "mencatat seluruhnya dalam audit trail: siapa, kapan, dan titik mana. "
  "Dasbor menunjukkan isolasi yang sedang aktif dan yang melewati batas waktu.")
bullets([
    ("Fitur inti: ", "register peralatan dan sumber energi, checklist "
     "isolasi terpandu, QR lock/tag, foto verifikasi, audit trail, dan "
     "dasbor isolasi aktif/overdue."),
    ("Dasar praktik: ", "pengendalian energi berbahaya (hazardous energy "
     "control) sebagai pengendalian risiko fatal; berkaitan dengan norma K3 "
     "mekanik dan instalasi listrik dalam pembinaan AK3U."),
    ("Mengapa dilirik: ", "LOTO adalah wilayah paling serius dalam K3. "
     "Sedikit pelamar yang berani menyentuhnya karena menuntut pemahaman "
     "energi dan prosedur yang presisi. Prototipe ini membuktikan "
     "keseriusan terhadap risiko fatal — hal yang paling dicari manajer HSE "
     "pada calon Ahli K3."),
    ("Sinyal fullstack: ", "mesin status (state machine) alur isolasi, "
     "kontrol akses berbasis peran, audit log, dan QR."),
])

h2("3.3  Kalkulator Rekayasa K3")
p("Masalah di lapangan. banyak keputusan K3 di lapangan sebenarnya adalah soal hitungan: "
  "seberapa panjang jarak bebas jatuh yang dibutuhkan pekerja di "
  "ketinggian, berapa dosis kebisingan yang diterima pekerja selama satu "
  "shift, apakah paparan panas di area kerja masih dalam batas aman. "
  "Hitungan ini sering dilakukan kasar atau tidak dilakukan sama sekali, "
  "padahal nilai ambang batasnya diatur jelas dalam peraturan.")
p("Konsep prototipe. satu suite kalkulator interaktif yang dapat dicoba siapa pun dalam "
  "hitungan detik tanpa login: (1) Fall Clearance — menghitung jarak "
  "bebas jatuh minimum dari panjang lanyard, perpanjangan peredam, tinggi "
  "pekerja, dan margin keselamatan; (2) Dosis Kebisingan — menghitung "
  "paparan bising tertimbang waktu terhadap NAB 85 dBA selama 8 jam; "
  "(3) Heat Stress — menilai indeks suhu basah dan bola (ISBB/WBGT) "
  "terhadap batas paparan berdasarkan beban kerja; dan (4) ventilasi "
  "ruang terbatas sederhana. Setiap hasil disertai penjelasan dan "
  "rujukan regulasinya, bukan sekadar angka.")
bullets([
    ("Fitur inti: ", "empat kalkulator dengan masukan terstruktur, hasil "
     "real-time, visualisasi sederhana, dan penjelasan dasar regulasi."),
    ("Dasar regulasi: ", "Permenaker 5/2018 untuk NAB kebisingan dan "
     "iklim kerja; norma K3 bekerja di ketinggian dan ruang terbatas "
     "(Permenaker 11/2023)."),
    ("Mengapa dilirik: ", "ini prototipe paling personal: memadukan S1 "
     "Teknik Sipil dan AK3U dalam satu bukti bahwa pemiliknya adalah "
     "“HSE yang bisa menghitung”, bukan hanya mengadministrasikan. "
     "Karena tanpa login dan langsung terasa manfaatnya, ini juga yang "
     "paling mungkin dicoba perekrut sampai selesai."),
    ("Sinyal fullstack: ", "frontend interaktif presisi, validasi masukan, "
     "dan visualisasi hasil."),
    ("Catatan: ", "tingkat kesulitannya paling kecil di antara keenamnya, "
     "sehingga cocok menjadi prototipe pertama yang ditayangkan."),
])

h2("3.4  SMK3 Self-Assessment PP 50/2012")
p("Masalah di lapangan. sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3) berdasarkan "
  "PP 50/2012 adalah kerangka audit K3 utama di Indonesia, dengan "
  "kriteria yang bertingkat: tingkat awal, transisi, dan lanjutan. "
  "Perusahaan yang hendak diaudit sering tidak tahu posisi mereka "
  "sebelum auditor datang, dan penilaian mandiri dengan spreadsheet "
  "tersebar sulit dianalisis per elemen.")
p("Konsep prototipe. kuesioner penilaian mandiri mengikuti kriteria SMK3 per tingkat, "
  "dengan skor yang terhitung otomatis, radar chart capaian per elemen, "
  "daftar kesenjangan (gap) yang belum terpenuhi, dan rekomendasi tindak "
  "lanjut. Hasil dapat diekspor sebagai laporan ringkas untuk manajemen.")
bullets([
    ("Fitur inti: ", "kuesioner kriteria bertingkat, mesin penskoran, "
     "radar chart per elemen, daftar gap, dan ekspor laporan."),
    ("Dasar regulasi: ", "PP 50/2012 tentang Penerapan SMK3."),
    ("Mengapa dilirik: ", "manajer HSE hidup di dunia audit SMK3. Alat "
     "penilaian mandiri menunjukkan penguasaan kerangka regulasi yang "
     "menjadi tulang punggung profesinya, sekaligus kemampuan mengubah "
     "regulasi tebal menjadi alat yang dapat dipakai."),
    ("Sinyal fullstack: ", "mesin penskoran, visualisasi data, dan "
     "pembangkitan dokumen."),
    ("Catatan: ", "beban terbesarnya bukan kode, melainkan ketelitian "
     "menyusun konten kriteria — dan justru ketelitian itu yang dinilai."),
])

h2("3.5  Incident Investigation Wizard")
p("Masalah di lapangan. investigasi kecelakaan di banyak perusahaan berhenti pada penyebab "
  "langsung — “pekerja ceroboh” — tanpa menggali akar masalah sistemik. "
  "Akibatnya tindakan perbaikan tidak menyentuh penyebab sebenarnya dan "
  "kejadian serupa berulang. Metode seperti 5 Why dan diagram fishbone "
  "dikenal luas, tetapi jarang dipandu langkah demi langkah.")
p("Konsep prototipe. wizard investigasi terpandu: kronologi kejadian, penggalian 5 Why "
  "dalam bentuk pohon interaktif, pemetaan faktor penyebab ke diagram "
  "fishbone (manusia, mesin, metode, material, lingkungan, pengukuran) "
  "yang tergambar otomatis, lalu perumusan CAPA dengan penanggung jawab "
  "dan tenggat. Seluruh hasil dapat diekspor sebagai laporan investigasi.")
bullets([
    ("Fitur inti: ", "wizard bertahap, pohon 5 Why interaktif, fishbone "
     "otomatis, CAPA bertenggat, dan ekspor laporan."),
    ("Dasar praktik: ", "analisa kecelakaan dan manajemen risiko dalam "
     "materi pembinaan AK3U; prinsip perbaikan berkelanjutan SMK3."),
    ("Mengapa dilirik: ", "menunjukkan cara berpikir akar masalah — "
     "kualitas yang membedakan Ahli K3 yang matang dari yang sekadar "
     "mengisi formulir."),
    ("Sinyal fullstack: ", "antarmuka interaktif kompleks dan struktur "
     "data pohon."),
])

h2("3.6  AI Hazard Spotter (Eksperimental)")
p("Masalah di lapangan. inspeksi visual area kerja bergantung pada kehadiran dan ketajaman "
  "mata petugas. Foto area kerja sebenarnya menyimpan banyak informasi "
  "potensi bahaya — kabel melintang, APD tidak dipakai, penumpukan "
  "material tidak stabil — yang secara teknis dapat dibantu dikenali "
  "oleh model visi komputer.")
p("Konsep prototipe. pengguna mengunggah foto area kerja; model AI vision menandai "
  "potensi bahaya yang terdeteksi beserta saran pengendalian mengikuti "
  "hierarki pengendalian risiko (eliminasi, substitusi, rekayasa teknik, "
  "administratif, APD). Hasil ditampilkan sebagai anotasi pada foto "
  "dengan tingkat keyakinan deteksi.")
bullets([
    ("Fitur inti: ", "unggah foto, deteksi bahaya berbasis AI vision, "
     "anotasi visual, dan saran pengendalian berhierarki."),
    ("Mengapa dilirik: ", "faktor kejutannya tertinggi. Di antara tumpukan "
     "lamaran HSE yang seragam, prototipe AI yang bekerja akan diingat "
     "dan dibicarakan — pintu masuk percakapan wawancara yang kuat."),
    ("Sinyal fullstack: ", "integrasi AI, perancangan API, dan pengalaman "
     "pengguna hasil analisis."),
    ("Batasan wajib: ", "prototipe ini harus berlabel jelas sebagai demo "
     "eksperimental dan bukan pengganti inspeksi oleh Ahli K3. Mengklaim "
     "sebaliknya justru merusak kredibilitas di mata manajer HSE."),
])


h1("4  Rincian Fitur Setiap Prototipe")
p("Bab ini merinci fitur setiap prototipe sampai ke tingkat yang siap "
  "dikerjakan: fitur inti yang wajib ada pada versi pertama, fitur "
  "pendukung yang memperkuat, peran pengguna, alur pemakaian, data yang "
  "dikelola, serta skenario demo yang ditampilkan di portofolio. Rincian "
  "ini juga berfungsi sebagai daftar periksa pengerjaan agar tidak ada "
  "fitur penting yang terlewat di tengah jalan.")

h2("4.1  Near-Miss & Safety Observation QR + Triage CAPA")
bullets([
    ("Fitur inti: ", "kode QR per area kerja yang membuka formulir laporan "
     "tanpa login; pilihan jenis observasi (kondisi tidak aman, tindakan "
     "tidak aman, near miss); unggah foto dari kamera ponsel; deskripsi "
     "singkat; opsi anonim; papan triage petugas K3 dengan penilaian "
     "risiko matriks 5×5 (kemungkinan × keparahan); penugasan CAPA kepada "
     "penanggung jawab dengan tenggat; status laporan (baru, ditriage, "
     "dalam perbaikan, tertutup); dan dasbor tren laporan per area, per "
     "kategori, dan per bulan sebagai leading indicator."),
    ("Fitur pendukung: ", "notifikasi laporan berisiko tinggi, pengingat "
     "CAPA yang mendekati tenggat, pencarian dan filter laporan, ekspor "
     "rekap bulanan, serta halaman apresiasi pelapor untuk mendorong "
     "budaya melapor."),
    ("Peran pengguna: ", "pekerja pelapor (tanpa akun), petugas K3 "
     "(triage), penanggung jawab CAPA, dan manajemen (dasbor)."),
    ("Alur pemakaian: ", "pekerja memindai QR di area → mengisi laporan "
     "dalam waktu kurang dari satu menit → petugas K3 menerima dan "
     "menilai risiko → CAPA ditugaskan → penanggung jawab mengunggah "
     "bukti perbaikan → petugas K3 memverifikasi dan menutup laporan → "
     "tren masuk dasbor leading indicator."),
    ("Data yang dikelola: ", "laporan observasi, foto, penilaian risiko, "
     "CAPA, dan riwayat perubahan status."),
    ("Skenario demo di porto: ", "pengunjung berperan sebagai pekerja "
     "yang melaporkan genangan oli di dekat mesin, lalu berpindah peran "
     "sebagai petugas K3 yang mentriage dan menutupnya — seluruh siklus "
     "terlihat dalam satu demo."),
])

h2("4.2  LOTO Digital — Energy Isolation Planner")
bullets([
    ("Fitur inti: ", "register peralatan beserta daftar sumber energi "
     "(listrik, pneumatik, hidrolik, mekanik, gravitasi, termal) dan "
     "titik isolasi masing-masing; pembuatan izin isolasi untuk pekerjaan "
     "perawatan; checklist isolasi terpandu per titik energi; QR lock/tag "
     "yang dihasilkan sistem untuk ditempel pada titik isolasi; verifikasi "
     "keadaan nol energi dengan foto dan pernyataan petugas; pelepasan "
     "isolasi (de-isolation) terpandu dengan urutan terbalik; audit trail "
     "lengkap siapa mengisolasi dan melepas apa dan kapan; dasbor isolasi "
     "aktif dan yang melewati batas waktu."),
    ("Fitur pendukung: ", "isolasi kelompok (group lockout) untuk banyak "
     "pekerja pada satu peralatan, pengalihan tanggung jawab antarshift, "
     "peringatan isolasi yang belum dilepas, dan riwayat isolasi per "
     "peralatan untuk keperluan audit."),
    ("Peran pengguna: ", "petugas isolasi, pekerja perawatan, pengawas, "
     "dan auditor (hanya baca)."),
    ("Alur pemakaian: ", "pengawas membuat izin isolasi → petugas "
     "mengikuti checklist titik demi titik sambil memindai QR tiap titik "
     "→ verifikasi nol energi → pekerjaan perawatan berjalan → pelepasan "
     "isolasi terpandu → seluruh riwayat tersimpan sebagai audit trail."),
    ("Data yang dikelola: ", "peralatan, sumber energi, titik isolasi, "
     "izin isolasi, checklist, foto verifikasi, dan audit log."),
    ("Skenario demo di porto: ", "mengisolasi satu pompa dengan tiga "
     "sumber energi (listrik, pneumatik, gravitasi) sampai status nol "
     "energi terverifikasi, lalu melepasnya kembali."),
])

h2("4.3  Kalkulator Rekayasa K3")
bullets([
    ("Fall Clearance: ", "masukan panjang lanyard, perpanjangan peredam "
     "kejut, tinggi pekerja, dan margin keselamatan; keluaran jarak bebas "
     "jatuh minimum beserta gambar skema sederhana yang menunjukkan "
     "komponen jaraknya; peringatan bila ketinggian kerja tidak mencukupi."),
    ("Dosis Kebisingan: ", "masukan tingkat kebisingan dan durasi paparan "
     "per segmen kerja; keluaran dosis paparan tertimbang waktu terhadap "
     "NAB 85 dBA selama 8 jam (Permenaker 5/2018), status aman atau "
     "melebihi, dan rekomendasi pengendalian."),
    ("Heat Stress (ISBB/WBGT): ", "masukan suhu basah alami, suhu bola, "
     "dan suhu kering (untuk luar ruangan), kategori beban kerja, dan "
     "pola kerja-istirahat; keluaran indeks ISBB, perbandingan terhadap "
     "nilai ambang batas, dan rekomendasi pengaturan waktu kerja."),
    ("Ventilasi Ruang Terbatas: ", "masukan volume ruang dan debit "
     "blower; keluaran waktu pertukaran udara dan perkiraan waktu "
     "pembersihan sebelum masuk, sebagai pendamping prosedur izin masuk "
     "ruang terbatas (Permenaker 11/2023)."),
    ("Fitur bersama: ", "hasil real-time tanpa tombol hitung, penjelasan "
     "rumus dan dasar regulasi di bawah setiap kalkulator, tombol salin "
     "hasil untuk ditempel ke laporan, dan tampilan yang nyaman di ponsel."),
    ("Skenario demo di porto: ", "pengunjung langsung mengubah angka dan "
     "melihat hasil serta status amannya berubah seketika — demo tercepat "
     "dipahami di antara keenam prototipe."),
])

h2("4.4  SMK3 Self-Assessment PP 50/2012")
bullets([
    ("Fitur inti: ", "pemilihan tingkat penilaian (awal, transisi, "
     "lanjutan); kuesioner kriteria SMK3 per elemen dengan pilihan "
     "terpenuhi, terpenuhi sebagian, atau belum; penskoran otomatis per "
     "elemen dan total; radar chart capaian; daftar kesenjangan yang "
     "belum terpenuhi; dan ringkasan kesiapan audit."),
    ("Fitur pendukung: ", "catatan bukti per kriteria, perbandingan hasil "
     "antarperiode penilaian, rekomendasi prioritas perbaikan berdasarkan "
     "kesenjangan terbesar, dan ekspor laporan ringkas untuk manajemen."),
    ("Peran pengguna: ", "tim K3 perusahaan sebagai penilai, dan "
     "manajemen sebagai penerima laporan."),
    ("Alur pemakaian: ", "pilih tingkat → jawab kuesioner per elemen → "
     "lihat skor dan radar chart → telusuri daftar kesenjangan → ekspor "
     "laporan untuk ditindaklanjuti."),
    ("Data yang dikelola: ", "kriteria SMK3, jawaban penilaian, catatan "
     "bukti, dan riwayat hasil antarperiode."),
    ("Skenario demo di porto: ", "data contoh perusahaan manufaktur "
     "dengan sebagian kriteria terisi, sehingga pengunjung langsung "
     "melihat radar chart dan daftar kesenjangannya, lalu dapat mengubah "
     "jawaban dan melihat skor bergerak."),
])

h2("4.5  Incident Investigation Wizard")
bullets([
    ("Fitur inti: ", "formulir kronologi kejadian (waktu, tempat, "
     "pekerjaan, saksi); penggalian 5 Why dalam pohon interaktif yang "
     "dapat bercabang; pemetaan faktor penyebab ke kategori fishbone "
     "(manusia, mesin, metode, material, lingkungan, pengukuran); diagram "
     "fishbone yang tergambar otomatis dari isian; perumusan CAPA dengan "
     "penanggung jawab dan tenggat; dan ekspor laporan investigasi."),
    ("Fitur pendukung: ", "templat investigasi per jenis kejadian, "
     "lampiran foto lokasi, penanda penyebab akar (root cause), dan "
     "pemantauan status CAPA sampai tertutup."),
    ("Peran pengguna: ", "tim investigasi (ketua dan anggota), "
     "penanggung jawab CAPA, dan manajemen."),
    ("Alur pemakaian: ", "catat kronologi → gali 5 Why sampai akar → "
     "petakan ke fishbone → rumuskan CAPA → pantau penutupan → ekspor "
     "laporan."),
    ("Data yang dikelola: ", "kejadian, kronologi, pohon penyebab, "
     "faktor fishbone, CAPA, dan lampiran."),
    ("Skenario demo di porto: ", "kasus contoh pekerja terpeleset di area "
     "basah yang digali sampai akar sistemiknya, bukan berhenti pada "
     "“pekerja ceroboh”."),
])

h2("4.6  AI Hazard Spotter (Eksperimental)")
bullets([
    ("Fitur inti: ", "unggah foto area kerja; deteksi potensi bahaya "
     "oleh model AI vision; anotasi penanda langsung pada foto; daftar "
     "temuan dengan tingkat keyakinan deteksi; dan saran pengendalian "
     "mengikuti hierarki pengendalian risiko (eliminasi, substitusi, "
     "rekayasa teknik, administratif, APD)."),
    ("Fitur pendukung: ", "foto contoh siap pakai untuk pengunjung yang "
     "tidak membawa foto, penjelasan mengapa suatu temuan dianggap "
     "berbahaya, dan tombol mengubah temuan menjadi draf laporan observasi."),
    ("Peran pengguna: ", "pengunjung demo dan petugas K3 yang meninjau "
     "hasil deteksi."),
    ("Alur pemakaian: ", "unggah atau pilih foto contoh → AI menganalisis "
     "→ temuan tampil teranotasi → pengguna meninjau dan memilih temuan "
     "yang valid → saran pengendalian ditampilkan."),
    ("Data yang dikelola: ", "foto unggahan (tidak disimpan permanen pada "
     "demo publik), hasil deteksi, dan umpan balik valid atau tidaknya "
     "temuan."),
    ("Skenario demo di porto: ", "tiga foto contoh area kerja dengan "
     "bahaya yang memang ditanam, sehingga pengunjung dapat menilai "
     "sendiri ketepatan deteksinya."),
    ("Label wajib: ", "demo eksperimental — hasil deteksi bukan pengganti "
     "inspeksi dan penilaian risiko oleh Ahli K3."),
])

h1("5  Urutan Pengerjaan dan Roadmap")
p("Urutan pengerjaan disusun dari yang paling cepat memberi bukti menuju "
  "yang paling dalam, agar portofolio selalu memiliki tambahan baru yang "
  "dapat ditunjukkan pada setiap tahap, bukan menunggu semuanya selesai.")
kit.caption_editorial(doc, "Tabel 2", "Roadmap pengerjaan prototipe")
kit.plain_table(doc,
    ["Tahap", "Prototipe", "Alasan Urutan"],
    [["1", "Kalkulator Rekayasa K3",
      "Paling kecil; cepat tayang; bukti sipil + K3"],
     ["2", "Near-Miss QR + Triage CAPA",
      "Dampak budaya K3 terbesar"],
     ["3", "LOTO Digital",
      "Bukti keseriusan risiko fatal"],
     ["4", "SMK3 Self-Assessment",
      "Bukti penguasaan regulasi dan audit"],
     ["5", "Investigation Wizard / AI Hazard Spotter",
      "Pendalaman dan faktor pembeda"]],
    [1.6, 5.6, 8.8],
    aligns=["center", "left", "left"])
p("Setiap tahap selesai dengan tiga hal: demo interaktif yang tayang di "
  "portofolio, studi kasus mini yang menyertainya, dan pengujian tampilan "
  "di ponsel maupun desktop sebelum dinyatakan selesai. Dengan ritme ini, "
  "portofolio tumbuh sebagai bukti yang hidup, bukan proyek yang "
  "dikerjakan diam-diam lalu diluncurkan sekaligus.")

h1("6  Format Tampil di Portofolio")
p("Prototipe-prototipe ini ditampilkan dalam seksi khusus “Prototipe "
  "Tools HSE” di website portofolio, terpisah dari K3Tools yang tetap "
  "berkedudukan sebagai produk flagship. Setiap prototipe tampil sebagai "
  "kartu proyek yang memuat empat unsur:")
bullets([
    ("Demo interaktif tertanam ", "— versi sandbox tanpa login dengan data "
     "contoh, dapat dicoba langsung di halaman portofolio."),
    ("Studi kasus mini ", "— masalah lapangan, solusi yang dibangun, dan "
     "hasil yang diharapkan, ditulis ringkas dalam dua bahasa (Indonesia "
     "dan Inggris) mengikuti tombol bahasa portofolio."),
    ("Dasar regulasi ", "— rujukan peraturan atau praktik baku yang "
     "menjadi landasan, agar substansi K3-nya terbaca jelas."),
    ("Stack teknologi ", "— teknologi yang dipakai, sebagai sinyal "
     "fullstack yang konkret."),
])
p("Format ini menjaga portofolio tetap rapi dan tidak terasa seperti "
  "etalase acak: satu produk besar yang matang, dikelilingi prototipe "
  "terarah yang masing-masing membuktikan kompetensi berbeda.")

h1("7  Risiko, Batasan, dan Kejujuran Klaim")
p("Ada tiga hal yang harus dijaga agar prototipe memperkuat, bukan "
  "melemahkan, kredibilitas. Pertama, kejujuran status: prototipe adalah "
  "prototipe — jangan mengklaimnya sebagai sistem yang telah dipakai "
  "perusahaan tertentu apabila belum. Manajer HSE menghargai kejujuran "
  "ini dan akan mengujinya dalam wawancara. Kedua, ketepatan substansi: "
  "angka ambang batas, kriteria SMK3, dan langkah isolasi LOTO harus "
  "benar menurut regulasi dan praktik baku; satu angka yang keliru dapat "
  "meruntuhkan kesan keseluruhan. Ketiga, keamanan demo: sandbox publik "
  "tidak boleh menyimpan data pribadi pengunjung, dan unggahan foto pada "
  "demo AI harus dijelaskan penggunaannya secara transparan.")
kit.note_block(doc, "Catatan",
               "Prinsip yang sama berlaku untuk status sertifikasi: "
               "pembinaan Calon Ahli K3 Umum telah selesai dan sertifikat "
               "penyelesaiannya telah diterima, sedangkan sertifikat resmi "
               "Kementerian Ketenagakerjaan RI masih dalam proses "
               "penerbitan. Portofolio dan seluruh prototipe harus "
               "menyatakan status ini apa adanya.")

h1("8  Kesimpulan dan Rekomendasi")
p("Portofolio yang dilirik bukanlah portofolio dengan tools terbanyak, "
  "melainkan yang setiap isinya membuktikan sesuatu yang dicari perekrut. "
  "Enam prototipe dalam dokumen ini dipilih karena masing-masing "
  "membuktikan hal berbeda — budaya keselamatan, pengendalian risiko "
  "fatal, perhitungan rekayasa, penguasaan regulasi, analisis akar "
  "masalah, dan inovasi AI — sambil tetap dapat didemokan langsung dan "
  "berlandaskan regulasi nyata.")
p("Rekomendasinya sederhana: mulai dari Kalkulator Rekayasa K3 sebagai "
  "bukti cepat, lanjutkan ke Near-Miss QR dan LOTO Digital sebagai dua "
  "bukti terberat, lalu lengkapi dengan SMK3 Self-Assessment. Dengan "
  "urutan itu, dalam beberapa tahap pengerjaan portofolio berubah dari "
  "“satu produk besar” menjadi peta kompetensi HSE fullstack yang utuh — "
  "dan itulah yang membuat perekrut berhenti, mencoba, dan mengingat.")

out = "/home/hatch/workspace/porto-ahmad-rizki/Rencana-Prototipe-Tools-HSE.docx"
doc.save(out)
print("tersimpan:", out)
