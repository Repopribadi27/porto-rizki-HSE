export type Lang = "id" | "en";

export interface CaseStudy {
  id: string;
  category: "field" | "tech";
  year: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  location: string;
  image: string;
  imagePosition?: string;
  overview: Record<Lang, string>;
  hazards: Record<Lang, string[]>;
  controls: Record<Lang, string[]>;
  outcome: Record<Lang, string>;
  metrics: { label: Record<Lang, string>; value: string }[];
}

export interface HeroQueryAnswer {
  id: string;
  pill: Record<Lang, string>;
  prompt: Record<Lang, string>;
  answer: Record<Lang, string>;
}

export interface ShowcaseScenario {
  id: string;
  chip: Record<Lang, string>;
  hierarchyLabel: Record<Lang, string>;
  riskBefore: number;
  riskAfter: number;
  inputPreview: Record<Lang, string>;
  checks: Record<Lang, string[]>;
  calloutTop: Record<Lang, string>;
  calloutMidA: Record<Lang, string>;
  calloutMidB: Record<Lang, string>;
  statusLabel: Record<Lang, string>;
  exportFile: string;
  image: string;
  imagePosition?: string;
}

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export const HERO_QUERIES: HeroQueryAnswer[] = [
  {
    id: "ak3u-smk3",
    pill: { id: "SMK3 & AK3U", en: "SMK3 & AK3U" },
    prompt: {
      id: "Bagaimana materi AK3U diterapkan dalam pekerjaan sehari-hari?",
      en: "How do you apply your AK3U training in day-to-day work?",
    },
    answer: {
      id: "Saya menggunakan UU No. 1/1970 dan PP No. 50/2012 sebagai acuan inspeksi harian, penyusunan IBPR/HIRADC, izin kerja (PTW), dan pelaporan P2K3.",
      en: "I use Law No. 1/1970 and PP No. 50/2012 as references for daily inspections, IBPR/HIRADC, work permits (PTW), and P2K3 reporting.",
    },
  },
  {
    id: "permit-highrisk",
    pill: { id: "Izin Kerja (PTW) & Lifting", en: "Work Permits & Lifting" },
    prompt: {
      id: "Bagaimana Anda mengendalikan pekerjaan berisiko tinggi?",
      en: "How do you control high-risk work?",
    },
    answer: {
      id: "Saya memeriksa kesesuaian metode kerja dengan kondisi lapangan, memastikan syarat izin kerja (PTW) terpenuhi untuk pekerjaan di ketinggian, ruang terbatas, penggalian, pekerjaan panas, dan pengangkatan, serta menetapkan zona eksklusi.",
      en: "I check the work method against actual site conditions, make sure work permit (PTW) requirements are met for work at height, confined space, excavation, hot work, and lifting, and set up exclusion zones.",
    },
  },
  {
    id: "tools-k3-suite",
    pill: { id: "Platform Tools K3 (18 Modul)", en: "Tools K3 Suite (18 Modules)" },
    prompt: {
      id: "Apa manfaat Tools K3 untuk tim HSE?",
      en: "How does Tools K3 help an HSE team?",
    },
    answer: {
      id: "Tools K3 mengumpulkan pencatatan K3 dalam satu aplikasi: skor kesiapan, checklist shift 17 titik, Kanban CAPA, matriks IBPR 5×5, kalkulator FR/SR PER.03/MEN/1998, dan ekspor laporan P2K3.",
      en: "Tools K3 keeps safety records in one application: readiness score, 17-point shift checklist, CAPA Kanban, 5×5 IBPR matrix, PER.03/MEN/1998 FR/SR calculator, and P2K3 report export.",
    },
  },
  {
    id: "ai-safety-ops",
    pill: { id: "AI Audit RKS & P2H", en: "AI RKS Audit & P2H" },
    prompt: {
      id: "Untuk apa Python & AI Anda gunakan di pekerjaan K3?",
      en: "How do you use Python and AI in safety work?",
    },
    answer: {
      id: "Saya menggunakan LLM dan skrip Python untuk menyaring klausul K3 dari dokumen RKS/SOP menjadi bahan JSA dan toolbox meeting, serta membantu pencatatan P2H alat dan APD.",
      en: "I use LLMs and Python scripts to extract safety requirements from RKS/SOP documents into JSA and toolbox meeting material, and to support equipment (P2H) and PPE records.",
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "hazard-perimeter-k3",
    category: "field",
    year: "2025",
    tag: { id: "Lapangan · Area Berisiko", en: "Field · High-Risk Area" },
    title: {
      id: "Pengawasan Pekerjaan Berisiko & Pengamanan Area",
      en: "High-Risk Work Supervision & Area Safety",
    },
    subtitle: {
      id: "Izin Kerja (PTW), Barikade & Kepatuhan APD",
      en: "Work Permits, Barricades & PPE Compliance",
    },
    location: "Operasional Proyek Infrastruktur · 2025",
    image: "/images/hse-excavation.webp",
    imagePosition: "50% 38%",
    overview: {
      id: "Mengawasi keselamatan harian di area galian terbuka dan struktur berisiko tinggi, serta menyusun laporan K3 harian–mingguan. Pemeriksaan meliputi stabilitas area kerja, penumpukan material, dan akses keluar-masuk pekerja.",
      en: "Supervised daily safety in open excavation and high-risk structure areas and prepared daily–weekly safety reports, checking work-area stability, material stacking, and worker access.",
    },
    hazards: {
      id: [
        "Potensi ketidakstabilan area kerja terbuka dan risiko jatuh di tepi perimeter",
        "Penumpukan material yang memicu beban tepi berlebih dan hambatan jalur evakuasi",
        "Pekerja memasuki area berisiko tanpa otorisasi Izin Kerja & APD spesifik",
      ],
      en: [
        "Open-zone ground instability and unprotected perimeter fall exposure",
        "Improper spoil/material placement creating surcharge load and egress blockages",
        "Crew entry into restricted zones without valid Work Permits or required PPE",
      ],
    },
    controls: {
      id: [
        "Inspeksi visual menyeluruh kondisi zona kerja dan jalur aman sebelum shift dimulai",
        "Pemasangan barikade dan rambu peringatan, serta pemeriksaan APD",
        "Verifikasi Izin Kerja Harian serta konsolidasi laporan K3 rutin bagi manajemen",
      ],
      en: [
        "Comprehensive pre-shift visual inspection of perimeter stability and safe access",
        "Warning barricading, exclusion demarcation, and mandatory pre-entry PPE audit",
        "Daily Permit-to-Work sign-off and consolidated readiness logs for management",
      ],
    },
    outcome: {
      id: "Pekerjaan selesai sesuai prosedur, tanpa insiden tercatat, dan izin kerja terpenuhi.",
      en: "Work was completed according to procedure, with no recorded incidents and work permits in place.",
    },
    metrics: [
      { label: { id: "Pendekatan", en: "Framework" }, value: "PTW & HIRADC" },
      { label: { id: "Standar Kerja", en: "Compliance" }, value: "UU 1/1970 & SMKK" },
      { label: { id: "Capaian", en: "Record" }, value: "0 Insiden" },
    ],
  },
  {
    id: "rigging-exclusion",
    category: "field",
    year: "2025",
    tag: { id: "Alat Berat & Pengangkatan", en: "Heavy Equipment & Lifting" },
    title: {
      id: "Keselamatan Pengangkatan Beban & Zona Eksklusi",
      en: "Heavy Lifting Safety & Exclusion Zone",
    },
    subtitle: {
      id: "Pemeriksaan Metode Pengangkatan & Zona Eksklusi",
      en: "Pre-Lift Checks & Exclusion Zone",
    },
    location: "Operasi Lifting & Material Berat · 2025",
    image: "/images/hse-rigging.webp",
    imagePosition: "50% 25%",
    overview: {
      id: "Memeriksa kesesuaian metode kerja dengan kondisi lapangan sebelum pengangkatan material berat, untuk menghindari penyesuaian beban saat tergantung dan memastikan jalur angkat bebas dari pekerja.",
      en: "Checked the lifting method against actual site conditions before lifting heavy materials, to avoid adjusting suspended loads and to keep the lifting path clear of workers.",
    },
    hazards: {
      id: [
        "Paparan ayunan beban menggantung (suspended load) di sekitar lintasan pekerja",
        "Risiko titik jepit (pinch-point) tangan & tubuh saat penyetelan beban berat",
        "Hambatan penumpuan akibat ketidaksiapan landasan operasi alat angkat",
      ],
      en: [
        "Suspended load swing hazards intersecting active worker walkways",
        "Hand and body pinch-point injuries during heavy element alignment",
        "Unverified landing bearings forcing risky mid-lift rigging corrections",
      ],
    },
    controls: {
      id: [
        "Verifikasi kesiapan landasan tumpu & kesesuaian metode aman sebelum mobilisasi",
        "Penetapan zona eksklusi bebas personel di sepanjang radius ayunan boom & sling",
        "Komunikasi terkoordinasi signalman–operator hingga material terkunci aman",
      ],
      en: [
        "Pre-lift ground bearing inspection and lifting sequence sign-off",
        "Strict personnel exclusion radius enforced throughout crane swing arc",
        "Coordinated signalman-to-operator control until final safe load landing",
      ],
    },
    outcome: {
      id: "Pengangkatan berjalan sesuai rencana, tanpa near-miss tercatat.",
      en: "Lifting was completed as planned, with no recorded near-misses.",
    },
    metrics: [
      { label: { id: "Kontrol Utama", en: "Core Gate" }, value: "Zona Eksklusi" },
      { label: { id: "Verifikasi", en: "Check" }, value: "Pre-Lift Audit" },
      { label: { id: "Hasil", en: "Safety" }, value: "0 Near-Miss" },
    ],
  },
  {
    id: "ai-rks-hiradc",
    category: "tech",
    year: "2023–2026",
    tag: { id: "AI & Python", en: "AI & Python" },
    title: {
      id: "Penyaringan Klausul RKS dengan AI & Penyusunan HIRADC",
      en: "AI-Assisted RKS Clause Screening & HIRADC Preparation",
    },
    subtitle: {
      id: "Dari Syarat K3 di Kontrak Menjadi Bahan JSA & Toolbox Meeting",
      en: "From Contract Safety Requirements to JSA & Toolbox Material",
    },
    location: "Proyek Pribadi · Digital HSE",
    image: "/images/hse-audit.webp",
    imagePosition: "50% 42%",
    overview: {
      id: "Membuat alur kerja LLM dan skrip Python untuk membaca dokumen RKS, SOP, dan syarat kontrak, lalu menyusun daftar bahaya HIRADC dan bahan toolbox meeting.",
      en: "Built LLM and Python workflows to read RKS, SOP, and contract documents and prepare HIRADC hazard lists and toolbox meeting material.",
    },
    hazards: {
      id: [
        "Persyaratan K3 spesifik & prosedur tanggap darurat terlewat di balik ratusan halaman",
        "Waktu patroli lapangan terkuras oleh penyusunan administrasi JSA secara manual",
        "Perbedaan pemahaman standar pengawasan antar tim lintas shift & subkontraktor",
      ],
      en: [
        "Critical safety clauses and emergency gates buried in lengthy documentation",
        "Field supervision hours drained by repetitive manual JSA drafting",
        "Inconsistent hazard communication across rotating shifts and contractors",
      ],
    },
    controls: {
      id: [
        "Pipeline LLM terstruktur yang mengekstrak klausul APD, PTW & aturan kritis otomatis",
        "Pemetaan bahaya berbasis Hierarki Pengendalian (PP 50/2012) ke format siap cetak",
        "Validasi Python guna mendeteksi item pencegahan yang belum terpenuhi pra-shift",
      ],
      en: [
        "Structured LLM parsing isolating mandatory PPE, PTW, and emergency standards",
        "Automated mapping onto Hierarchy of Controls ready for morning briefings",
        "Python validation flagging incomplete safety prerequisites before mobilization",
      ],
    },
    outcome: {
      id: "Persiapan materi toolbox meeting menjadi lebih cepat dan konsisten.",
      en: "Toolbox meeting preparation became faster and more consistent.",
    },
    metrics: [
      { label: { id: "Teknologi", en: "Stack" }, value: "LLM & Python" },
      { label: { id: "Keluaran", en: "Output" }, value: "HIRADC & JSA" },
      { label: { id: "Cakupan", en: "Scope" }, value: "RKS & SOP" },
    ],
  },
  {
    id: "tools-k3-platform",
    category: "tech",
    year: "2024–2026",
    tag: { id: "Platform Web · Tools K3 (18 Modul)", en: "Web Platform · Tools K3 (18 Modules)" },
    title: {
      id: "Platform Web Tools K3 untuk Tim HSE",
      en: "Tools K3 — 18-Module Web Application for HSE Teams",
    },
    subtitle: {
      id: "Digitalisasi Skor Kesiapan, Shift 17 Titik, IBPR 5×5 & Statistik PER.03/MEN/1998",
      en: "Digital Readiness Gauge, 17-Pt Patrols, 5×5 IBPR & Statutory Analytics",
    },
    location: "Aplikasi Web (Offline & Cloud)",
    image: "/images/tools-k3/01-dashboard-dark-4k.webp?v=carbon1",
    imagePosition: "50% 0%",
    overview: {
      id: "Mengembangkan Tools K3, aplikasi web dengan 18 modul untuk HSE Officer: inspeksi shift, izin kerja (PTW), register APAR, dan statistik kecelakaan sesuai ketentuan Kemenaker.",
      en: "Developed Tools K3, a web application with 18 modules for HSE officers: shift inspections, work permits (PTW), extinguisher register, and accident statistics following Kemenaker rules.",
    },
    hazards: {
      id: [
        "Data temuan inspeksi, APAR kedaluwarsa, dan APD tercecer di berbagai spreadsheet terpisah",
        "Kesalahan hitung manual rumus Frequency Rate (FR) dan Severity Rate (SR) tahunan",
        "Keterlambatan deteksi temuan overdue dan masa berlaku Izin Kerja Berisiko Tinggi",
      ],
      en: [
        "Safety findings, APAR expiry dates, and PPE logs fragmented across isolated spreadsheets",
        "Manual calculation errors in annual Frequency Rate (FR) and Severity Rate (SR) compliance",
        "Delayed visibility on overdue CAPAs and active high-risk Work Permit expirations",
      ],
    },
    controls: {
      id: [
        "Pusat komando Skor Kesiapan K3 (0–100 PTS) lengkap dengan simulasi pemulihan poin",
        "18 modul terhubung dari Checklist Shift 17 Titik, Matriks IBPR 5×5 hingga Laporan P2K3",
        "Arsitektur Offline-First + Cloud Sync serta ekspor satu klik ke Excel & PDF siap cetak",
      ],
      en: [
        "Real-time 0–100 PTS Safety Readiness gauge with point-recovery simulator",
        "18 linked modules spanning 17-pt patrols, 5×5 IBPR matrices, and P2K3 reports",
        "Offline-First architecture paired with Cloud sync and one-click Excel/PDF exports",
      ],
    },
    outcome: {
      id: "Membantu pencatatan K3 harian sampai laporan tahunan, mengacu pada 27 regulasi Kemenaker RI.",
      en: "Supports daily safety records through annual reporting, referencing 27 Kemenaker RI regulations.",
    },
    metrics: [
      { label: { id: "Kapasitas", en: "Scale" }, value: "18 Modul K3" },
      { label: { id: "Kalkulasi", en: "Engine" }, value: "PER.03/MEN/1998" },
      { label: { id: "Mode Kerja", en: "Resilience" }, value: "Offline & Cloud" },
    ],
  },
];

export const SHOWCASE_SCENARIOS: ShowcaseScenario[] = [
  {
    id: "ibpr-field",
    chip: { id: "Patroli Shift & IBPR", en: "Shift Patrol & IBPR" },
    hierarchyLabel: { id: "5 Hierarki K3: Eliminasi s.d. APD", en: "5-Tier Controls: Elimination to PPE" },
    riskBefore: 16,
    riskAfter: 3,
    inputPreview: {
      id: "checklist awal shift 17 titik: kondisi area kerja, isolasi energi/LOTO, barikade tepi & kepatuhan APD...",
      en: "17-point shift check: housekeeping, energy isolation/LOTO, perimeter barricades & full PPE gate...",
    },
    checks: {
      id: [
        "Verifikasi kondisi fisik area kerja, housekeeping & bebas potensi jatuh/runtuh",
        "Barikade perimeter, rambu peringatan K3, dan kelengkapan APD spesifik area aktif",
        "Pengesahan Izin Kerja (PTW) ditandatangani sebelum personel memasuki zona kerja",
      ],
      en: [
        "Physical work-zone stability, housekeeping & fall/collapse hazard screening passed",
        "Perimeter demarcation, warning signage & task-specific PPE compliance verified",
        "Active Permit-to-Work (PTW) authorized prior to crew deployment",
      ],
    },
    calloutTop: { id: "AREA BERISIKO TINGGI", en: "HIGH-RISK AREA" },
    calloutMidA: { id: "INSPEKSI FISIK 17 TITIK", en: "17-PT ZONE INSPECTION" },
    calloutMidB: { id: "IZIN KERJA AKTIF", en: "WORK PERMIT ACTIVE" },
    statusLabel: { id: "Skor risiko turun 81% setelah pengendalian", en: "Risk score down 81% after controls" },
    exportFile: "HIRADC_Patroli_Shift_K3.pdf",
    image: "/images/hse-excavation.webp",
    imagePosition: "50% 38%",
  },
  {
    id: "lifting-ptw",
    chip: { id: "Operasi Angkat & Alat", en: "Lifting & Equipment K3" },
    hierarchyLabel: { id: "Zona Eksklusi & P2H Alat", en: "Exclusion & Pre-Use P2H" },
    riskBefore: 20,
    riskAfter: 4,
    inputPreview: {
      id: "audit pra-operasi alat angkat & P2H harian: sling/shackle layak, radius ayunan bebas pekerja, rem & alarm aktif...",
      en: "pre-lift equipment P2H audit: rigging shackles certified, boom swing excluded, brakes & alarms pass...",
    },
    checks: {
      id: [
        "Log P2H harian peralatan angkat, hidrolik & aksesoris rigging dinyatakan laik fungsi",
        "Zona eksklusi bebas pekerja di bawah beban menggantung ditetapkan di lapangan",
        "Briefing koordinasi signalman–operator serta jalur bebas titik jepit terkunci",
      ],
      en: [
        "Daily heavy equipment P2H & certified rigging hardware verified operational",
        "Strict no-go crew exclusion zone enforced around suspended load swing arc",
        "Coordinated signalman-operator clearance minimizing pinch-point hazards",
      ],
    },
    calloutTop: { id: "KESELAMATAN RIGGING & ALAT BERAT", en: "CRANE, RIGGING & P2H GATE" },
    calloutMidA: { id: "LOG P2H & CEK RIGGING", en: "P2H & RIGGING CHECK" },
    calloutMidB: { id: "ZONA EKSKLUSI DITETAPKAN", en: "EXCLUSION ZONE SET" },
    statusLabel: { id: "Protokol JSA & P2H aktif · 0 near-miss", en: "JSA & P2H active · 0 near-misses" },
    exportFile: "JSA_Lifting_P2H_Checklist.pdf",
    image: "/images/hse-rigging.webp",
    imagePosition: "50% 25%",
  },
  {
    id: "ai-tools-k3",
    chip: { id: "AI Audit & Tools K3", en: "AI Audit & Tools K3" },
    hierarchyLabel: { id: "SMK3 & Otomasi Administrasi", en: "SMK3 & AI Automation" },
    riskBefore: 15,
    riskAfter: 2,
    inputPreview: {
      id: "ekstrak klausul wajib PP 50/2012 & RKS tebal via LLM/Python -> sinkronisasi otomatis ke modul Tools K3...",
      en: "extract mandatory PP 50/2012 clauses via LLM/Python -> sync directly into Tools K3 modules...",
    },
    checks: {
      id: [
        "Agen AI menyaring pasal keselamatan kritis, APD & aturan darurat dokumen RKS/SOP",
        "Integrasi jadwal P2H, masa berlaku APAR PER.04/1980 & stok APD dalam Tools K3",
        "Materi Toolbox Meeting pagi serta rekap statistik PER.03/MEN/1998 siap ekspor",
      ],
      en: [
        "AI agent extracts mandatory K3 clauses, PPE & emergency gates from spec PDFs",
        "Synced P2H schedules, APAR PER.04/1980 expiry & PPE stock in Tools K3",
        "Concise morning Toolbox packs and PER.03/MEN/1998 stats ready to export",
      ],
    },
    calloutTop: { id: "DOKUMEN RKS & TOOLS K3", en: "RKS DOCUMENTS & TOOLS K3" },
    calloutMidA: { id: "SPESIFIKASI RKS & SOP", en: "RAW SAFETY SPECS" },
    calloutMidB: { id: "MATRIKS HIRADC & TBM SIAP", en: "HIRADC & TBM READY" },
    statusLabel: { id: "Audit klausul SMK3 & sinkron Tools K3 selesai", en: "SMK3 clause audit & sync complete" },
    exportFile: "Laporan_SMK3_ToolsK3.json",
    image: "/images/hse-audit.webp",
    imagePosition: "50% 42%",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      id: "Apakah Anda memiliki sertifikasi Ahli K3 Umum (AK3U) Kemenaker RI?",
      en: "Do you hold an official General OHS Expert (AK3U) Kemenaker RI certification?",
    },
    a: {
      id: "Ya. Saya menyelesaikan pembinaan dan sertifikasi Ahli K3 Umum (AK3U) Kemenaker RI melalui PJK3 Mutiara Mutu Sertifikasi. Materinya mencakup UU No. 1/1970, SMK3 PP No. 50/2012, serta K3 konstruksi, mekanik, lingkungan kerja, listrik, dan kebakaran. Sertifikat resmi Kemenaker sedang dalam proses penerbitan.",
      en: "Yes. I completed the Kemenaker RI General OHS Expert (AK3U) training and certification through PJK3 Mutiara Mutu Sertifikasi, covering Law No. 1/1970, SMK3 PP 50/2012, and construction, mechanical, work-environment, electrical, and fire safety. The official Kemenaker certificate is being issued.",
    },
  },
  {
    q: {
      id: "Apa saja isi Tools K3 yang Anda bangun?",
      en: "What does your Tools K3 application include?",
    },
    a: {
      id: "Tools K3 adalah aplikasi web berisi 18 modul untuk membantu pekerjaan HSE Officer, antara lain skor kesiapan K3, checklist shift 17 titik, Kanban temuan CAPA, matriks IBPR 5×5, kalkulator statistik kecelakaan (PER.03/MEN/1998), izin kerja (PTW), register APAR (PER.04/MEN/1980), dan referensi 27 regulasi Kemenaker. Bisa digunakan offline.",
      en: "Tools K3 is a web application with 18 modules to support HSE officers, including a safety readiness score, 17-point shift checklist, CAPA findings Kanban, 5×5 IBPR matrix, accident statistics calculator (PER.03/MEN/1998), work permits (PTW), extinguisher register (PER.04/MEN/1980), and references to 27 Kemenaker regulations. It can be used offline.",
    },
  },
  {
    q: {
      id: "Di sektor apa saja Anda bersedia bekerja?",
      en: "Which sectors are you willing to work in?",
    },
    a: {
      id: "Saya bersedia bekerja di manufaktur, konstruksi, pertambangan/energi, maupun pergudangan dan logistik. Bekal saya adalah sertifikasi AK3U, latar belakang S1 Teknik Sipil, dan pengalaman pengawasan pekerjaan berisiko tinggi.",
      en: "I am willing to work in manufacturing, construction, mining/energy, and warehousing/logistics. My background is AK3U certification, a civil engineering degree, and experience supervising high-risk work.",
    },
  },
  {
    q: {
      id: "Apa manfaat kemampuan Python & AI Anda bagi perusahaan?",
      en: "How do your Python and AI skills benefit an employer?",
    },
    a: {
      id: "Pekerjaan administrasi K3 sering memakan waktu. Saya bisa membantu dengan tools digital seperti Tools K3 dan otomasi Python/LLM untuk menyaring klausul RKS/SOP menjadi bahan JSA, sehingga tim punya lebih banyak waktu untuk patroli dan pembinaan di lapangan.",
      en: "Safety administration often takes a lot of time. I can help with digital tools such as Tools K3 and Python/LLM automation to extract RKS/SOP clauses into JSA material, giving the team more time for patrols and coaching in the field.",
    },
  },
  {
    q: {
      id: "Di mana domisili Anda dan apakah bersedia ditempatkan di luar kota?",
      en: "Where are you based, and are you willing to relocate?",
    },
    a: {
      id: "Saya berdomisili di Tuban dan Surabaya, Jawa Timur, dan bersedia ditempatkan di wilayah lain di Indonesia sesuai kebutuhan perusahaan.",
      en: "I am based in Tuban and Surabaya, East Java, and I am willing to be placed elsewhere in Indonesia as needed.",
    },
  },
];

