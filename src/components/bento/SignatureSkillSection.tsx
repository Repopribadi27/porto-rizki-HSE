import { ArrowDownRight } from "lucide-react";

/**
 * Seksi Keahlian Menonjol — pembuatan tools K3 untuk kemudahan kerja HSE.
 * Diletakkan tepat setelah hero agar HR langsung menangkap pembedanya:
 * Ahli K3 yang membangun alat digitalnya sendiri.
 */

const PETA = [
  {
    masalah: { id: "Inspeksi & IBPR masih kertas dan Excel tersebar", en: "Inspections & risk registers scattered across paper and spreadsheets" },
    alat: { id: "Tools K3 — 18 modul operasional", en: "Tools K3 — 18 operational modules" },
    mudah: { id: "Temuan, APAR, izin kerja, dan tenggat terpantau dalam satu sistem.", en: "Findings, extinguishers, permits, and deadlines tracked in one system." },
  },
  {
    masalah: { id: "Near miss tidak terlapor, bahaya baru ketahuan setelah insiden", en: "Near misses go unreported; hazards surface only after incidents" },
    alat: { id: "Near-Miss QR + Triage CAPA", en: "Near-Miss QR + CAPA Triage" },
    mudah: { id: "Pekerja melapor <1 menit via QR; petugas mentriage dan menutup CAPA-nya.", en: "Workers report in under a minute via QR; officers triage and close the CAPA." },
  },
  {
    masalah: { id: "Hitungan teknis K3 lambat dan rawan salah", en: "Technical HSE calculations are slow and error-prone" },
    alat: { id: "Kalkulator Rekayasa K3", en: "HSE Engineering Calculator" },
    mudah: { id: "Fall clearance, dosis bising, ISBB, ventilasi — hasil real-time berdasar regulasi.", en: "Fall clearance, noise dose, WBGT, ventilation — real-time, regulation-based." },
  },
  {
    masalah: { id: "Audit SMK3 & investigasi berhenti di formulir", en: "SMK3 audits & investigations stall at form-filling" },
    alat: { id: "SMK3 Self-Assessment + Investigation Wizard", en: "SMK3 Self-Assessment + Investigation Wizard" },
    mudah: { id: "Skor, radar capaian, pohon 5 Why, dan fishbone tergambar otomatis.", en: "Scores, radar profile, 5-Why tree, and fishbone drawn automatically." },
  },
];

const BUKTI = [
  { angka: "18", label: { id: "Modul Tools K3 live", en: "Live Tools K3 modules" } },
  { angka: "6", label: { id: "Prototipe demo interaktif", en: "Interactive demo prototypes" } },
  { angka: "27", label: { id: "Regulasi Kemnaker terindeks", en: "Indexed Kemnaker regulations" } },
  { angka: "2", label: { id: "Domain produk sendiri", en: "Self-owned product domains" } },
];


const DAFTAR_SKILL = [
  {
    kelompok: { id: "K3 & Keselamatan Kerja", en: "HSE & Workplace Safety" },
    warna: "#C9CDD4",
    items: {
      id: ["Ahli K3 Umum (pembinaan Kemnaker)", "IBPR / HIRADC & penilaian risiko", "JSA & Izin Kerja (PTW)", "Audit SMK3 PP 50/2012", "Investigasi insiden (5 Why, Fishbone)", "K3 Konstruksi, Listrik & Kebakaran", "Kesehatan & lingkungan kerja (NAB)", "Basic First Aid & Fire Fighting", "Regulasi K3 Indonesia (27 regulasi terindeks)"],
      en: ["General HSE Expert (Kemnaker training)", "HIRADC & risk assessment", "JSA & Permit to Work", "SMK3 audit PP 50/2012", "Incident investigation (5 Why, Fishbone)", "Construction, Electrical & Fire Safety", "Occupational health & hygiene (OEL)", "Basic First Aid & Fire Fighting", "Indonesian HSE regulation (27 indexed)"],
    },
  },
  {
    kelompok: { id: "Fullstack Development", en: "Fullstack Development" },
    warna: "#A8ADB6",
    items: {
      id: ["React & TypeScript", "Next.js & Vite", "Tailwind CSS & desain UI/UX", "Supabase (Postgres, Auth, RLS)", "REST API & integrasi AI (Gemini, DeepSeek)", "Vercel deployment & domain/DNS", "Git & GitHub", "Animasi web (Motion, GSAP, parallax)", "PWA & antarmuka lapangan mobile-first"],
      en: ["React & TypeScript", "Next.js & Vite", "Tailwind CSS & UI/UX design", "Supabase (Postgres, Auth, RLS)", "REST APIs & AI integration (Gemini, DeepSeek)", "Vercel deployment & domain/DNS", "Git & GitHub", "Web animation (Motion, GSAP, parallax)", "PWA & mobile-first field interfaces"],
    },
  },
  {
    kelompok: { id: "Produk Tools K3", en: "HSE Tool Products" },
    warna: "#858A92",
    items: {
      id: ["Platform Tools K3 — 18 modul live", "6 prototipe HSE demo interaktif", "Sistem inspeksi & patroli QR", "Manajemen CAPA & tenggat otomatis", "Dasbor leading indicator", "Kalkulator rekayasa K3", "Digitalisasi formulir & laporan", "Desain tema UI berbeda per produk", "Dokumentasi & studi kasus produk"],
      en: ["Tools K3 platform — 18 live modules", "6 interactive HSE demo prototypes", "QR inspection & patrol systems", "CAPA & automatic deadline management", "Leading-indicator dashboards", "HSE engineering calculators", "Form & report digitalisation", "Distinct UI theme design per product", "Product documentation & case studies"],
    },
  },
];

