import { useEffect, useState } from "react";
import { ChevronDown, Expand, Play, X } from "lucide-react";
import { Parallax } from "@/components/Parallax";
import { BlurFade } from "@/components/ui/blur-fade";

/**
 * Seksi Prototipe Tools HSE — enam prototipe interaktif (Des 2026),
 * tema UI/UX berbeda-beda dalam satu keluarga Velvet Bordeaux.
 * Layout editorial bergantian, penjelasan lengkap per prototipe
 * (masalah, cara kerja, fitur, kemudahan bagi HSE), tangkapan HD
 * 3840×2400, demo live, dan animasi reveal/hover yang dinamis.
 */

interface Prototipe {
  slug: string;
  no: string;
  nama: { id: string; en: string };
  tema: { id: string; en: string };
  sinyal: string;
  ringkas: { id: string; en: string };
  masalah: { id: string; en: string };
  caraKerja: { id: string[]; en: string[] };
  fitur: { id: string[]; en: string[] };
  kemudahan: { id: string; en: string };
  dasar: string;
}

const PROTOTIPE: Prototipe[] = [
  {
    slug: "near-miss",
    no: "01",
    nama: { id: "Near-Miss QR + Triage CAPA", en: "Near-Miss QR + CAPA Triage" },
    tema: { id: "Papan Sinyal Budaya", en: "Culture Signal Board" },
    sinyal: "#E8A33D",
    ringkas: {
      id: "Mengubah laporan near miss dari formulir yang ditakuti menjadi sinyal budaya yang hidup.",
      en: "Turns near-miss reporting from a feared form into a living culture signal.",
    },
    masalah: {
      id: "Di banyak tempat kerja, near miss dan kondisi tidak aman tidak terlapor karena formulirnya ribet, pekerja takut disalahkan, dan laporan yang masuk tidak pernah terlihat tindak lanjutnya. Akibatnya bahaya baru ketahuan setelah menjadi insiden — padahal rasio Heinrich menunjukkan ratusan sinyal lemah mendahului satu kecelakaan serius.",
      en: "In many workplaces, near misses and unsafe conditions go unreported: forms are cumbersome, workers fear blame, and submitted reports vanish without visible follow-up. Hazards then surface only after an incident — even though hundreds of weak signals precede every serious accident.",
    },
    caraKerja: {
      id: [
        "Pekerja memindai QR di area kerja, mengisi laporan kurang dari 1 menit — bisa anonim, bisa dengan foto.",
        "Petugas K3 mentriage laporan di papan tiket dan menilai risikonya dengan matriks 5×5.",
        "CAPA ditugaskan ke penanggung jawab dengan tenggat; status bergerak Baru → Ditriage → Perbaikan → Tertutup.",
        "Dasbor menampilkan tren, peta sinyal per area, dan CAPA lewat tenggat sebagai leading indicator.",
      ],
      en: [
        "Workers scan the area QR code and report in under a minute — anonymous, with photo.",
        "The HSE officer triages tickets and scores risk on a 5×5 matrix.",
        "CAPAs are assigned with deadlines; status moves New → Triaged → Fixing → Closed.",
        "The dashboard shows trends, an area signal map, and overdue CAPAs as leading indicators.",
      ],
    },
    fitur: {
      id: ["Formulir QR tanpa login + opsi anonim", "Unggah foto bukti", "Papan tiket perforasi bernomor seri", "Matriks risiko 5×5 interaktif", "Penugasan CAPA bertenggat", "Peta grid sinyal 12 area", "Grafik tren 6 bulan", "Filter status, area, dan pencarian"],
      en: ["No-login QR form + anonymous option", "Photo evidence upload", "Perforated ticket board with serials", "Interactive 5×5 risk matrix", "Dated CAPA assignment", "12-area signal grid map", "6-month trend chart", "Status, area, and text filters"],
    },
    kemudahan: {
      id: "HSE tidak lagi mengejar laporan kertas: sinyal masuk sendiri, prioritas terlihat dari matriks risiko, dan manajemen melihat budaya melapor tumbuh lewat angka — bukan sekadar slogan safety.",
      en: "HSE stops chasing paper reports: signals arrive on their own, priorities are visible from the risk matrix, and management sees reporting culture grow in numbers — not slogans.",
    },
    dasar: "SMK3 PP 50/2012 · ISO 45001",
  },
  {
    slug: "loto",
    no: "02",
    nama: { id: "LOTO Digital — Energy Isolation Planner", en: "Digital LOTO — Energy Isolation Planner" },
    tema: { id: "Industrial Lockout", en: "Industrial Lockout" },
    sinyal: "#F2C230",
    ringkas: {
      id: "Isolasi energi yang terpandu langkah demi langkah sampai nol energi terverifikasi.",
      en: "Guided energy isolation, step by step, until zero energy is verified.",
    },
    masalah: {
      id: "Pekerjaan perawatan pada peralatan berenergi adalah salah satu penyebab kecelakaan fatal: titik isolasi terlewat, energi tersimpan (tekanan, gravitasi, panas) terlupakan, gembok dilepas orang lain, dan tidak ada catatan siapa mengisolasi apa. Prosedur LOTO di kertas sulit diaudit dan mudah dilompati.",
      en: "Maintenance on energised equipment is a leading fatal-accident cause: isolation points get missed, stored energy (pressure, gravity, heat) is forgotten, locks are removed by others, and nobody can prove who isolated what. Paper LOTO is hard to audit and easy to skip.",
    },
    caraKerja: {
      id: [
        "Pilih peralatan; sistem menampilkan semua sumber energinya — listrik, pneumatik, hidrolik, mekanik, gravitasi, termal.",
        "Checklist isolasi berjalan satu titik demi satu titik, tidak bisa melompat, masing-masing dengan QR lock/tag dan foto verifikasi.",
        "Verifikasi nol energi (coba start, ukur tegangan, buang tekanan sisa) menghasilkan segel NOL ENERGI TERVERIFIKASI.",
        "Pelepasan isolasi dipandu urutan terbalik; group lockout mencegah pelepasan selama gembok pribadi masih terpasang.",
      ],
      en: [
        "Pick the equipment; the system lists every energy source — electrical, pneumatic, hydraulic, mechanical, gravity, thermal.",
        "The isolation checklist runs point by point with no skipping, each with a QR lock/tag and photo verification.",
        "Zero-energy verification (try-start, voltage test, bleed pressure) issues the ZERO ENERGY VERIFIED seal.",
        "Release is guided in reverse order; group lockout blocks release while personal locks remain.",
      ],
    },
    fitur: {
      id: ["Register peralatan & sumber energi", "Checklist isolasi terpandu", "QR lock/tag per titik", "Foto verifikasi nol energi", "Group lockout (hasp)", "Dasbor isolasi aktif & overdue", "Audit trail lengkap", "Pelepasan urutan terbalik"],
      en: ["Equipment & energy-source register", "Guided isolation checklist", "Per-point QR lock/tag", "Zero-energy photo verification", "Group lockout (hasp)", "Active & overdue isolation dashboard", "Complete audit trail", "Reverse-order release"],
    },
    kemudahan: {
      id: "Petugas isolasi dipandu sistem, pengawas melihat status semua isolasi secara real-time, dan auditor mendapat jejak digital yang rapi — risiko energi tak terkendali turun drastis.",
      en: "Isolation officers are guided by the system, supervisors see every isolation in real time, and auditors get a clean digital trail — uncontrolled-energy risk drops sharply.",
    },
    dasar: "OSHA 1910.147 · Permenaker 38/2016",
  },
  {
    slug: "kalkulator",
    no: "03",
    nama: { id: "Kalkulator Rekayasa K3", en: "HSE Engineering Calculator" },
    tema: { id: "Engineering Instrument", en: "Engineering Instrument" },
    sinyal: "#3FA37C",
    ringkas: {
      id: "Empat instrumen hitung teknis K3 yang menjawab dalam hitungan detik, berdasar regulasi.",
      en: "Four technical HSE instruments that answer in seconds, grounded in regulation.",
    },
    masalah: {
      id: "Keputusan teknis K3 sering diambil dengan perkiraan: cukupkah jarak bebas jatuh dari ketinggian ini? Sudah melebihi NAB-kah paparan bising hari ini? Amankah iklim kerja untuk beban sedang? Hitungan manual lambat, rawan salah, dan jarang disertai dasar regulasinya saat ditanya auditor.",
      en: "Technical HSE decisions are often made by gut feel: is this fall clearance enough? Has today's noise exposure exceeded the limit? Is this heat stress safe for moderate work? Manual calculation is slow, error-prone, and rarely cited when auditors ask.",
    },
    caraKerja: {
      id: [
        "Pilih instrumen: Fall Clearance, Dosis Kebisingan, Iklim Kerja ISBB, atau Ventilasi Ruang Terbatas.",
        "Geser slider atau isi angka — hasil, status aman/melebihi, dan visualnya berubah real-time tanpa tombol hitung.",
        "Baca rumus dan dasar regulasinya tepat di bawah hasil; salin ringkasan hasil untuk ditempel ke laporan atau JSA.",
      ],
      en: [
        "Pick an instrument: Fall Clearance, Noise Dose, WBGT Heat Stress, or Confined-Space Ventilation.",
        "Drag sliders or type values — result, safe/exceeded status, and visuals update in real time.",
        "Read the formula and regulation basis under the result; copy the summary into reports or JSAs.",
      ],
    },
    fitur: {
      id: ["Fall clearance + skema garis berskala", "Dosis bising multi-segmen + gauge", "ISBB dalam/luar ruang + tabel NAB", "Ventilasi ruang terbatas (ACH/debit)", "Status aman–peringatan–melebihi", "Rumus & dasar regulasi terbuka", "Salin hasil satu klik", "Angka raksasa tabular, terbaca di lapangan"],
      en: ["Fall clearance + scaled line diagram", "Multi-segment noise dose + gauge", "Indoor/outdoor WBGT + limit table", "Confined-space ventilation (ACH/flow)", "Safe–warning–exceeded status", "Open formulas & regulation basis", "One-click result copy", "Giant tabular readouts for field use"],
    },
    kemudahan: {
      id: "Petugas HSE mengambil keputusan teknis yang dapat dipertanggungjawabkan di tempat, tanpa membuka buku regulasi dan kalkulator terpisah — cepat, konsisten, dan terdokumentasi.",
      en: "HSE officers make defensible technical decisions on the spot, without separate regulation books and calculators — fast, consistent, documented.",
    },
    dasar: "Permenaker 5/2018 · Permenaker 11/2023",
  },
  {
    slug: "smk3",
    no: "04",
    nama: { id: "SMK3 Self-Assessment", en: "SMK3 Self-Assessment" },
    tema: { id: "Audit Dossier", en: "Audit Dossier" },
    sinyal: "#858A92",
    ringkas: {
      id: "Memotret kesiapan SMK3 perusahaan sebelum auditor eksternal datang.",
      en: "A snapshot of SMK3 readiness before the external auditor arrives.",
    },
    masalah: {
      id: "Banyak perusahaan baru tahu kesenjangan SMK3-nya saat audit eksternal, ketika temuan sudah menjadi ketidaksesuaian resmi. Penilaian mandiri dengan spreadsheet sulit dibaca manajemen: skor per elemen tidak terlihat, prioritas perbaikan tidak jelas.",
      en: "Many companies discover their SMK3 gaps only during the external audit, when findings become official nonconformities. Spreadsheet self-assessments are hard for management to read: element scores and repair priorities stay invisible.",
    },
    caraKerja: {
      id: [
        "Pilih tingkat penilaian: Awal, Transisi, atau Lanjutan sesuai skala perusahaan.",
        "Jawab kriteria per elemen (Terpenuhi / Sebagian / Belum) sambil mencatat bukti objektifnya.",
        "Skor total, radar capaian lima elemen, dan daftar kesenjangan terhitung otomatis.",
        "Cetak laporan ringkas untuk manajemen dengan rekomendasi prioritas dari elemen terlemah.",
      ],
      en: [
        "Choose the assessment tier: Initial, Transitional, or Advanced, per company scale.",
        "Answer criteria per element (Met / Partial / Not yet) with objective evidence notes.",
        "Total score, five-element radar, and gap list compute automatically.",
        "Print a management summary with priorities from the weakest element.",
      ],
    },
    fitur: {
      id: ["Tiga tingkat PP 50/2012", "Kuesioner per elemen berkode kriteria", "Catatan bukti objektif", "Penskoran otomatis", "Radar capaian + garis target 85%", "Stempel skor kesiapan audit", "Daftar kesenjangan terurut", "Ekspor cetak bersih"],
      en: ["Three PP 50/2012 tiers", "Per-element coded criteria", "Objective evidence notes", "Automatic scoring", "Radar profile + 85% target line", "Audit-readiness score stamp", "Sorted gap list", "Clean print export"],
    },
    kemudahan: {
      id: "Tim K3 tahu persis elemen mana yang lemah dan apa yang harus diperbaiki lebih dulu, jauh sebelum audit — persiapan audit berubah dari panik menjadi terencana.",
      en: "The HSE team knows exactly which element is weak and what to fix first, long before the audit — preparation becomes planned instead of panicked.",
    },
    dasar: "PP 50/2012",
  },
  {
    slug: "investigasi",
    no: "05",
    nama: { id: "Incident Investigation Wizard", en: "Incident Investigation Wizard" },
    tema: { id: "Case File Forensik", en: "Forensic Case File" },
    sinyal: "#C0392B",
    ringkas: {
      id: "Investigasi yang menggali sampai akar sistemik, bukan berhenti di 'pekerja ceroboh'.",
      en: "Investigation that digs to systemic roots instead of stopping at 'worker carelessness'.",
    },
    masalah: {
      id: "Investigasi insiden sering berhenti pada penyebab permukaan — pekerja ceroboh, kurang hati-hati — sehingga CAPA-nya hanya teguran dan pelatihan ulang. Insiden yang sama berulang karena akar sistemiknya (jadwal, desain area, pengawasan) tidak pernah tersentuh.",
      en: "Incident investigations often stop at surface causes — careless worker, lack of attention — so CAPAs become warnings and retraining. The same incident repeats because systemic roots (schedules, area design, supervision) are never touched.",
    },
    caraKerja: {
      id: [
        "Susun kronologi dari kartu bukti berlabel nomor dan penanda jam kejadian.",
        "Gali pohon 5 Why yang bisa bercabang; tandai simpul penyebab akar dan faktor kontribusi.",
        "Petakan faktor ke fishbone 6M (Manusia, Mesin, Metode, Material, Lingkungan, Pengukuran) yang tergambar otomatis.",
        "Rumuskan CAPA yang mengacu ke penyebab akar, pantau tenggatnya, lalu cetak laporan investigasi.",
      ],
      en: [
        "Build the chronology from numbered evidence cards with event timestamps.",
        "Grow a branching 5-Why tree; mark root causes and contributing factors.",
        "Map factors onto an auto-drawn 6M fishbone (Man, Machine, Method, Material, Environment, Measurement).",
        "Define CAPAs tied to root causes, track deadlines, and print the investigation report.",
      ],
    },
    fitur: {
      id: ["Kronologi kartu bukti", "Pohon 5 Why interaktif bercabang", "Pin penyebab akar", "Fishbone 6M otomatis (SVG)", "Tautan akar → fishbone → CAPA", "Pemantauan tenggat CAPA", "Laporan investigasi siap cetak", "Contoh kasus sampai akar sistemik"],
      en: ["Evidence-card chronology", "Branching interactive 5-Why tree", "Root-cause pins", "Automatic 6M fishbone (SVG)", "Root → fishbone → CAPA links", "CAPA deadline tracking", "Print-ready investigation report", "Worked case to systemic roots"],
    },
    kemudahan: {
      id: "Tim investigasi dipandu berpikir seperti penyelidik: setiap kesimpulan tertaut ke bukti dan akar, CAPA menyasar sistemnya — peluang insiden berulang turun nyata.",
      en: "Investigation teams are guided to think like investigators: every conclusion links to evidence and roots, CAPAs target the system — repeat incidents drop for real.",
    },
    dasar: "PP 50/2012 · ISO 45001",
  },
  {
    slug: "ai-spotter",
    no: "06",
    nama: { id: "AI Hazard Spotter", en: "AI Hazard Spotter" },
    tema: { id: "Vision Scan · Eksperimental", en: "Vision Scan · Experimental" },
    sinyal: "#C9CDD4",
    ringkas: {
      id: "Mata kedua berbasis AI untuk membantu inspeksi visual area kerja.",
      en: "An AI second pair of eyes assisting visual work-area inspection.",
    },
    masalah: {
      id: "Inspeksi visual bergantung penuh pada ketajaman mata dan pengalaman petugas; bahaya seperti APD tidak lengkap, kabel terkelupas, atau akses terhalang mudah terlewat, terutama di area luas dan saat petugas lelah. Dokumentasi temuan pun sering tidak konsisten.",
      en: "Visual inspection depends entirely on the officer's eyes and experience; missing PPE, damaged cables, or blocked access are easily missed across wide areas or when fatigued. Finding documentation is often inconsistent too.",
    },
    caraKerja: {
      id: [
        "Pilih foto contoh area kerja atau unggah citra area sendiri.",
        "Tekan Pindai Bahaya: garis pindai menyapu, lalu bounding box muncul pada titik bahaya dengan label dan keyakinan.",
        "Tinjau tiap temuan: tingkat risiko, alasan berbahaya, dan saran pengendalian mengikuti hierarki lima tingkat.",
        "Beri umpan balik Tepat/Tidak Tepat — manusia tetap penentu akhir, AI hanya membantu melihat.",
      ],
      en: [
        "Pick a sample work-area image or upload your own.",
        "Press Scan: a scanline sweeps, then bounding boxes appear on hazards with labels and confidence.",
        "Review each finding: risk level, why it matters, and controls along the five-tier hierarchy.",
        "Give Right/Wrong feedback — humans stay the final judge; AI only helps see.",
      ],
    },
    fitur: {
      id: ["Tiga skenario area contoh", "Unggah citra sendiri", "Bounding box berlabel risiko", "Tingkat keyakinan deteksi", "Saran hierarki pengendalian 5 tingkat", "Sorot dua arah foto ↔ temuan", "Umpan balik tepat/tidak", "Label eksperimental yang jujur"],
      en: ["Three sample area scenarios", "Upload your own image", "Risk-labelled bounding boxes", "Detection confidence levels", "Five-tier control suggestions", "Two-way photo ↔ finding highlight", "Right/wrong feedback", "Honest experimental labelling"],
    },
    kemudahan: {
      id: "Inspeksi awal jadi lebih cepat dan konsisten, petugas pemula terbantu mengenali pola bahaya, dan temuan terdokumentasi rapi — dengan batas yang jelas bahwa ini alat bantu, bukan pengganti Ahli K3.",
      en: "Initial inspection gets faster and more consistent, junior officers learn hazard patterns, and findings are neatly documented — with a clear boundary: an aid, not an HSE replacement.",
    },
    dasar: "Hierarki pengendalian PP 50/2012",
  },
];