export const MARQUEE_SAFETY_STANDARDS = [
  "AK3U Kemenaker RI",
  "UU No. 1 Tahun 1970",
  "SMK3 PP No. 50/2012",
  "PER.03/MEN/1998 (FR/SR)",
  "PER.04/MEN/1980 (APAR)",
  "Permenaker 5/2018 (NAB)",
  "IBPR / HIRADC 5×5",
  "Permit to Work (PTW)",
  "Job Safety Analysis (JSA)",
  "P2H & Alat Berat",
  "LOTO & Ruang Terbatas",
  "Tools K3 (18 Modul)",
];

export interface FieldPhoto {
  id: string;
  /** Varian utama (1080 px) untuk desktop / retina. */
  image: string;
  /** Varian ringan (540 px) untuk layar kecil. */
  imageSmall: string;
  width: number;
  height: number;
  chip: Record<Lang, string>;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export const FIELD_GALLERY: FieldPhoto[] = [
  {
    id: "inspection-checklist",
    image: "/images/field/01-inspection-checklist.webp",
    imageSmall: "/images/field/01-inspection-checklist-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Inspeksi K3", en: "HSE Inspection" },
    title: {
      id: "Verifikasi Checklist & Dokumen Izin Kerja",
      en: "Checklist & Permit Document Verification",
    },
    caption: {
      id: "Pemeriksaan langsung dokumen izin kerja dan checklist inspeksi sebelum pekerjaan berisiko tinggi dimulai.",
      en: "Hands-on review of permit documents and inspection checklists before high-risk work begins.",
    },
    alt: {
      id: "Petugas K3 berhelm putih memeriksa checklist izin kerja di area plant",
      en: "OSH officer in a white helmet reviewing a work permit checklist on site",
    },
  },
  {
    id: "site-patrol",
    image: "/images/field/02-site-patrol.webp",
    imageSmall: "/images/field/02-site-patrol-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Patroli Area", en: "Area Patrol" },
    title: {
      id: "Patroli Plant & Observasi Bahaya",
      en: "Plant Patrol & Hazard Observation",
    },
    caption: {
      id: "Penelusuran area kerja untuk mencatat kondisi tidak aman, akses terbatas, dan kesiapan jalur evakuasi.",
      en: "Walking the work area to log unsafe conditions, restricted access, and evacuation route readiness.",
    },
    alt: {
      id: "Petugas HSE berjaket merah berpatroli di area plant industri dengan dokumen di tangan",
      en: "HSE officer in a red jacket patrolling an industrial plant area holding documents",
    },
  },
  {
    id: "hse-officer",
    image: "/images/field/03-hse-officer.webp",
    imageSmall: "/images/field/03-hse-officer-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Identitas HSE", en: "HSE Identity" },
    title: {
      id: "Identifikasi Personel K3 di Area Kerja",
      en: "On-Site HSE Personnel Identification",
    },
    caption: {
      id: "Atribut HSE, helm bersertifikat, dan jalur komunikasi radio aktif sebagai penanda personel K3 yang mudah dikenali.",
      en: "HSE insignia, certified helmet, and a live radio channel keep safety personnel identifiable on the work front.",
    },
    alt: {
      id: "Tampak belakang petugas HSE berjaket merah dengan tulisan HSE dan helm proyek putih",
      en: "Rear view of an HSE officer in a red jacket with HSE lettering and a white hard hat",
    },
  },
];

