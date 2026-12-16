import { ArrowUpRight, ClipboardCheck, ShieldCheck } from "lucide-react";
import { COMPLIANCE_MATRIX, type Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  onContact: () => void;
  onInspectCases: () => void;
}

export function CapabilitiesBentoGrid({ lang, onContact, onInspectCases }: Props) {
  return (
    <section aria-labelledby="matrix-heading" className="mt-16 space-y-16 md:mt-24 md:space-y-24">
      {/* COMPLIANCE & SAFETY CAPABILITY MATRIX */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="matrix-heading"
              className="text-2xl font-normal tracking-[-0.03em] text-[#C4C9D1] sm:text-3xl"
            >
              {lang === "id" ? (
                <>
                  Pengalaman <strong className="font-semibold text-[#F4F5F6]">Lapangan &amp; Sistem K3</strong>
                </>
              ) : (
                <>
                  Field Experience &amp; <strong className="font-semibold text-[#F4F5F6]">Safety Systems</strong>
                </>
              )}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#B9BEC6]">
              {lang === "id"
                ? "Pengawasan K3 di lapangan, didukung tools digital untuk HIRADC dan inspeksi alat."
                : "Field safety supervision, supported by digital tools for HIRADC and equipment inspection."}
            </p>
          </div>

          <button
            type="button"
            onClick={onContact}
            className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-[20px] px-5 text-xs font-semibold sm:self-auto"
          >
            <span>{lang === "id" ? "Hubungi Saya" : "Contact Me"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
          </button>
        </div>

        <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {COMPLIANCE_MATRIX.map((cell) => (
            <div
              key={cell.id}
              className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t border-[rgba(230,231,233,0.10)] py-3.5"
            >
              <dt className="min-w-0 text-[15px] font-semibold tracking-tight text-[#E6E7E9] break-words">
                {cell.label}
              </dt>
              <dd className="text-right text-[13px] text-[#858A92] break-words">
                {cell.sub[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ASYMMETRIC 2 + 3 GARNET GLASS STUDIO BENTO GRID */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="max-w-xl text-2xl font-normal leading-snug tracking-[-0.03em] text-[#C4C9D1] sm:text-3xl">
            {lang === "id" ? (
              <>
                Pengalaman <strong className="font-semibold text-[#F4F5F6]">pengawasan K3</strong> di lapangan.
              </>
            ) : (
              <>
                Field <strong className="font-semibold text-[#F4F5F6]">safety supervision</strong> experience.
              </>
            )}
          </h2>

          <button
            type="button"
            onClick={onInspectCases}
            className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-[20px] px-5 text-xs font-semibold sm:self-auto"
          >
            <span>{lang === "id" ? "Lihat Studi Kasus" : "View Case Studies"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-6">
          {/* WIDE CARD 1 (Col Span 3): Layered Field Photography Composition */}
          <div className="flex min-w-0 flex-col border-t border-[rgba(230,231,233,0.10)] pt-6 lg:col-span-3">
            <div className="relative flex items-end justify-start">
              <div className="relative z-10 flex flex-wrap items-end gap-3 sm:gap-4">
                <div className="min-w-0">
                  <img
                    src="/images/hse-excavation.webp"
                    alt={lang === "id" ? "Inspeksi galian dan sheet pile di lapangan" : "Excavation and sheet pile field inspection"}
                    width={1600}
                    height={900}
                    className="h-36 w-28 object-cover object-[30%_50%] sm:h-44 sm:w-36"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pt-2 text-[11px] font-medium tracking-wide text-[#858A92]">
                    PTW &amp; SITE
                  </div>
                </div>

                <div className="min-w-0">
                  <img
                    src="/images/hse-rigging.webp"
                    alt={lang === "id" ? "Pengawasan operasi angkat dan hook crane" : "Lifting operation and crane hook supervision"}
                    width={1600}
                    height={900}
                    className="h-44 w-36 object-cover object-[48%_50%] sm:h-52 sm:w-44"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="flex items-center gap-1.5 pt-2 text-[11px] font-semibold tracking-wide text-[#E6E7E9]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={2} />
                    <span>RIGGING P2H</span>
                  </div>
                </div>

                <div className="min-w-0">
                  <img
                    src="/images/hse-hero.webp"
                    alt={lang === "id" ? "Inspeksi struktur baja dengan tablet digital" : "Steel structure inspection with digital tablet"}
                    width={1376}
                    height={768}
                    className="h-36 w-28 object-cover object-[38%_50%] sm:h-44 sm:w-36"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pt-2 text-[11px] font-medium tracking-wide text-[#858A92]">
                    APD 100%
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5">
              <h3 className="text-lg font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Mitigasi Bahaya di Titik Kerja" : "Hazard Mitigation at the Source"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menggunakan latar belakang Teknik Sipil dan materi AK3U untuk mengidentifikasi risiko sebelum pekerjaan dimulai."
                  : "Using my civil engineering background and AK3U training to identify risks before work begins."}
              </p>
            </div>
          </div>

          {/* WIDE CARD 2 (Col Span 3): Verification Garnet Glass Envelope */}
          <div className="flex min-w-0 flex-col border-t border-[rgba(230,231,233,0.10)] pt-6 lg:col-span-3">
            <div className="relative flex items-start justify-start">
              <div className="relative z-10 w-full min-w-0">
                <div className="font-mono text-4xl font-semibold tabular-nums text-[#E6E7E9]">0</div>
                <div className="mt-2 text-[15px] font-semibold text-[#E6E7E9]">
                  {lang === "id" ? "Rekap Kepatuhan & Audit K3" : "HSE Compliance & Audit Log"}
                </div>
                <div className="mt-1 text-[13px] text-[#858A92]">
                  SMK3 PP 50/2012 · Harian &amp; Mingguan
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#A8ADB6]">
                  <span className="font-semibold text-[#E6E7E9]">0 Near-Miss</span>
                  <span>PTW Aktif</span>
                  <span>SMKK Ready</span>
                </div>
              </div>
            </div>

            <div className="pt-5">
              <h3 className="text-lg font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Pelaporan K3" : "Safety Reporting"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menyusun catatan inspeksi, kepatuhan APD, izin kerja (PTW), dan laporan K3 harian–mingguan."
                  : "Preparing inspection records, PPE compliance notes, work permits (PTW), and daily–weekly safety reports."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 3 (Col Span 2): Orbiting Tool & Safety Constellation */}
          <div className="flex min-w-0 flex-col border-t border-[rgba(230,231,233,0.10)] pt-6 lg:col-span-2">
            <div className="relative flex items-start justify-start">
              <div className="relative z-10 flex items-baseline gap-4">
                <span className="font-mono text-5xl font-semibold tracking-tight text-[#E6E7E9]">K3</span>
                <span className="text-[13px] leading-relaxed text-[#858A92]">
                  RKS · SOP · HIRADC
                </span>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Ekstraksi LLM & Python" : "LLM & Python Extraction"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menggunakan Python dan AI untuk menyaring klausul RKS/SOP menjadi item HIRADC."
                  : "Using Python and AI to extract K3 requirements from RKS/SOP documents into HIRADC items."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 4 (Col Span 2): JSA & Toolbox Briefing System UI */}
          <div className="flex min-w-0 flex-col border-t border-[rgba(230,231,233,0.10)] pt-6 lg:col-span-2">
            <div className="relative flex items-start justify-start">
              <div className="relative z-10 w-full min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-medium text-[#858A92]">JSA Briefing Sheet</span>
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#E6E7E9]" strokeWidth={2} />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#E6E7E9]">17 Pt</span>
                  <span className="text-[13px] font-medium text-[#858A92]">Shift Readiness</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#A8ADB6]">
                  <span className="font-semibold text-[#E6E7E9]">APD Check</span>
                  <span>PTW / LOTO</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Briefing Pagi yang Jelas" : "Clear Morning JSA Briefs"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menyampaikan risiko pekerjaan hari itu secara ringkas sebelum kru mulai bekerja."
                  : "Briefing the crew on the day's risks before work begins."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 5 (Col Span 2): Real 4K Dark IBPR Preview Frame */}
          <div className="flex min-w-0 flex-col border-t border-[rgba(230,231,233,0.10)] pt-6 lg:col-span-2">
            <div className="relative">
              <div className="relative w-full min-w-0">
                <img
                  src="/images/tools-k3/02-ibpr-dark-4k.webp?v=carbon1"
                  alt="Matriks IBPR 5x5 — Tools K3 Dark 4K"
                  width={3840}
                  height={2400}
                  className="aspect-[16/10] w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Matriks Risiko 5×5 & Audit" : "5×5 IBPR & Audit Suite"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Platform Tools K3 18 modul memantau matriks risiko 5×5, patroli 17 titik, APAR, hingga kalkulasi statistik PER.03/MEN/1998."
                  : "18-module HSE suite unifying interactive 5×5 risk matrices, shift patrols, extinguisher alerts, and accident metrics."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