export function PrototipeSection({ lang }: { lang: "id" | "en" }) {
  const [aktif, setAktif] = useState<Prototipe | null>(null);
  const [terbuka, setTerbuka] = useState<string | null>(null);

  useEffect(() => {
    if (!aktif) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAktif(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aktif]);

  return (
    <section
      id="prototipe"
      aria-labelledby="prototipe-heading"
      className="mt-14 scroll-mt-24 sm:mt-24"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-[#A8ADB6]/16 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#A8ADB6]/80">
            {lang === "id" ? "Enam prototipe · Demo live · Bukan produk jadi" : "Six prototypes · Live demos · Not finished products"}
          </p>
          <h2
            id="prototipe-heading"
            className="mt-2 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#C4C9D1] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Enam masalah K3, <strong className="font-semibold text-[#F4F5F6]">enam prototipe</strong> untuk menjawabnya
              </>
            ) : (
              <>
                Six HSE problems, <strong className="font-semibold text-[#F4F5F6]">six prototypes</strong> answering them
              </>
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B9BEC6]">
            {lang === "id"
              ? "Di luar 18 modul Tools K3, saya menguji enam gagasan lain sebagai prototipe demo: near-miss QR, LOTO digital, kalkulator rekayasa, penilaian mandiri SMK3, wizard investigasi, dan pendeteksi bahaya AI (eksperimental). Masing-masing dijelaskan masalah, cara kerja, dan batasannya — dan semuanya bisa dicoba langsung."
              : "Beyond the 18 Tools K3 modules, I test six further ideas as demo prototypes: near-miss QR, digital LOTO, an engineering calculator, SMK3 self-assessment, an investigation wizard, and an AI hazard spotter (experimental). Each explains its problem, how it works, and its limits — and all can be tried live."}
          </p>
        </div>
        <p className="shrink-0 text-xs font-medium text-[#A8ADB6]/70">
          React · Tailwind · Demo live
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-12 lg:gap-16">
        {PROTOTIPE.map((p, i) => {
          const genap = i % 2 === 1;
          const buka = terbuka === p.slug;
          return (
            <BlurFade key={p.slug} inView offset={22}>
              <article className="group relative border-t border-[rgba(230,231,233,0.10)] pt-10 first:border-t-0 first:pt-0">
                <div className={`relative grid items-start gap-6 lg:grid-cols-12 lg:gap-10 ${genap ? "" : ""}`}>
                  {/* Gambar */}
                  <div className={`lg:col-span-7 ${genap ? "lg:order-2" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setAktif(p)}
                      className="relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)] text-left transition duration-300 hover:border-[rgba(230,231,233,0.28)]"
                      aria-label={`${lang === "id" ? "Perbesar tangkapan" : "Enlarge capture"} ${p.nama[lang]}`}
                    >
                      <Parallax speed={0.035} max={12} mobileMax={5} className="will-change-transform">
                        <img
                          src={`/images/prototipe/${p.slug}-1600.webp?v=carbon1`}
                          srcSet={`/images/prototipe/${p.slug}-480.webp?v=carbon1 480w, /images/prototipe/${p.slug}-1600.webp?v=carbon1 1600w`}
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          alt={`${p.nama[lang]} — ${p.tema[lang]}`}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                      </Parallax>
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D11]/88 to-transparent" />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[6px] bg-[#0B0D11]/80 px-2 py-1 text-[11px] font-medium text-[#E6E7E9] opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                        <Expand className="h-3 w-3" aria-hidden />
                        {lang === "id" ? "Perbesar" : "Enlarge"}
                      </span>
                    </button>
                    <p className="mt-2.5 flex flex-wrap items-baseline gap-x-2 font-mono text-[11px] text-[#A8ADB6]">
                      <span style={{ color: p.sinyal }}>{p.no}</span>
                      <span>{p.tema[lang]}</span>
                      <span aria-hidden>·</span>
                      <span>{lang === "id" ? "klik untuk perbesar" : "click to enlarge"}</span>
                    </p>
                  </div>

                  {/* Teks */}
                  <div className={`lg:col-span-5 ${genap ? "lg:order-1" : ""}`}>
                    <p className="text-xs font-medium text-[#A8ADB6]">
                      <span style={{ color: p.sinyal }}>{p.no}</span> — {p.tema[lang]}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold leading-tight text-[#F4F5F6] [font-family:'Bricolage_Grotesque',Manrope,sans-serif] tracking-[-0.02em] sm:text-3xl">
                      {p.nama[lang]}
                    </h3>
                    <p className="mt-2 text-base font-medium leading-relaxed text-[#E6E7E9]">{p.ringkas[lang]}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#B9BEC6]">{p.masalah[lang]}</p>

                    <div
                      className="mt-5 overflow-hidden border-t border-[rgba(230,231,233,0.10)] transition-all duration-500"
                      style={{ maxHeight: buka ? 1400 : 0, opacity: buka ? 1 : 0 }}
                    >
                      <div className="py-5">
                        <h4 className="text-[11px] font-medium text-[#A8ADB6]/85">
                          {lang === "id" ? "Cara Kerja" : "How It Works"}
                        </h4>
                        <ol className="mt-2.5 flex flex-col gap-2">
                          {p.caraKerja[lang].map((langkah, j) => (
                            <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-[#D8DBDF]">
                              <span
                                className="mt-0.5 w-5 shrink-0 font-mono text-[11px] font-semibold"
                                style={{ color: p.sinyal }}
                              >
                                {j + 1}
                              </span>
                              {langkah}
                            </li>
                          ))}
                        </ol>
                        <h4 className="mt-5 text-[11px] font-medium text-[#A8ADB6]/85">
                          {lang === "id" ? "Fitur Lengkap" : "Full Features"}
                        </h4>
                        <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                          {p.fitur[lang].map((f) => (
                            <li key={f} className="flex items-start gap-2 text-[13px] leading-snug text-[#B9BEC6]">
                              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full" style={{ background: p.sinyal }} />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <h4 className="mt-5 text-[11px] font-medium text-[#A8ADB6]/85">
                          {lang === "id" ? "Kemudahan bagi HSE" : "Ease for HSE"}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#D8DBDF]">{p.kemudahan[lang]}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={`https://prototipe-hse-rizki.vercel.app/${p.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E6E7E9] px-4 py-2.5 text-sm font-semibold text-[#0B0D11] transition duration-200 hover:bg-white"
                      >
                        <Play className="h-4 w-4" strokeWidth={2.4} aria-hidden />
                        {lang === "id" ? "Coba Demo Live" : "Try Live Demo"}
                      </a>
                      <button
                        type="button"
                        onClick={() => setTerbuka(buka ? null : p.slug)}
                        aria-expanded={buka}
                        className="inline-flex items-center gap-1.5 rounded-[10px] border border-[rgba(230,231,233,0.16)] px-4 py-2.5 text-sm font-medium text-[#E6E7E9] transition duration-200 hover:border-[rgba(230,231,233,0.36)]"
                      >
                        {buka
                          ? lang === "id" ? "Tutup Penjelasan" : "Close Explanation"
                          : lang === "id" ? "Penjelasan Lengkap" : "Full Explanation"}
                        <ChevronDown className={`h-4 w-4 transition duration-300 ${buka ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </div>
                    <p className="mt-4 text-[11px] font-medium text-[#A8ADB6]/70">
                      {lang === "id" ? "Dasar" : "Basis"} · {p.dasar} · React · Tailwind
                    </p>
                  </div>
                </div>
              </article>
            </BlurFade>
          );
        })}
      </div>

      <p className="mt-12 border-t border-[rgba(230,231,233,0.10)] pt-4 text-xs text-[#A8ADB6]">
        {lang === "id"
          ? "Prototipe portofolio — demo interaktif dengan data contoh, belum dipakai perusahaan, dan bukan pengganti penilaian Ahli K3"
          : "Portfolio prototypes — interactive demos with sample data, not yet used by a company, and not a substitute for HSE professional judgement"}
      </p>

      {aktif && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={aktif.nama[lang]}
          className="fixed inset-0 z-[90] flex flex-col bg-[#060709]/96 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setAktif(null)}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3">
            <p className="min-w-0 truncate text-sm font-semibold text-[#F4F5F6] sm:text-base">
              {aktif.no} · {aktif.nama[lang]}
              <span className="ml-2 font-mono text-[10px] font-normal " style={{ color: aktif.sinyal }}>
                {aktif.tema[lang]}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setAktif(null)}
              className="shrink-0 rounded-[8px] border border-[#A8ADB6]/25 bg-[#171A21] p-2 text-[#E6E7E9] transition hover:bg-[#333943]"
              aria-label={lang === "id" ? "Tutup" : "Close"}
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-6xl flex-1 items-start justify-center overflow-auto" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/images/prototipe/${aktif.slug}-4k.webp?v=carbon1`}
              alt={`${aktif.nama[lang]} — ${aktif.tema[lang]} (3840×2400)`}
              className="w-full rounded-[8px] border border-[#A8ADB6]/20 shadow-[0_32px_80px_-24px_rgba(0,0,0,.9)]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