export interface SiteMetric {
  id: string;
  value: number;
  /** Satuan yang mengikuti angka, mis. "%". */
  suffix?: string;
  label: Record<Lang, string>;
  detail: Record<Lang, string>;
}

/**
 * Angka ringkas yang seluruhnya berasal dari isi portofolio ini
 * (Tools K3 18 modul, 27 regulasi, patroli 17 titik, streak 14 hari,
 * kepatuhan APD, dan rekor near-miss), bukan klaim baru.
 */
export const SITE_METRICS: SiteMetric[] = [
  {
    id: "tools-modules",
    value: 18,
    label: { id: "Modul Tools K3", en: "Tools K3 Modules" },
    detail: { id: "Aplikasi web Tools K3", en: "Tools K3 web application" },
  },
  {
    id: "regulations",
    value: 27,
    label: { id: "Regulasi RI Terindeks", en: "Indonesian Laws Indexed" },
    detail: { id: "Referensi JDIH Kemnaker", en: "Kemenaker JDIH references" },
  },
  {
    id: "shift-points",
    value: 17,
    label: { id: "Titik Inspeksi Harian", en: "Daily Inspection Points" },
    detail: { id: "Checklist patroli shift", en: "Shift patrol checklist" },
  },
  {
    id: "patrol-streak",
    value: 14,
    label: { id: "Hari Streak Patroli", en: "Day Patrol Streak" },
    detail: { id: "Patroli tercatat harian", en: "Daily recorded patrol" },
  },
  {
    id: "ppe-compliance",
    value: 100,
    suffix: "%",
    label: { id: "Kepatuhan APD", en: "PPE Compliance" },
    detail: { id: "Verifikasi pra-masuk area", en: "Verified before entry" },
  },
  {
    id: "near-miss",
    value: 0,
    label: { id: "Near-Miss Tercatat", en: "Logged Near-Miss" },
    detail: { id: "Selama pengawasan lapangan", en: "During field supervision" },
  },
];

