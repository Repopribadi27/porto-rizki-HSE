import { motion } from "motion/react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { SITE_METRICS, type Lang } from "@/data/portfolioData";

interface MetricsBandProps {
  lang: Lang;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Section 3 — Rekam jejak angka.
 *
 * Enam kartu kaca berisi angka yang seluruhnya diambil dari isi portofolio ini.
 * Angka dianimasikan naik saat masuk viewport, sementara nilai sebenarnya tetap
 * tersedia sebagai teks untuk pembaca layar dan mesin pencari.
 */
export function MetricsBand({ lang }: MetricsBandProps) {
  return (
    <section id="angka" aria-labelledby="angka-heading" className="mt-16 scroll-mt-24 md:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#858A92]">
            {lang === "id" ? "Ringkasan" : "Summary"}
          </p>
          <h2
            id="angka-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A8ADB6] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Angka yang <strong className="font-semibold text-white">bisa diaudit</strong>, bukan klaim
              </>
            ) : (
              <>
                Numbers you can <strong className="font-semibold text-white">audit</strong>, not claims
              </>
            )}
          </h2>
        </div>

        <p className="text-[13px] leading-relaxed text-[#858A92] sm:shrink-0 sm:text-right">
          {lang === "id" ? "Diambil dari isi portofolio ini" : "Taken from this portfolio"}
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
        {SITE_METRICS.map((metric, idx) => {
          return (
            <motion.li
              key={metric.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: idx * 0.06 }}
              className="min-w-0 border-t border-[rgba(230,231,233,0.10)] py-5"
            >

              <div>
                <div className="flex items-baseline text-white">
                  <span className="sr-only">{`${metric.value}${metric.suffix ?? ""}`}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-4xl leading-none font-semibold tabular-nums sm:text-5xl"
                  >
                    <NumberTicker value={metric.value} delay={0.1 + idx * 0.06} />
                  </span>
                  {metric.suffix ? (
                    <span
                      aria-hidden="true"
                      className="ml-1 font-mono text-lg font-medium text-[#858A92]"
                    >
                      {metric.suffix}
                    </span>
                  ) : null}
                </div>
                <div className="mt-2.5 text-sm leading-snug font-medium text-[#E6E7E9] break-words">
                  {metric.label[lang]}
                </div>
                <div className="mt-1 text-[13px] leading-snug text-[#858A92] break-words">
                  {metric.detail[lang]}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