export function SignatureSkillSection({
  lang,
  onExplore,
}: {
  lang: "id" | "en";
  onExplore: (id: string) => void;
}) {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="mt-14 scroll-mt-24 border-t border-[rgba(230,231,233,0.10)] pt-10 sm:mt-20 sm:pt-12"
    >
      <p className="text-[13px] font-medium text-[#858A92]">
        {lang === "id" ? "Keahlian Menonjol · HSE × Fullstack" : "Signature Skill · HSE × Fullstack"}
      </p>
      <h2
        id="keahlian-heading"
        className="mt-2 max-w-3xl text-2xl font-normal leading-tight tracking-[-0.03em] text-[#C4C9D1] [text-wrap:balance] sm:text-3xl lg:text-4xl"
      >
        {lang === "id" ? (
          <>
            Saya tidak hanya menjalankan K3 —{" "}
            <strong className="font-semibold text-[#F4F5F6]">saya membangun alatnya</strong> agar kerja HSE lebih mudah
          </>
        ) : (
          <>
            I don't just run HSE —{" "}
            <strong className="font-semibold text-[#F4F5F6]">I build its tools</strong> so HSE work gets easier
          </>
        )}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B9BEC6] sm:text-base">
        {lang === "id"
          ? "Kebanyakan praktisi K3 berhenti di prosedur dan formulir. Saya mengubah masalah harian HSE menjadi perangkat lunak yang benar-benar dipakai: dirancang dari pengalaman lapangan dan regulasi Indonesia, dibangun fullstack (React, TypeScript, Supabase), dan diterbitkan live — bukan sekadar konsep di slide."
          : "Most HSE practitioners stop at procedures and forms. I turn everyday HSE problems into software that actually gets used: designed from field experience and Indonesian regulation, built fullstack (React, TypeScript, Supabase), and shipped live — not slideware."}
      </p>

      <div className="mt-10">
        {PETA.map((p, i) => (
          <article
            key={p.alat.id}
            className="grid gap-2 border-t border-[rgba(230,231,233,0.10)] py-6 sm:gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <p className="min-w-0 text-sm leading-relaxed text-[#858A92] break-words">
              <span className="mr-3 font-mono text-xs tabular-nums text-[#858A92]">{String(i + 1).padStart(2, "0")}</span>
              {p.masalah[lang]}
            </p>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#E6E7E9] break-words sm:text-2xl">
                {p.alat[lang]}
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#A8ADB6]">{p.mudah[lang]}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-12 text-[13px] font-medium text-[#858A92]">
        {lang === "id" ? "Daftar Skill Saya" : "My Skill Inventory"}
      </h3>
      <div className="mt-4">
        {DAFTAR_SKILL.map((g) => (
          <div
            key={g.kelompok.id}
            className="grid gap-2 border-t border-[rgba(230,231,233,0.10)] py-6 sm:gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
          >
            <h4 className="min-w-0 text-base font-semibold text-[#E6E7E9] break-words">{g.kelompok[lang]}</h4>
            <p className="min-w-0 text-[15px] leading-[1.9] text-[#A8ADB6] break-words">
              {g.items[lang].map((item, i) => (
                <span key={item}>
                  {i > 0 ? <span aria-hidden className="mx-2 text-[#858A92]">·</span> : null}
                  {item}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-6 border-t border-[rgba(230,231,233,0.10)] sm:grid-cols-4">
        {BUKTI.map((b) => (
          <div key={b.label.id} className="min-w-0 py-5">
            <div className="font-mono text-3xl font-semibold tabular-nums text-[#E6E7E9] sm:text-4xl">{b.angka}</div>
            <div className="mt-1.5 text-[13px] leading-snug text-[#858A92] break-words">{b.label[lang]}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={() => onExplore("tools-k3")}
          className="pressable btn-bordeaux-pearl inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[20px] px-5 text-sm font-semibold"
        >
          {lang === "id" ? "Lihat Platform Tools K3" : "See the Tools K3 Platform"}
          <ArrowDownRight className="h-4 w-4" strokeWidth={2.1} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => onExplore("prototipe")}
          className="pressable glass-pill-dark btn-shine inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[20px] px-5 text-sm font-medium"
        >
          {lang === "id" ? "Coba 6 Prototipe HSE" : "Try the 6 HSE Prototypes"}
          <ArrowDownRight className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2.1} aria-hidden />
        </button>
        <p className="flex items-center text-[13px] text-[#858A92] sm:ml-2">
          React · TypeScript · Tailwind · Supabase · Vercel
        </p>
      </div>
    </section>
  );
}