export interface MatrixCapability {
  id: string;
  label: string;
  sub: Record<Lang, string>;
}

export const COMPLIANCE_MATRIX: MatrixCapability[] = [
  { id: "ak3u", label: "AK3U Kemenaker", sub: { id: "Mutiara Mutu Sertifikasi", en: "Certified OHSE Expert" } },
  { id: "tools-k3", label: "Tools K3 (18 Modul)", sub: { id: "Aplikasi web 18 modul", en: "18-module web app" } },
  { id: "smk3", label: "SMK3 PP 50/2012", sub: { id: "SMK3 & P2K3", en: "SMK3 & P2K3" } },
  { id: "ibpr", label: "IBPR / HIRADC 5×5", sub: { id: "Matriks risiko 5×5", en: "5×5 risk matrix" } },
  { id: "ptw", label: "Izin Kerja (PTW)", sub: { id: "Panas, Tinggi & Terbatas", en: "High-Risk Work Permits" } },
  { id: "stats98", label: "PER.03/MEN/1998", sub: { id: "Kalkulator FR / SR / ALTR", en: "FR / SR / ALTR calculator" } },
  { id: "shift17", label: "Shift Check 17 Titik", sub: { id: "Patroli shift harian", en: "Daily shift patrol" } },
  { id: "apar", label: "APAR & APD", sub: { id: "PER.04/1980 & UU 1/1970", en: "Fire & PPE Control" } },
  { id: "p2h-loto", label: "P2H & Rigging", sub: { id: "Pemeriksaan alat & zona eksklusi", en: "Equipment checks & exclusion zone" } },
  { id: "python-llm", label: "Python & AI Agent", sub: { id: "Penyaringan dokumen RKS", en: "RKS document screening" } },
];

export interface SectorFitItem {
  id: string;
  title: Record<Lang, string>;
  focus: Record<Lang, string>;
  standards: string;
}

export const HRD_SECTOR_READINESS: SectorFitItem[] = [
  {
    id: "construction",
    title: { id: "Konstruksi & Infrastruktur", en: "Construction & Infrastructure" },
    focus: {
      id: "Pengawasan pekerjaan berisiko tinggi, PTW galian/ketinggian, operasi crane & alat berat, serta penerapan SMKK proyek.",
      en: "High-risk work supervision, height/confined PTW, crane lifting exclusion zones, and project SMKK compliance.",
    },
    standards: "Permen PUPR · SMKK · HIRADC",
  },
  {
    id: "manufacturing",
    title: { id: "Manufaktur & Pabrik", en: "Manufacturing & Plant" },
    focus: {
      id: "Inspeksi harian lantai produksi (17 titik), pengendalian LOTO mesin, kelayakan APAR, housekeeping 5R & manajemen APD.",
      en: "Daily 17-point shop-floor patrols, LOTO machine isolation, fire extinguisher audits, 5R housekeeping & PPE.",
    },
    standards: "PP 50/2012 · NAB 85 dBA · P2K3",
  },
  {
    id: "energy",
    title: { id: "Energi, Migas & Area B3", en: "Energy, Oil & Gas / Hazmat" },
    focus: {
      id: "Izin kerja panas & ruang terbatas, pengelolaan bahan B3 & SDS, inspeksi alat angkat serta tanggap darurat cepat.",
      en: "Hot work & confined-space permitting, hazardous material B3 & SDS tracking, lifting audits, and emergency prep.",
    },
    standards: "PTW Kritis · MSDS/B3 · FR/SR",
  },
  {
    id: "logistics",
    title: { id: "Pergudangan & Logistik", en: "Warehousing & Logistics" },
    focus: {
      id: "Pemeriksaan pra-pakai forklift/armada (P2H), jalur pejalan kaki terpisah, pemantauan kelelahan shift & kesiapan APAR.",
      en: "Forklift & fleet daily pre-use checks (P2H), pedestrian segregation, shift fatigue controls & fire readiness.",
    },
    standards: "P2H Armada · Traffic Safety · APAR",
  },
];

export interface VerificationHighlight {
  id: string;
  scope: Record<Lang, string>;
  statement: Record<Lang, string>;
  source: string;
  role: Record<Lang, string>;
}

