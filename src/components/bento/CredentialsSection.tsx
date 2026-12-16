import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  Factory,
  Flame,
  GraduationCap,
  HardHat,
  Layers,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HRD_SECTOR_READINESS, type Lang } from "@/data/portfolioData";
import { ImageLightbox4KModal, type LightboxSlide } from "@/components/Modals";
import { Parallax } from "@/components/Parallax";

interface Props {
  lang: Lang;
  onExploreTools: () => void;
  onOpenResume: () => void;
}

const SECTOR_ICONS = [HardHat, Factory, Flame, Truck];

interface Certificate {
  id: string;
  icon: typeof Award;
  image: string;
  number: string;
  date: Record<Lang, string>;
  title: Record<Lang, string>;
  issuer: Record<Lang, string>;
  desc: Record<Lang, string>;
  chips: Record<Lang, string[]>;
}

const CERTIFICATES: Certificate[] = [
  {
    id: "ak3u",
    icon: Award,
    image: "/images/sertifikat/ak3u.webp?v=bx1",
    number: "No. AK3U-AK1049/1226/002",
    date: { id: "24 Nov – 8 Des 2026", en: "24 Nov – 8 Dec 2026" },
    title: {
      id: "Pembinaan Calon Ahli K3 Umum — Sertifikasi KEMNAKER RI",
      en: "General OHS Expert Candidate Training — KEMNAKER RI Certification",
    },
    issuer: {
      id: "PT Mutiara Mutu Sertifikasi (PJK3)",
      en: "PT Mutiara Mutu Sertifikasi (licensed OHS training provider)",
    },
    desc: {
      id: "Menyelesaikan pembinaan Calon Ahli Keselamatan dan Kesehatan Kerja Umum selama 12 hari: landasan UU No. 1 Tahun 1970, P2K3 dan SMK3, norma K3 konstruksi, instalasi listrik dan penanggulangan kebakaran, kesehatan dan lingkungan kerja, manajemen risiko dan analisa kecelakaan, mekanik serta pesawat uap dan bejana tekanan — ditutup praktik kunjungan lapangan, evaluasi post test, dan seminar. Sertifikat resmi Kementerian Ketenagakerjaan RI sedang dalam proses penerbitan (estimasi maks. 120 hari kerja sejak 8 Desember 2026).",
      en: "Completed the 12-day General OHS Expert candidate program: Law No. 1/1970 foundations, P2K3 and SMK3, construction, electrical and fire-protection norms, occupational health and work environment, risk management and accident analysis, mechanical and pressure-vessel safety — capped by a field inspection practicum, post test, and seminar. The official Ministry of Manpower certificate is in issuance (est. max. 120 working days from 8 December 2026).",
    },
    chips: {
      id: ["UU 1/1970", "P2K3 & SMK3", "Manajemen Risiko", "PUBT", "Praktik Lapangan"],
      en: ["Law 1/1970", "P2K3 & SMK3", "Risk Management", "Pressure Vessels", "Field Practicum"],
    },
  },
  {
    id: "basic-first-aid",
    icon: HeartPulse,
    image: "/images/sertifikat/basic-first-aid.webp?v=bx1",
    number: "No. BFA-AK1049/1226/002",
    date: { id: "8 Des 2026", en: "8 Dec 2026" },
    title: { id: "Basic First Aid", en: "Basic First Aid" },
    issuer: {
      id: "PT Mutiara Mutu Sertifikasi",
      en: "PT Mutiara Mutu Sertifikasi",
    },
    desc: {
      id: "Kompetensi pertolongan pertama di tempat kerja: penanganan gangguan umum dan gawat darurat, teknik pembidaian, resusitasi jantung paru (RJP), penanganan patah tulang dan terkilir, serta evakuasi korban kecelakaan kerja.",
      en: "Workplace first-aid competence: general and emergency case handling, splinting technique, cardiopulmonary resuscitation (CPR), fracture and sprain care, and workplace casualty evacuation.",
    },
    chips: {
      id: ["RJP / CPR", "Pembidaian", "Evakuasi Korban"],
      en: ["CPR", "Splinting", "Casualty Evacuation"],
    },
  },
  {
    id: "basic-fire-fighting",
    icon: Flame,
    image: "/images/sertifikat/basic-fire-fighting.webp?v=bx1",
    number: "No. BFF-AK1049/1226/002",
    date: { id: "8 Des 2026", en: "8 Dec 2026" },
    title: { id: "Basic Fire Fighting", en: "Basic Fire Fighting" },
    issuer: {
      id: "PT Mutiara Mutu Sertifikasi",
      en: "PT Mutiara Mutu Sertifikasi",
    },
    desc: {
      id: "Kompetensi dasar penanggulangan kebakaran: teori api dan fenomena kebakaran, prosedur darurat dan evakuasi, pengoperasian Alat Pemadam Api Ringan (APAR), praktik pemadaman dengan APAR, dan pemadaman tradisional karung basah.",
      en: "Foundational firefighting competence: fire theory and phenomena, emergency and evacuation procedures, portable extinguisher (APAR) operation, live extinguisher practice, and traditional wet-sack suppression.",
    },
    chips: {
      id: ["Teori Api", "APAR", "Evakuasi Kebakaran"],
      en: ["Fire Theory", "Extinguishers", "Fire Evacuation"],
    },
  },
  {
    id: "surat-keterangan",
    icon: FileCheck2,
    image: "/images/sertifikat/surat-keterangan.webp?v=bx1",
    number: "No. 002/AK1049/MMS/XII/2026",
    date: { id: "8 Des 2026", en: "8 Dec 2026" },
    title: {
      id: "Surat Keterangan Pembinaan AK3U",
      en: "AK3U Training Completion Letter",
    },
    issuer: {
      id: "PT Mutiara Mutu Sertifikasi · Depok",
      en: "PT Mutiara Mutu Sertifikasi · Depok",
    },
    desc: {
      id: "Surat keterangan resmi PJK3 yang menyatakan penyelesaian Pembinaan Calon Ahli K3 Umum Sertifikasi Kementerian Ketenagakerjaan RI pada 24 November – 8 Desember 2026, sebagai bukti kelulusan selama sertifikat resmi Kemnaker diterbitkan.",
      en: "Official provider letter attesting completion of the KEMNAKER RI General OHS Expert candidate training on 24 November – 8 December 2026, serving as proof of graduation while the official ministry certificate is issued.",
    },
    chips: {
      id: ["Bukti Kelulusan", "PJK3 Resmi"],
      en: ["Proof of Completion", "Licensed Provider"],
    },
  },
];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function CredentialsSection({ lang, onExploreTools, onOpenResume }: Props) {
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);
  const [certIdx, setCertIdx] = useState<number | null>(null);
  const certSlides: LightboxSlide[] = CERTIFICATES.map((c) => ({
    id: c.id,
    badge: lang === "id" ? "SERTIFIKAT" : "CERTIFICATE",
    title: c.title[lang],
    subtitle: `${c.issuer[lang]} · ${c.date[lang]} · ${c.number}`,
    imageDesktop: c.image,
  }));
  const activeSector = HRD_SECTOR_READINESS[activeSectorIdx] ?? HRD_SECTOR_READINESS[0];
  const ActiveSectorIcon = SECTOR_ICONS[activeSectorIdx % SECTOR_ICONS.length];

  return (
    <section id="kredensial" aria-labelledby="credentials-heading" className="mt-16 scroll-mt-24 md:mt-24">
      <Parallax speed={0.03} max={8} mobileMax={0} className="mx-auto max-w-2xl text-center">
        <h2
          id="credentials-heading"
          className="text-2xl font-normal leading-tight tracking-[-0.03em] text-[#C4C9D1] [text-wrap:balance] sm:text-3xl lg:text-4xl"
        >
          {lang === "id" ? (
            <>
              Sertifikasi <strong className="font-semibold text-[#F4F5F6]">AK3U Kemenaker RI</strong> &amp; Latar Belakang Teknik Sipil
            </>
          ) : (
            <>
              <strong className="font-semibold text-[#F4F5F6]">AK3U Kemenaker RI</strong> Certification &amp; Civil Engineering Background
            </>
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B9BEC6] [text-wrap:pretty] sm:text-base">
          {lang === "id"
            ? "Sertifikasi K3 resmi, latar belakang Teknik Sipil, dan platform Tools K3 yang saya kembangkan sendiri."
            : "Official OHS certification, a civil engineering background, and the Tools K3 platform I developed."}
        </p>
      </Parallax>

      {/* ASYMMETRIC GARNET GLASS CREDENTIALS */}
      <div className="mt-8 space-y-5 md:mt-10">
        {/* FLAGSHIP PANEL: AK3U Kemenaker RI · Mutiara Mutu Sertifikasi + Executive HSE Portrait */}
        <article className="grid items-stretch gap-8 border-t border-[rgba(230,231,233,0.10)] pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#A8ADB6]">
                <Award className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={2} />
                <span>AK3U Kemenaker RI · PJK3 Mutiara Mutu Sertifikasi</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F4F5F6] sm:text-2xl lg:text-[1.75rem]">
                {lang === "id"
                  ? "Ahli K3 Umum (AK3U)"
                  : "General OHS Expert (AK3U)"}
              </h3>

              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#D8DBDF]">
                {lang === "id"
                  ? "Menyelesaikan pembinaan dan sertifikasi Ahli K3 Umum Kemenaker RI melalui PJK3 Mutiara Mutu Sertifikasi. Materinya mencakup UU No. 1/1970, SMK3 PP No. 50/2012, P2K3, serta K3 mekanik, listrik, kebakaran, dan konstruksi."
                  : "Completed the Kemenaker RI General OHS Expert (AK3U) training and certification through PJK3 Mutiara Mutu Sertifikasi, covering Law No. 1/1970, SMK3 PP 50/2012, P2K3, and mechanical, electrical, fire, and construction safety."}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { code: "UU 1 / 1970", desc: "Keselamatan" },
                  { code: "PP 50 / 2012", desc: "Audit SMK3" },
                  { code: "PER.03 / 1998", desc: "Statistik K3" },
                  { code: "PER.04 / 1980", desc: "Sistem APAR" },
                ].map((law) => (
                  <div
                    key={law.code}
                    className="border-t border-[rgba(230,231,233,0.10)] pt-2"
                  >
                    <div className="font-mono text-[10px] font-semibold text-[#E6E7E9]">{law.code}</div>
                    <div className="mt-0.5 text-[11px] text-[#B9BEC6]">{law.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://mutiaramutusertifikasi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable glass-pill-dark inline-flex min-h-[42px] items-center gap-1.5 rounded-[12px] px-4 text-xs font-medium"
              >
                <span>mutiaramutusertifikasi.com</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.85} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] items-center gap-1.5 rounded-[12px] px-5 text-xs font-semibold"
              >
                <span>{lang === "id" ? "Ringkasan CV" : "CV Summary"}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative">

              {/* Velvet Bordeaux Silk Portrait Feather Blend */}
              <div className="overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)]">
                <img
                  src="/images/ahmad-hse-front-wide.webp?v=studio3"
                  alt="Ahmad Rizki Syah Putra, S.T. — Ahli K3 Umum Kemenaker RI"
                  className="aspect-[4/3] w-full object-cover object-[50%_18%] lg:aspect-[4/5]"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Floating Verified Credential Strip */}
              <figcaption className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] text-[#171A21]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2.1} />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[#F4F5F6]">
                      Ahmad Rizki Syah Putra, S.T.
                    </div>
                    <div className="truncate text-[10px] text-[#A8ADB6]">
                      AK3U Kemenaker RI · HSE Officer
                    </div>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-semibold text-[#A8ADB6]">AK3U</span>
              </figcaption>
            </figure>
          </div>
        </article>

        {/* SECONDARY 2-COL EDITORIAL SPLIT INSIDE ONE GARNET SHEET */}
        <div className="grid grid-cols-1 border-t border-[rgba(230,231,233,0.10)] md:grid-cols-2 md:divide-x md:divide-[rgba(230,231,233,0.10)]">
          <article className="flex flex-col justify-between py-6 md:pr-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center text-[#A8ADB6]">
                  <GraduationCap className="h-5 w-5 text-[#A8ADB6]" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-medium text-[#A8ADB6]">OKT 2026</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F5F6]">
                {lang === "id" ? "S1 Teknik Sipil" : "B.Eng. Civil Engineering"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Latar belakang Teknik Sipil membantu saya menilai kondisi lapangan, termasuk metode pengangkatan, stabilitas area kerja, izin kerja (PTW), dan zona eksklusi."
                  : "My civil engineering background helps me assess site conditions, including lifting methods, work-area stability, work permits (PTW), and exclusion zones."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#A8ADB6]/16 pt-4 text-xs">
              <span className="text-[#8E939C]">Tuban &amp; Surabaya · All Indonesia</span>
              <button
                type="button"
                onClick={onOpenResume}
                className="font-semibold text-[#E6E7E9] hover:text-white"
              >
                {lang === "id" ? "Lihat Kualifikasi →" : "View Credentials →"}
              </button>
            </div>
          </article>

          <article className="flex flex-col justify-between border-t border-[rgba(230,231,233,0.10)] py-6 md:border-t-0 md:pl-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center text-[#A8ADB6]">
                  <Layers className="h-5 w-5 text-[#A8ADB6]" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-semibold text-[#E6E7E9]">18 MODUL HSE</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F5F6]">
                {lang === "id" ? "Pengembang Tools K3" : "Tools K3 Developer"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Mengembangkan Tools K3 (18 modul) dan skrip Python/AI untuk membantu pekerjaan administratif HSE, dari IBPR 5×5 dan patroli 17 titik sampai PTW dan laporan P2K3."
                  : "I develop Tools K3 (18 modules) and Python/AI scripts to support HSE administrative work, from 5×5 IBPR and 17-point patrols to work permits and P2K3 reports."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#A8ADB6]/16 pt-4 text-xs">
              <span className="text-[#8E939C]">Offline-First + Cloud Sync</span>
              <button
                type="button"
                onClick={onExploreTools}
                className="font-semibold text-[#E6E7E9] hover:text-white"
              >
                {lang === "id" ? "Lihat Tools K3 →" : "View Tools K3 →"}
              </button>
            </div>
          </article>
        </div>

        {/* CERTIFICATE GALLERY: AK3U FLAGSHIP + SUPPORTING DOCUMENTS */}
        <div className="border-t border-[rgba(230,231,233,0.10)] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-[#F4F5F6] sm:text-xl">
                {lang === "id" ? "Sertifikat" : "Certificates"}
              </h3>
              <p className="mt-0.5 text-xs text-[#B9BEC6]">
                {lang === "id"
                  ? "Dokumen hasil pembinaan di PT Mutiara Mutu Sertifikasi. Klik untuk memperbesar."
                  : "Training documents from PT Mutiara Mutu Sertifikasi. Click to enlarge."}
              </p>
            </div>
            <span className="rounded-[12px] text-[#A8ADB6] font-mono text-[10px] font-semibold tracking-wider text-[#E6E7E9]">
              {lang === "id" ? "4 DOKUMEN · DES 2026" : "4 DOCUMENTS · DEC 2026"}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* AK3U flagship certificate */}
            <article className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setCertIdx(0)}
                aria-label={CERTIFICATES[0].title[lang]}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)]"
              >
                <Parallax speed={0.028} max={10} mobileMax={5}>
                <img
                  src={CERTIFICATES[0].image}
                  alt={CERTIFICATES[0].title[lang]}
                  width={1700}
                  height={2200}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1700/2200] w-full object-cover object-top"
                />
                </Parallax>
                <span className="absolute right-3 bottom-3 rounded-[6px] bg-[#0B0D11]/85 px-2 py-1 text-[11px] font-medium text-[#E6E7E9]">
                  {lang === "id" ? "Perbesar" : "Enlarge"}
                </span>
              </button>
              <div className="pt-4">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] font-semibold whitespace-nowrap text-[#A8ADB6]">{CERTIFICATES[0].number}</span>
                  <span className="font-mono text-[11px] whitespace-nowrap text-[#8E939C]">{CERTIFICATES[0].date[lang]}</span>
                </div>
                <h4 className="mt-2 text-base font-semibold leading-snug text-[#F4F5F6]">
                  {CERTIFICATES[0].title[lang]}
                </h4>
                <p className="mt-1 text-xs font-medium text-[#A8ADB6]">{CERTIFICATES[0].issuer[lang]}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B9BEC6]">{CERTIFICATES[0].desc[lang]}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {CERTIFICATES[0].chips[lang].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-[12px] text-[#A8ADB6] text-[11px] font-medium text-[#E6E7E9]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Supporting certificates */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              {CERTIFICATES.slice(1).map((cert, i) => {
                const CertIcon = cert.icon;
                return (
                  <article
                    key={cert.id}
                    className="flex flex-1 gap-4 border-t border-[rgba(230,231,233,0.10)] py-5 first:border-t-0 first:pt-0 sm:gap-5"
                  >
                    <button
                      type="button"
                      onClick={() => setCertIdx(i + 1)}
                      aria-label={cert.title[lang]}
                      className="group relative w-24 shrink-0 cursor-zoom-in self-start overflow-hidden rounded-[8px] border border-[rgba(230,231,233,0.10)] sm:w-32"
                    >
                      <img
                        src={cert.image}
                        alt={cert.title[lang]}
                        width={1700}
                        height={2200}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[1700/2200] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="flex shrink-0 items-center">
                          <CertIcon className="h-4 w-4 text-[#A8ADB6]" strokeWidth={1.85} />
                        </span>
                        <span className="font-mono text-[11px] font-semibold whitespace-nowrap text-[#A8ADB6]">{cert.number}</span>
                        <span className="font-mono text-[11px] whitespace-nowrap text-[#8E939C]">{cert.date[lang]}</span>
                      </div>
                      <h4 className="mt-2 text-base font-semibold leading-snug text-[#F4F5F6]">{cert.title[lang]}</h4>
                      <p className="mt-0.5 text-xs font-medium text-[#A8ADB6]">{cert.issuer[lang]}</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#B9BEC6]">{cert.desc[lang]}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cert.chips[lang].map((chip) => (
                          <span
                            key={chip}
                            className="rounded-[12px] text-[#A8ADB6] text-[11px] font-medium text-[#E6E7E9]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* CROSS-SECTOR HRD READINESS */}
      <div id="sektor" className="mt-10 scroll-mt-24 border-t border-[rgba(230,231,233,0.10)]">
        <div className="flex flex-col justify-between gap-3 border-b border-[rgba(230,231,233,0.10)] py-5 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[#F4F5F6] sm:text-xl">
              {lang === "id"
                ? "Bidang Penempatan"
                : "Placement Areas"}
            </h3>
            <p className="mt-0.5 text-xs text-[#B9BEC6]">
              {lang === "id"
                ? "Peran yang diminati: HSE Officer, Safety Supervisor, SMK3 Compliance, dan Digital HSE."
                : "Roles of interest: HSE Officer, Safety Supervisor, SMK3 Compliance, and Digital HSE."}
            </p>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-[#D8DBDF] lg:flex">
            <span>Konstruksi</span>
            <span className="text-[#A8ADB6]/45">·</span>
            <span>Manufaktur</span>
            <span className="text-[#A8ADB6]/45">·</span>
            <span>Energi &amp; B3</span>
            <span className="text-[#A8ADB6]/45">·</span>
            <span>Logistik</span>
          </div>
        </div>

        {/* Desktop 4-Column Hairline Matrix */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-[#A8ADB6]/16">
          {HRD_SECTOR_READINESS.map((sec, idx) => {
            const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
            const isActive = activeSectorIdx === idx;
            return (
              <button
                key={sec.id}
                type="button"
                onMouseEnter={() => setActiveSectorIdx(idx)}
                onClick={() => setActiveSectorIdx(idx)}
                className={`flex flex-col justify-between p-6 text-left transition-colors ${
                  isActive
                    ? "bg-gradient-to-b from-[#454B55]/22 to-[#333943]/12"
                    : "hover:bg-[#333943]/18"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] text-[#171A21]"
                          : "border border-[#A8ADB6]/22 bg-[#333943]/35 text-[#E6E7E9]"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div className="text-sm font-semibold leading-snug text-[#F4F5F6]">
                      {sec.title[lang]}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#B9BEC6]">{sec.focus[lang]}</p>
                </div>

                <div className="mt-5 font-mono text-[10px] font-medium text-[#A8ADB6]">
                  {sec.standards}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Interactive Snap-Scroll Tabs */}
        <div className="p-4 sm:p-6 lg:hidden">
          <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto pb-2" role="tablist">
            {HRD_SECTOR_READINESS.map((sec, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              const isSelected = activeSectorIdx === idx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSectorIdx(idx)}
                  className={`pressable inline-flex min-h-[40px] shrink-0 snap-start items-center gap-1.5 rounded-[12px] px-3.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#E6E7E9] text-[#171A21]"
                      : "glass-pill-dark"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                  <span className="whitespace-nowrap">{sec.title[lang].split("&")[0].trim()}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="mt-3 rounded-[8px] p-4"
            >
              <div className="flex items-center gap-2.5">
                <ActiveSectorIcon className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2} />
                <div className="text-sm font-semibold text-[#F4F5F6]">{activeSector.title[lang]}</div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D8DBDF]">
                {activeSector.focus[lang]}
              </p>
              <div className="mt-3 font-mono text-[10px] font-medium text-[#A8ADB6]">
                {activeSector.standards}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ImageLightbox4KModal
        open={certIdx !== null}
        slides={certSlides}
        activeIdx={certIdx ?? 0}
        onChangeIdx={(idx) => setCertIdx(idx)}
        onClose={() => setCertIdx(null)}
        lang={lang}
      />
    </section>
  );
}
