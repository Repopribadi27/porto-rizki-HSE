import { type CSSProperties } from "react";
import { Check, Layers } from "lucide-react";

import { CONTROL_LAYERS, type Lang } from "@/data/portfolioData";

interface ControlStackProps {
  lang: Lang;
}

/**
 * Bagian "Tumpukan Lapis Kendali".
 *
 * Hirarki pengendalian risiko divisualkan sebagai tumpukan kertas: setiap
 * kartu langsung menempel (sticky) di dalam daftar bersama dengan jarak
 * puncak yang bertambah sedikit per lapis, sehingga kartu berikutnya
 * menutupi kartu sebelumnya saat halaman digulir — tanpa ruang kosong
 * antar kartu selain celah daftar. Seluruhnya dikerjakan
 * `position: sticky` tanpa animasi, jadi tetap tenang saat
 * pengguna meminta gerak minimal maupun saat Lenis menggerakkan halaman.
 */
export function ControlStack({ lang }: ControlStackProps) {
  return (
    <section id="lapis" aria-labelledby="lapis-heading" className="mt-14 scroll-mt-24 sm:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <Layers className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {lang === "id" ? "Lapis Kendali" : "Layers of Control"}
          </span>
          <h2
            id="lapis-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Empat lapis yang <strong className="font-semibold text-white">menahan risiko</strong> sebelum APD
              </>
            ) : (
              <>
                Four layers of defence <strong className="font-semibold text-white">before PPE</strong>
              </>
            )}
          </h2>
          <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-[#A1A1AA]">
            {lang === "id"
              ? "Hierarki pengendalian risiko, dari yang paling efektif sampai lapis terakhir."
              : "Keep scrolling to watch each layer cover the one before — strongest control through to weakest."}
          </p>
        </div>
      </div>

      <ol className="mt-8 flex list-none flex-col gap-3 sm:gap-4">
        {CONTROL_LAYERS.map((layer, index) => (
          <li
            key={layer.id}
            className="sticky"
            style={{ top: `calc(5.25rem + ${index * 1.15}rem)`, zIndex: 10 + index } as CSSProperties}
          >
            <div className="glass-obsidian stack-card-surface rounded-[20px] p-5 shadow-beautiful-lg sm:p-7">
              <div className="flex items-start gap-4 sm:gap-6">
                <span
                  aria-hidden="true"
                  className="font-mono text-3xl leading-none font-bold tracking-tighter text-white/25 sm:text-4xl"
                >
                  {layer.index}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
                      {layer.name[lang]}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] tracking-[0.18em] text-[#71717A] uppercase">
                        {lang === "id" ? "Kekuatan" : "Strength"}
                      </span>
                      <span className="flex h-1.5 w-20 items-center rounded-full bg-white/12">
                        <span
                          aria-hidden="true"
                          className="h-1.5 rounded-full bg-white"
                          style={{ width: `${((CONTROL_LAYERS.length - index) / CONTROL_LAYERS.length) * 100}%` }}
                        />
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">{layer.summary[lang]}</p>

                  <ul className="mt-3 space-y-1.5">
                    {layer.points[lang].map((point) => (
                      <li key={point} className="flex gap-2 text-[12.5px] leading-relaxed text-[#D4D4D8]">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-white" strokeWidth={2.5} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