export const VERIFICATION_HIGHLIGHTS: VerificationHighlight[] = [
  {
    id: "ver-ak3u",
    scope: { id: "Sertifikasi AK3U · Kemenaker RI", en: "AK3U Certification · Kemenaker RI" },
    statement: {
      id: "Menyelesaikan pembinaan Ahli K3 Umum (AK3U) Kemenaker RI melalui PJK3 Mutiara Mutu Sertifikasi, termasuk materi SMK3 PP 50/2012 dan P2K3.",
      en: "Completed the Kemenaker RI General OHS Expert (AK3U) training through PJK3 Mutiara Mutu Sertifikasi, including SMK3 PP 50/2012 and P2K3.",
    },
    source: "Mutiara Mutu Sertifikasi (PJK3)",
    role: { id: "Ahli K3 Umum (AK3U)", en: "General OHS Expert (AK3U)" },
  },
  {
    id: "ver-toolsk3",
    scope: { id: "Tools K3 (18 Modul)", en: "Tools K3 (18 Modules)" },
    statement: {
      id: "Mengembangkan Tools K3, aplikasi web 18 modul untuk membantu HSE Officer mengelola skor kesiapan, patroli 17 titik, matriks IBPR 5×5, statistik PER.03/MEN/1998, dan laporan P2K3.",
      en: "Developed Tools K3, an 18-module web application that helps HSE officers manage readiness scores, 17-point patrols, 5×5 IBPR matrices, PER.03/MEN/1998 statistics, and P2K3 reports.",
    },
    source: "Tools K3",
    role: { id: "Pengembang Tools K3", en: "Tools K3 Developer" },
  },
  {
    id: "ver-field-ops",
    scope: { id: "Pengawasan K3 Lapangan", en: "Field HSE Supervision" },
    statement: {
      id: "Berpengalaman mengawasi pekerjaan lapangan berisiko tinggi, memeriksa stabilitas area kerja dan metode pengangkatan, serta memastikan izin kerja (PTW) dan APD dipatuhi.",
      en: "Experience supervising high-risk field work, checking work-area stability and lifting methods, and ensuring work permits (PTW) and PPE are followed.",
    },
    source: "Pengawasan Lapangan (2025)",
    role: { id: "Pengawasan K3 Lapangan", en: "Field Safety Supervision" },
  },
  {
    id: "ver-ai-automation",
    scope: { id: "AI & Python", en: "AI & Python" },
    statement: {
      id: "Membuat alur kerja LLM dan skrip Python untuk menyaring klausul K3 dari dokumen RKS/SOP menjadi bahan HIRADC dan toolbox meeting.",
      en: "Built LLM and Python workflows to extract safety clauses from RKS/SOP documents into HIRADC and toolbox meeting material.",
    },
    source: "Otomasi Dokumen K3 (2023–2026)",
    role: { id: "Otomasi Dokumen K3", en: "Safety Document Automation" },
  },
];

export const HIERARCHY_OF_CONTROLS_5 = [
  {
    tier: "01",
    name: { id: "Eliminasi", en: "Elimination" },
    desc: { id: "Menghilangkan sumber bahaya sepenuhnya", en: "Physically remove the hazard" },
  },
  {
    tier: "02",
    name: { id: "Substitusi", en: "Substitution" },
    desc: { id: "Mengganti bahan atau metode ke risiko rendah", en: "Replace hazard with safer option" },
  },
  {
    tier: "03",
    name: { id: "Rekayasa Teknik", en: "Engineering Controls" },
    desc: { id: "Isolasi energi, pelindung mesin & LOTO", en: "Isolate crews via guards & LOTO" },
  },
  {
    tier: "04",
    name: { id: "Administratif", en: "Administrative Controls" },
    desc: { id: "Izin Kerja (PTW), SOP, rotasi & JSA/TBM", en: "PTW permits, SOPs, rotasi & JSA" },
  },
  {
    tier: "05",
    name: { id: "APD", en: "PPE" },
    desc: { id: "Helm, harness, respirator & proteksi akhir", en: "Last line: helmet, harness & gear" },
  },
] as const;

export interface ProcessStage {
  step: string;
  key: "discover" | "design" | "develop" | "deliver";
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    key: "discover",
    title: {
      id: "Identifikasi Bahaya & Audit Regulasi",
      en: "Hazard Screening & Regulatory Mapping",
    },
    description: {
      id: "Membaca syarat kontrak dan SOP, lalu memeriksa kondisi area kerja untuk mengidentifikasi bahaya fisik, kimia, mekanik, dan ergonomi.",
      en: "Reading contract requirements and SOPs, then checking the work area to identify physical, chemical, mechanical, and ergonomic hazards.",
    },
    bullets: {
      id: [
        "Kepatuhan hukum UU 1/1970 & PP 50/2012 (SMK3)",
        "Ekstraksi pasal keselamatan kritis RKS berbasis LLM",
        "Verifikasi kesesuaian metode kerja vs kondisi tapak",
        "Registrasi awal potensi bahaya di matriks IBPR 5×5",
      ],
      en: [
        "Compliance check against Law 1/1970 & SMK3 PP 50/2012",
        "LLM extraction of critical safety & emergency clauses",
        "Pre-task method vs live site condition verification",
        "Baseline hazard registration inside 5×5 IBPR matrix",
      ],
    },
  },
  {
    step: "02",
    key: "design",
    title: {
      id: "Pengendalian Risiko HIRADC & PTW",
      en: "HIRADC Hierarchy & Permit Controls",
    },
    description: {
      id: "Menentukan pengendalian berdasarkan hierarki pengendalian, izin kerja (PTW) untuk pekerjaan berisiko tinggi, zona eksklusi, dan briefing JSA.",
      en: "Setting controls based on the hierarchy of controls, work permits (PTW) for high-risk work, exclusion zones, and JSA briefings.",
    },
    bullets: {
      id: [
        "Penerapan 5 Hierarki: Eliminasi, Substitusi, Rekayasa Teknik, Administratif & APD",
        "Pengamanan radius pengangkatan & LOTO",
        "Penerbitan slip Izin Kerja Berisiko Tinggi (PTW)",
        "Briefing Toolbox Meeting fokus risiko shift harian",
      ],
      en: [
        "5-Tier Controls: Elimination, Substitution, Engineering, Admin & PPE",
        "Lifting exclusion radius & LOTO isolation protocols",
        "Issued high-risk Work Permits with safety prerequisites",
        "Targeted daily shift Toolbox Meeting briefs",
      ],
    },
  },
  {
    step: "03",
    key: "develop",
    title: {
      id: "Pencatatan dengan Tools K3",
      en: "Record-Keeping with Tools K3",
    },
    description: {
      id: "Mencatat patroli 17 titik, temuan CAPA, P2H alat, dan statistik insiden dalam Tools K3 agar tidak tercecer.",
      en: "Recording 17-point patrols, CAPA findings, equipment P2H, and incident statistics in Tools K3 so records stay in one place.",
    },
    bullets: {
      id: [
        "Checklist patroli awal shift 17 titik & streak 14 hari",
        "Log P2H harian alat & distribusi APD (UU 1/1970 Ps. 14c)",
        "Kalkulasi otomatis FR, SR, ALTR & Safe-T PER.03/1998",
        "Validasi Python & peringatan tenggat APAR/regulasi",
      ],
      en: [
        "17-point daily shift inspection & 14-day patrol streak",
        "Daily machinery P2H & traceable PPE distribution logs",
        "Automated PER.03/MEN/1998 FR, SR, ALTR & Safe-T math",
        "Python validation & automated expiry alerts",
      ],
    },
  },
  {
    step: "04",
    key: "deliver",
    title: {
      id: "Patroli Rutin & Tindak Lanjut Temuan",
      en: "Routine Patrols & Finding Follow-Up",
    },
    description: {
      id: "Memantau tindak lanjut temuan sampai selesai, melakukan pemeriksaan kepatuhan berkala, dan menyusun laporan K3/P2K3.",
      en: "Following up findings until they are closed, carrying out periodic compliance checks, and preparing K3/P2K3 reports.",
    },
    bullets: {
      id: [
        "Pemantauan tindak lanjut temuan CAPA sampai selesai",
        "Audit internal kepatuhan 27 regulasi Kemnaker RI",
        "Konsolidasi laporan K3 bulanan/tahunan P2K3 (PDF & Excel)",
        "Pengingat keselamatan rutin untuk kru",
      ],
      en: [
        "Tracking corrective actions until closure",
        "Internal audit readiness across 27 statutory regulations",
        "Print-ready monthly/annual P2K3 reports (PDF & Excel)",
        "Regular safety reminders for the crew",
      ],
    },
  },
];

export interface ToolsK3ModuleMeta {
  id: string;
  modCode: string;
  tabLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
  metrics: { label: string; value: string }[];
  imageDesktop: string;
  imageDesktopDark: string;
  imageMobile?: string;
  imageMobileDark?: string;
}

