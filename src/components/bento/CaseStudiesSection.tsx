import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { Lens } from "@/components/ui/lens";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { CASE_STUDIES, type CaseStudy, type Lang } from "@/data/portfolioData";

interface CaseStudiesSectionProps {
  lang: Lang;
  /** Aktifkan lensa pembesar hanya pada perangkat berpointer presisi. */
  finePointer: boolean;
  onOpenStudy: (study: CaseStudy) => void;
}

/**
 * Section 5 — Studi Kasus HSE terpilih beserta filter kategori.
 * Dipisah dari App.tsx agar berkas utama tetap ringkas dan mudah ditelusuri.
 */
export function CaseStudiesSection({ lang, finePointer, onOpenStudy }: CaseStudiesSectionProps) {
  const [filterCat, setFilterCat] = useState<"all" | "field" | "tech">("all");

  const filteredStudies = useMemo(() => {
    if (filterCat === "all") return CASE_STUDIES;
    return CASE_STUDIES.filter((s) => s.category === filterCat);
  }, [filterCat]);

  return (
          <section id="karya" className="mt-16 scroll-mt-24 md:mt-24">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-normal tracking-[-0.03em] text-[#A1A1AA] sm:text-3xl">
                  {lang === "id" ? (
                    <>
                      Studi Kasus <strong className="font-semibold text-white">K3</strong>
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold text-white">Safety Case Studies</strong>
                    </>
                  )}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#A1A1AA]">
                  {lang === "id"
                    ? "Klik kartu untuk melihat bahaya, pengendalian, dan hasilnya."
                    : "Click a card to see the hazards, controls, and results."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter case studies">
                {(
                  [
                    { key: "all", label: { id: "Semua", en: "All" } },
                    { key: "field", label: { id: "Operasional K3", en: "Field HSE" } },
                    { key: "tech", label: { id: "Tools K3 & AI", en: "Tools & AI" } },
                  ] as const
                ).map((tab) => {
                  const active = filterCat === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilterCat(tab.key)}
                      aria-pressed={active}
                      className={`relative pressable min-h-[38px] rounded-[20px] px-4 text-xs font-semibold ${
                        active ? "text-[#09090B]" : "glass-pill-dark"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="caseFilterPill"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{tab.label[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredStudies.map((study) => (
                <SpotlightCard
                  key={study.id}
                  theme="dark"
                  spotlightColor="#FFFFFF"
                  intensity={0.14}
                  borderGlow={0.4}
                  spotlightSize={320}
                  className="glass-obsidian !p-4 flex h-full flex-col justify-between rounded-[20px]"
                  style={
                    {
                      "--spotlight-card-surface": "rgba(18, 18, 22, 0.58)",
                      "--spotlight-card-border": "rgba(255, 255, 255, 0.14)",
                    } as CSSProperties
                  }
                >
                  <div>
                    <div className="bg-silk-sheen-panel overflow-hidden rounded-[20px] border border-white/10 p-2.5">
                      {finePointer ? (
                        <Lens zoomFactor={1.45} lensSize={145} ariaLabel={study.title[lang]}>
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#09090B] shadow-beautiful-sm">
                            <img
                              src={study.image}
                              alt={study.title[lang]}
                              style={{ objectPosition: study.imagePosition ?? "50% 50%" }}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        </Lens>
                      ) : (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#09090B] shadow-beautiful-sm">
                          <img
                            src={study.image}
                            alt={study.title[lang]}
                            style={{ objectPosition: study.imagePosition ?? "50% 50%" }}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>

                    <div className="px-2 pt-5 pb-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium">
                        <span className="text-[#D4D4D8]">{study.tag[lang]}</span>
                        <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
                          {study.year}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-white">
                        {study.title[lang]}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {study.overview[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-2 pb-1">
                    <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3.5">
                      {study.metrics.map((m) => (
                        <div key={m.value}>
                          <div className="text-[11px] text-[#71717A]">{m.label[lang]}</div>
                          <div className="mt-0.5 font-mono text-xs font-semibold text-white">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenStudy(study)}
                      className="pressable glass-pill-dark mt-4 flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 text-xs font-semibold"
                    >
                      <span>
                        {lang === "id" ? "Lihat Detail" : "View Details"}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#09090B]">
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                    </button>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
  );
}
