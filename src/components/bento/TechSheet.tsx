import { FileText } from "lucide-react";

import { TECH_SHEET_ROWS, type Lang } from "@/data/portfolioData";

interface TechSheetProps {
  lang: Lang;
}

/**
 * Bagian "Lembar Teknis".
 *
 * Sengaja keluar dari bahasa kaca cair: border tebal, sudut tajam, bayangan
 * keras tanpa blur, penggaris tick, dan cap miring — supaya terbaca seperti
 * gambar teknik yang ditempel di dinding gelap. Grain hidup (feTurbulence
 * yang digeser dengan steps()) hanya dihidupkan di dalam panel ini, jadi
 * biaya repaint-nya terbatas pada satu bidang kecil.
 */
export function TechSheet({ lang }: TechSheetProps) {
  return (
    <section id="lembar" aria-labelledby="lembar-heading" className="mt-14 scroll-mt-24 sm:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <FileText className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {lang === "id" ? "Lembar Teknis" : "Technical Sheet"}
          </span>
          <h2
            id="lembar-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Satu lembar, <strong className="font-semibold text-white">seluruh dasar teknis</strong> terlihat
              </>
            ) : (
              <>
                One sheet, <strong className="font-semibold text-white">every technical basis</strong> in view
              </>
            )}
          </h2>
        </div>
        <p className="font-mono text-[10.5px] leading-relaxed tracking-wide text-[#71717A] uppercase sm:shrink-0 sm:text-right">
          {lang === "id" ? "Ringkasan kualifikasi" : "Qualification summary"}
        </p>
      </div>

      <div className="relative mt-8 isolate">
        <div className="relative overflow-hidden border-2 border-white/85 bg-[#0A0A0C] shadow-[10px_10px_0_0_rgba(255,255,255,0.13)]">
          <div className="blueprint-grain pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />

          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-white/45" />
          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t border-r border-white/45" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-white/45" />
          <span aria-hidden="true" className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-b border-r border-white/45" />

          <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-white/85 px-5 py-4 sm:px-7">
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
              {lang === "id" ? "Lembar Teknis K3" : "K3 Technical Sheet"}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
              Ahli K3 Umum · Kemenaker RI
            </span>
          </div>

          <dl className="relative grid gap-x-10 px-5 py-1 sm:grid-cols-2 sm:px-7">
            {TECH_SHEET_ROWS.map((row) => (
              <div
                key={row.label.en}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-dashed border-white/12 py-3"
              >
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                  {row.label[lang]}
                </dt>
                <dd className="ml-auto text-right text-[12.5px] font-medium text-white">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-2 border-white/85 px-5 py-4 sm:px-7">
            <span aria-hidden="true" className="ruler-ticks h-2 w-28 shrink-0" />
            <span className="rotate-[-1.6deg] border-2 border-white/70 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-white/90 uppercase">
              AK3U · Kemenaker RI
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
              Ahmad Rizki S. P.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