export const TOOLS_K3_SPOTLIGHTS: ToolsK3ModuleMeta[] = [
  {
    id: "dashboard",
    modCode: "MODUL 01 · KOMANDO KESIAPAN",
    tabLabel: { id: "Dashboard & Skor", en: "Readiness Hub" },
    title: {
      id: "Satu Layar untuk Melihat Kesiapan K3 Hari Ini",
      en: "One Screen for Today's HSE Readiness",
    },
    summary: {
      id: "Dashboard yang merangkum skor kesiapan, temuan terbuka, APAR, dan izin aktif dalam satu layar — supaya prioritas hari ini terlihat tanpa membuka banyak berkas. Angka pada tangkapan layar adalah data contoh.",
      en: "A dashboard summarising readiness score, open findings, extinguishers, and active permits on one screen, so today's priorities are visible without opening many files. Figures in the capture are sample data.",
    },
    bullets: {
      id: [
        "Filter multi-area kerja (Produksi, Gudang, B3, Maintenance, Proyek)",
        "Grafik aktivitas & observasi, roster tim lapangan, dan matriks patroli 14 hari",
        "Tombol cepat catat temuan (N), Panduan Darurat (E), LTI & Handover WA",
      ],
      en: [
        "Multi-zone filtering across Production, Warehouse, B3, and Site areas",
        "Activity charts, field crew roster, and a 14-day patrol matrix",
        "Keyboard-first shortcuts: Quick Hazard (N), Emergency (E) & WA Handover",
      ],
    },
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Skor Maks", value: "100 PTS" },
      { label: "Domain", value: "k3tools.my.id" },
    ],
    imageDesktop: "/images/tools-k3/01-dashboard-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/01-dashboard-dark-4k.webp?v=carbon1",
    imageMobile: "/images/tools-k3/mobile-01-dashboard-light-hd.webp?v=carbon1",
    imageMobileDark: "/images/tools-k3/mobile-01-dashboard-dark-hd.webp?v=carbon1",
  },
  {
    id: "ibpr",
    modCode: "MODUL 06 · MANAJEMEN RISIKO",
    tabLabel: { id: "Matriks IBPR 5×5", en: "5×5 IBPR Matrix" },
    title: {
      id: "Identifikasi Bahaya & Matriks Risiko Interaktif (5×5)",
      en: "Hazard Identification & Interactive 5×5 IBPR Matrix",
    },
    summary: {
      id: "Register IBPR dengan penilaian Fine-Kinney (P×F×S) dan ekspor Excel mengikuti format template IBPR, plus matriks 5×5 untuk melihat sebaran risiko.",
      en: "An IBPR register with Fine-Kinney (P×F×S) scoring and Excel export following the IBPR template format, plus a 5×5 matrix for risk distribution.",
    },
    bullets: {
      id: [
        "Kategori risiko otomatis (Rendah, Sedang, Tinggi, Ekstrim) dari sel 5×5",
        "Referensi langsung 5 Hierarki Pengendalian (Eliminasi sampai APD)",
        "Terhubung ke daftar bahaya operasional dan ekspor Excel audit",
      ],
      en: [
        "Automatic risk tiering (Low, Medium, High, Extreme) via 5×5 click filter",
        "Structured 5-tier PP 50/2012 Hierarchy of Controls breakdown",
        "Linked hazard registry with instant Excel audit export",
      ],
    },
    metrics: [
      { label: "Matriks", value: "25 Sel Aktif" },
      { label: "Regulasi", value: "PP 50/2012" },
      { label: "Ekspor", value: "Excel Siap" },
    ],
    imageDesktop: "/images/tools-k3/02-ibpr-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/02-ibpr-dark-4k.webp?v=carbon1",
    imageMobile: "/images/tools-k3/mobile-02-ibpr-light-hd.webp?v=carbon1",
    imageMobileDark: "/images/tools-k3/mobile-02-ibpr-dark-hd.webp?v=carbon1",
  },
  {
    id: "shift17",
    modCode: "MODUL 03 · INSPEKSI HARIAN QR",
    tabLabel: { id: "Patroli 17 Titik QR", en: "17-Pt QR Patrol" },
    title: {
      id: "Checklist Awal Shift 17 Titik, QR Checkpoint & Mode 1-Tangan",
      en: "17-Point Shift Inspection, QR Checkpoint & One-Hand Field Mode",
    },
    summary: {
      id: "Checklist patroli dirancang untuk ponsel satu tangan di lapangan: QR checkpoint area, foto temuan ber-cap waktu, dan daftar pantau dari shift sebelumnya.",
      en: "A patrol checklist designed for one-handed phone use in the field: area QR checkpoints, timestamped finding photos, and carryover watchlists from the previous shift.",
    },
    bullets: {
      id: [
        "Mode Patroli (1-Tangan) & QR Checkpoint Area untuk verifikasi titik inspeksi",
        "Foto NG inline ber-cap waktu & GPS plus daftar pantau (watchlist) shift lalu",
        "Pelacakan konsistensi 14 hari beruntun terhubung langsung ke Kanban CAPA",
      ],
      en: [
        "One-Hand Patrol Mode paired with QR Area Checkpoints for site validation",
        "Inline GPS/timestamped NG photos plus prior-shift carryover watchlists",
        "14-day streak accountability routing non-conforming items straight to CAPA",
      ],
    },
    metrics: [
      { label: "Patroli", value: "17 Titik" },
      { label: "Mobile UX", value: "Mode 1-Tangan" },
      { label: "Checkpoint", value: "QR + GPS" },
    ],
    imageDesktop: "/images/tools-k3/05-patroli-shift-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/05-patroli-shift-dark-4k.webp?v=carbon1",
  },
  {
    id: "temuan",
    modCode: "MODUL 04 · TEMUAN & CAPA",
    tabLabel: { id: "Kanban CAPA", en: "CAPA Kanban" },
    title: {
      id: "Temuan Bahaya Action Tracking Kanban & Impor CSV",
      en: "Hazard Findings Kanban Board & Action Tracking",
    },
    summary: {
      id: "Temuan bergerak Open → Proses → Close dengan penanda lewat tenggat, kategori risiko, dan ekspor Excel — tindak lanjut tidak lagi tercecer di chat dan kertas.",
      en: "Findings move Open → In Progress → Closed with overdue flags, risk categories, and Excel export — follow-ups no longer scatter across chats and paper.",
    },
    bullets: {
      id: [
        "Pelacakan tenggat overdue & kategori risiko otomatis dari matriks IBPR 5×5",
        "Dua mode kerja: Kanban Board visual & Tabel terstruktur dengan ekspor Excel",
        "Terhubung langsung ke temuan NG dari patroli harian shift 17 titik",
      ],
      en: [
        "Real-time overdue alerts paired with automatic 5×5 IBPR risk badges",
        "Seamless switching between Kanban lanes and sortable audit tables",
        "Linked straight from daily 17-point shift non-conforming (NG) items",
      ],
    },
    metrics: [
      { label: "Alur CAPA", value: "Open → Close" },
      { label: "Tampilan", value: "Kanban & Tabel" },
      { label: "Ekspor", value: "CSV & Excel" },
    ],
    imageDesktop: "/images/tools-k3/04-temuan-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/04-temuan-dark-4k.webp?v=carbon1",
  },
  {
    id: "statistik",
    modCode: "MODUL 05 · PER.03/MEN/1998",
    tabLabel: { id: "Statistik FR / SR", en: "FR / SR Stats" },
    title: {
      id: "Statistik Kecelakaan Kerja Otomatis (PER.03/MEN/1998)",
      en: "Automated Accident Statistics Engine (PER.03/MEN/1998)",
    },
    summary: {
      id: "FR, SR, ALTR, Incidence Rate, dan Safe-T Score dihitung dari jam kerja dan kasus yang tercatat, mengikuti PER.03/MEN/1998.",
      en: "FR, SR, ALTR, Incidence Rate, and Safe-T Score computed from recorded man-hours and cases, following PER.03/MEN/1998.",
    },
    bullets: {
      id: [
        "Rumus baku Kemenaker: FR = (Kasus×1.000.000)/Jam & SR = (Hari×1.000.000)/Jam",
        "Menghitung ALTR (SR/FR) dan Incidence Rate (%) bebas human error",
        "Kurva perbandingan performa keselamatan kerja multi-tahun",
      ],
      en: [
        "Official Kemenaker formulas for Frequency Rate (FR) and Severity Rate (SR)",
        "Instant ALTR (SR/FR) and Incidence Rate (%) accuracy",
        "Multi-year workplace safety performance curve and Safe-T Score",
      ],
    },
    metrics: [
      { label: "Formula", value: "FR · SR · ALTR" },
      { label: "Standar", value: "PER.03/1998" },
      { label: "Grafik", value: "Tren Tahunan" },
    ],
    imageDesktop: "/images/tools-k3/03-statistik-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/03-statistik-dark-4k.webp?v=carbon1",
  },
  {
    id: "ptw-apar",
    modCode: "MODUL 09 & 10 · SARANA",
    tabLabel: { id: "APAR & Izin Kerja", en: "APAR & PTW" },
    title: {
      id: "Register Masa APAR (PER.04/MEN/1980) & Izin Kerja PTW",
      en: "Fire Extinguisher Registry (PER.04/1980) & Work Permits",
    },
    summary: {
      id: "Register APAR dengan pengingat kedaluwarsa mengacu PER.04/MEN/1980, berdampingan dengan izin kerja (PTW) untuk pekerjaan berisiko.",
      en: "An extinguisher register with expiry reminders based on PER.04/MEN/1980, alongside work permits (PTW) for high-risk jobs.",
    },
    bullets: {
      id: [
        "Peringatan hitung mundur isi ulang APAR (Baik / Mendekati / Lewat Tenggat)",
        "Standar acuan PER.04/MEN/1980: jarak maks 15 m, tinggi pasang 125 cm",
        "Terintegrasi kendali izin kerja panas, ketinggian, ruang terbatas & listrik",
      ],
      en: [
        "Automatic extinguisher refill countdowns & service status tracking",
        "PER.04/MEN/1980 spacing (15m max) and signage height rules embedded",
        "Unified clearance tracking for Hot Work, Height & Confined Space PTW",
      ],
    },
    metrics: [
      { label: "Standar Api", value: "PER.04/1980" },
      { label: "Izin Kerja", value: "5 PTW Kritis" },
      { label: "Ekspor", value: "Excel & Slip" },
    ],
    imageDesktop: "/images/tools-k3/06-apar-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/06-apar-dark-4k.webp?v=carbon1",
  },
  {
    id: "regulasi",
    modCode: "MODUL 14 · JDIH KEMNAKER RI",
    tabLabel: { id: "27 Regulasi RI", en: "27 K3 Laws" },
    title: {
      id: "Perpustakaan 27 Dasar Hukum K3 RI & Tautan JDIH Resmi",
      en: "Verified 27 Statutory K3 Laws Repository & JDIH Links",
    },
    summary: {
      id: "Referensi hukum terkurasi berisi 27 peraturan resmi ketenagakerjaan Indonesia (UU 1/1970, PP 50/2012, Permenaker & Kepmenaker) lengkap dengan filter instan dan tautan JDIH.",
      en: "Curated digital library indexing 27 official Indonesian occupational safety decrees (Laws, Government Regulations & Ministerial Decrees) with instant category filters.",
    },
    bullets: {
      id: [
        "Klasifikasi cepat UU, PP, Permenaker, Kepmenaker & regulasi pendukung",
        "Tautan rujukan JDIH Kemnaker RI untuk audit kepatuhan hukum harian",
        "Terhubung penuh ke kalender kewajiban berkala (MCU, P2K3 & NAB)",
      ],
      en: [
        "Instant filtering across Statutory Laws, Decrees & Ministerial rules",
        "Direct Kemenaker JDIH links for immediate compliance referencing",
        "Synced with periodic legal calendars for MCU, P2K3 & NAB limits",
      ],
    },
    metrics: [
      { label: "Pustaka", value: "27 Regulasi" },
      { label: "Sumber", value: "JDIH Kemnaker" },
      { label: "Filter", value: "UU / PP / Per" },
    ],
    imageDesktop: "/images/tools-k3/07-regulasi-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/07-regulasi-dark-4k.webp?v=carbon1",
  },
  {
    id: "analitik",
    modCode: "MODUL 16 · ANALITIK & TREN",
    tabLabel: { id: "Analitik Proaktif", en: "Proactive Trends" },
    title: {
      id: "Analitik Proaktif vs Reaktif & Grafik Kinerja Tahunan",
      en: "Proactive vs Reactive Control Analytics & Annual Trends",
    },
    summary: {
      id: "Tren insiden, rasio kegiatan proaktif vs reaktif, dan kesiapan APAR per area dan triwulan — untuk melihat pola, bukan hanya kejadian terakhir.",
      en: "Incident trends, proactive vs reactive activity ratio, and extinguisher readiness by area and quarter — to see patterns, not just the latest event.",
    },
    bullets: {
      id: [
        "Perbandingan rasio aksi pencegahan (Inspeksi & TBM) vs beban reaktif",
        "Filter cepat rentang TW 1–4, 1 Tahun, serta filter multi-area operasional",
        "Mendukung laporan audit tahunan P2K3 siap cetak Excel & PDF",
      ],
      en: [
        "Balances preventive activity ratio (Patrol & TBM) vs corrective workload",
        "Interactive Q1–Q4 and annual filters across all plant & site areas",
        "Feeds management-ready P2K3 PDF/Excel reports in one click",
      ],
    },
    metrics: [
      { label: "Rasio", value: "Proaktif / React" },
      { label: "Periode", value: "TW 1 – TW 4" },
      { label: "Arsitektur", value: "Offline + Cloud" },
    ],
    imageDesktop: "/images/tools-k3/08-analitik-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/08-analitik-dark-4k.webp?v=carbon1",
  },
];

export interface ToolsK3ModuleGroup {
  id: string;
  label: Record<Lang, string>;
  count: number;
  modules: { code: string; name: Record<Lang, string>; note: Record<Lang, string> }[];
}

export const TOOLS_K3_GROUPS: ToolsK3ModuleGroup[] = [
  {
    id: "utama",
    label: { id: "Grup 1 · Utama", en: "Group 1 · Core" },
    count: 1,
    modules: [
      {
        code: "01",
        name: { id: "Dashboard Telemetri & Skor K3", en: "Telemetry & Readiness Dashboard" },
        note: { id: "Gauge 100 PTS, simulasi pemulihan +25 PTS & alarm prioritas", en: "100-pt readiness gauge & +25pt recovery simulation" },
      },
    ],
  },
  {
    id: "operasional",
    label: { id: "Grup 2 · Operasional", en: "Group 2 · Operations" },
    count: 6,
    modules: [
      { code: "02", name: { id: "Inspeksi K3 Terstruktur", en: "Structured K3 Inspection" }, note: { id: "Template Umum, APAR, APD, Mesin & Ketinggian", en: "Multi-template checks auto-linked to CAPA" } },
      { code: "03", name: { id: "Inspeksi Harian (17 Titik)", en: "Daily Shift Patrol (17-Pt)" }, note: { id: "Mode 1-Tangan, QR Checkpoint Area, foto NG GPS & streak 14 hari", en: "One-Hand Mode, QR Area Checkpoints, GPS NG photo & 14-day streak" } },
      { code: "04", name: { id: "Temuan & Tindak Lanjut", en: "Hazards & CAPA Tracking" }, note: { id: "Tampilan Tabel & Kanban + import/export CSV", en: "Kanban & table tracker with overdue flags" } },
      { code: "05", name: { id: "Kecelakaan & Statistik", en: "Accident Statistics" }, note: { id: "Rumus FR, SR, ALTR & Safe-T PER.03/MEN/1998", en: "Automated PER.03/MEN/1998 metrics" } },
      { code: "06", name: { id: "Register IBPR Matriks 5×5", en: "5×5 IBPR Risk Matrix" }, note: { id: "Filter sel interaktif & 5 Hierarki PP 50/2012", en: "Click-to-filter matrix & control hierarchy" } },
      { code: "07", name: { id: "Toolbox Meeting (TBM)", en: "Toolbox Meeting & Safety Talk" }, note: { id: "Log materi bahaya, jumlah peserta & ekspor CSV", en: "Attendance logs, briefing focus & exports" } },
    ],
  },
  {
    id: "sarana",
    label: { id: "Grup 3 · Sarana & Kepatuhan", en: "Group 3 · Compliance" },
    count: 6,
    modules: [
      { code: "08", name: { id: "APD — Stok & Distribusi", en: "PPE Inventory & Issue" }, note: { id: "Berdasarkan UU 1/1970 Ps. 14c + log distribusi", en: "Live stock inventory & worker distribution" } },
      { code: "09", name: { id: "Izin Kerja Berisiko Tinggi", en: "High-Risk Permit (PTW)" }, note: { id: "Panas, ketinggian, galian, ruang terbatas & slip", en: "Hot work, confined space & printable slips" } },
      { code: "10", name: { id: "Register & Masa APAR", en: "Extinguisher Registry" }, note: { id: "Standar PER.04/MEN/1980 + countdown isi ulang", en: "PER.04/MEN/1980 spacing & expiry alerts" } },
      { code: "11", name: { id: "Rekap Man Power Harian", en: "Workforce Attendance Log" }, note: { id: "Kehadiran vs absensi terhubung rasio proteksi", en: "Daily headcount synced to readiness KPI" } },
      { code: "12", name: { id: "Kepatuhan Regulasi Berkala", en: "Periodic Legal Calendar" }, note: { id: "MCU, rapat P2K3 Permenaker 13/2025 & NAB 85 dBA", en: "MCU, P2K3 & industrial hygiene reminders" } },
      { code: "13", name: { id: "Audit Internal & Eksternal", en: "SMK3 Internal Audits" }, note: { id: "Jadwal auditor, ruang lingkup & rekap temuan", en: "Audit scopes, findings & verification log" } },
    ],
  },
  {
    id: "laporan",
    label: { id: "Grup 4 · Laporan & Sistem", en: "Group 4 · System & Reports" },
    count: 5,
    modules: [
      { code: "14", name: { id: "Program Kerja K3 Tahunan", en: "Annual Safety Work Plan" }, note: { id: "Pelacakan progres, target PIC & status realisasi", en: "Annual program progress bar & PIC tracker" } },
      { code: "15", name: { id: "Perpustakaan 27 Regulasi", en: "27 Verified K3 Laws" }, note: { id: "UU, PP, Permenaker terhubung JDIH Kemnaker RI", en: "Indexed Indonesian statutory legal texts" } },
      { code: "16", name: { id: "Analitik Proaktif vs Reaktif", en: "Proactive vs Reactive Trends" }, note: { id: "Filter TW 1–4, rasio pencegahan & insight otomatis", en: "Quarterly ratio breakdown & auto insights" } },
      { code: "17", name: { id: "Laporan K3 Siap Cetak", en: "Print-Ready HSE Report" }, note: { id: "Konsolidasi laporan P2K3 ekspor Excel & PDF cetak", en: "Executive annual/monthly P2K3 PDF/Excel" } },
      { code: "18", name: { id: "Multi-Sektor & Backup JSON", en: "Multi-Sector & Cloud Sync" }, note: { id: "Profil Konstruksi/Industri, tema terang/gelap & backup", en: "Industry sector presets, themes & JSON backup" } },
    ],
  },
];

export interface SpotlightHazard {
  id: string;
  code: string;
  level: Record<Lang, string>;
  zone: Record<Lang, string>;
  hazard: Record<Lang, string>;
  control: Record<Lang, string>;
}

/**
 * Enam pekerjaan berisiko tinggi yang izin kerjanya sudah dibahas di bagian
 * lain portofolio ini, kini disajikan sebagai daftar bahaya + kendali wajib.
 */
export const SPOTLIGHT_HAZARDS: SpotlightHazard[] = [
  {
    id: "height",
    code: "H-01",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Bekerja di Ketinggian", en: "Work at Height" },
    hazard: {
      id: "Jatuh dari platform, tangga, atau tepi lantai tanpa pengaman tepi.",
      en: "Fall from platforms, ladders, or unprotected floor edges.",
    },
    control: {
      id: "Full body harness terankur ganda, pengaman tepi, dan verifikasi titik jangkar sebelum naik.",
      en: "Double-lanyard full body harness, edge protection, and anchor-point verification before ascent.",
    },
  },
  {
    id: "confined",
    code: "H-02",
    level: { id: "Risiko Kritis", en: "Critical Risk" },
    zone: { id: "Ruang Terbatas", en: "Confined Space" },
    hazard: {
      id: "Defisiensi oksigen dan akumulasi gas beracun atau mudah terbakar di dasar ruang.",
      en: "Oxygen deficiency and toxic or flammable gas build-up at the bottom of the space.",
    },
    control: {
      id: "Uji atmosfer sebelum dan selama masuk, izin masuk tertulis, pengawas standby, dan blower ventilasi.",
      en: "Atmospheric testing before and during entry, written entry permit, standby attendant, and ventilation blower.",
    },
  },
  {
    id: "excavation",
    code: "H-03",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Penggalian", en: "Excavation" },
    hazard: {
      id: "Longsor dinding galian dan kejatuhan material ke dalam parit terbuka.",
      en: "Excavation wall collapse and material falling into an open trench.",
    },
    control: {
      id: "Shoring atau sloping sesuai jenis tanah, rambu batas aman, dan tangga keluar setiap 7,5 meter.",
      en: "Shoring or sloping matched to soil type, safe-edge barricades, and an exit ladder every 7.5 metres.",
    },
  },
  {
    id: "hotwork",
    code: "H-04",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Pekerjaan Panas", en: "Hot Work" },
    hazard: {
      id: "Percikan las memicu kebakaran pada material sekitar atau gas yang tertinggal.",
      en: "Welding sparks igniting surrounding material or residual flammable gas.",
    },
    control: {
      id: "Izin kerja panas, fire watcher selama dan 30 menit sesudah kerja, APAR siap, dan uji gas area.",
      en: "Hot work permit, a fire watcher during work and 30 minutes after, charged extinguishers, and area gas testing.",
    },
  },
  {
    id: "lifting",
    code: "H-05",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Pengangkatan", en: "Lifting Operation" },
    hazard: {
      id: "Kegagalan rigging, beban melebihi load chart, atau ayunan beban ke area orang.",
      en: "Rigging failure, load exceeding the chart, or load swing into a manned area.",
    },
    control: {
      id: "Rencana pengangkatan, verifikasi load chart, tali tag line, dan zona eksklusi kru di bawah beban.",
      en: "Lift plan, load-chart verification, tag lines, and a crew exclusion zone under the load.",
    },
  },
  {
    id: "loto",
    code: "H-06",
    level: { id: "Risiko Kritis", en: "Critical Risk" },
    zone: { id: "Listrik & LOTO", en: "Electrical & LOTO" },
    hazard: {
      id: "Energi tersisa dan start ulang tak terduga saat mesin sedang diperbaiki.",
      en: "Residual energy and unexpected restart while machinery is under repair.",
    },
    control: {
      id: "Lockout tagout pada sumber energi, uji tegangan nol, dan pelepasan energi tersimpan sebelum bekerja.",
      en: "Lockout tagout at the energy source, zero-voltage verification, and stored-energy release before work.",
    },
  },
];

export interface ControlLayer {
  id: string;
  index: string;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
  points: Record<Lang, string[]>;
}

/** Hirarki pengendalian risiko, disusun sebagai tumpukan dari yang terkuat. */
export const CONTROL_LAYERS: ControlLayer[] = [
  {
    id: "elimination",
    index: "01",
    name: { id: "Eliminasi", en: "Elimination" },
    summary: {
      id: "Bahaya dihapus dari desain pekerjaan sebelum ada orang yang terpapar.",
      en: "The hazard is removed from the work design before anyone is exposed.",
    },
    points: {
      id: [
        "Kerjakan dari permukaan tanah, bukan dari ketinggian.",
        "Pindahkan jalur orang agar tidak melewati area alat bergerak.",
      ],
      en: [
        "Perform the task from ground level instead of at height.",
        "Reroute foot traffic away from moving plant.",
      ],
    },
  },
  {
    id: "substitution",
    index: "02",
    name: { id: "Substitusi", en: "Substitution" },
    summary: {
      id: "Sumber bahaya diganti dengan bahan, alat, atau metode yang lebih aman.",
      en: "The hazard source is swapped for a safer material, tool, or method.",
    },
    points: {
      id: [
        "Bahan kimia toksik diganti alternatif yang lebih ramah dan kurang berbahaya.",
        "Pekerjaan manual berisiko diganti alat bantu mekanis yang lebih terkendali.",
      ],
      en: [
        "Toxic chemicals replaced with friendlier, less hazardous alternatives.",
        "Risky manual work replaced with better-controlled mechanical aids.",
      ],
    },
  },
  {
    id: "engineering",
    index: "03",
    name: { id: "Rekayasa", en: "Engineering" },
    summary: {
      id: "Bahaya diisolasi secara fisik saat eliminasi dan substitusi belum mencukupi.",
      en: "The hazard is physically isolated when elimination and substitution are not enough.",
    },
    points: {
      id: [
        "Pengaman tepi, guard mesin, dan interlock pada pintu akses.",
        "Ventilasi paksa, penahan galian, dan penangkal petir.",
      ],
      en: [
        "Edge protection, machine guards, and interlocks on access doors.",
        "Forced ventilation, excavation supports, and lightning protection.",
      ],
    },
  },
  {
    id: "administrative",
    index: "04",
    name: { id: "Administratif", en: "Administrative" },
    summary: {
      id: "Perilaku kerja diatur lewat aturan, izin kerja, dan pengawasan.",
      en: "Work behaviour is directed through rules, permits, and measured supervision.",
    },
    points: {
      id: [
        "Izin kerja, JSA, dan toolbox meeting sebelum tugas dimulai.",
        "Rotasi shift panas, rambu batas, dan inspeksi 17 titik per shift.",
      ],
      en: [
        "Work permits, JSA, and toolbox meetings before the task begins.",
        "Heat shift rotation, boundary signage, and 17-point per-shift inspections.",
      ],
    },
  },
  {
    id: "ppe",
    index: "05",
    name: { id: "Alat Pelindung Diri", en: "Personal Protective Equipment" },
    summary: {
      id: "Lapis terakhir yang menahan sisa risiko saat empat lapis di atas sudah maksimal.",
      en: "The final layer absorbing residual risk once the four layers above are exhausted.",
    },
    points: {
      id: [
        "Helm, harness, kulit pelindung, dan respirator sesuai hasil uji gas.",
        "Kepatuhan APD diverifikasi sebelum masuk area kerja, bukan sesudah insiden.",
      ],
      en: [
        "Helmets, harnesses, protective clothing, and respirators matched to gas test results.",
        "PPE compliance verified before entering the work area, not after an incident.",
      ],
    },
  },
];

export interface TechSheetRow {
  label: Record<Lang, string>;
  value: string;
}

/** Ringkasan teknis kualifikasi; seluruh nilainya sudah ada di bagian lain situs. */
export const TECH_SHEET_ROWS: TechSheetRow[] = [
  { label: { id: "Sertifikasi", en: "Certification" }, value: "Ahli K3 Umum (AK3U) — Kemenaker RI" },
  { label: { id: "Lembaga", en: "Issuing Body" }, value: "Mutiara Mutu Sertifikasi" },
  { label: { id: "Dasar Hukum", en: "Legal Basis" }, value: "UU No. 1/1970 · PP No. 50/2012" },
  { label: { id: "Statistik K3", en: "K3 Statistics" }, value: "PER.03/MEN/1998 (FR / SR)" },
  { label: { id: "Matriks Risiko", en: "Risk Matrix" }, value: "IBPR / HIRADC 5×5" },
  { label: { id: "Platform", en: "Platform" }, value: "Tools K3 — 18 modul" },
  { label: { id: "Perpustakaan", en: "Library" }, value: "27 regulasi RI terindeks" },
  { label: { id: "Inspeksi", en: "Inspection" }, value: "17 titik per shift" },
  { label: { id: "Pelaporan", en: "Reporting" }, value: "P2K3 — ekspor PDF & Excel" },
];
