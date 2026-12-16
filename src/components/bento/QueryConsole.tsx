import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessagesSquare } from "lucide-react";

import { HERO_QUERIES, type Lang } from "@/data/portfolioData";
import { BorderBeam } from "@/components/ui/border-beam";

interface QueryConsoleProps {
  lang: Lang;
  onContact?: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Section 10 — Konsol tanya-jawab.
 *
 * Empat pertanyaan yang paling sering muncul saat wawancara HRD/HSE disusun
 * sebagai tab vertikal di kiri dan panel jawaban bergaya konsol di kanan.
 * Navigasi keyboard mengikuti pola WAI-ARIA tablist: panah atas/bawah,
 * panah kiri/kanan, Home, dan End.
 */
export function QueryConsole({ lang, onContact }: QueryConsoleProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (next: number) => {
    const total = HERO_QUERIES.length;
    const idx = ((next % total) + total) % total;
    setActiveIdx(idx);
    tabRefs.current[idx]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab(activeIdx + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab(activeIdx - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(HERO_QUERIES.length - 1);
        break;
      default:
        break;
    }
  };

  const active = HERO_QUERIES[activeIdx] ?? HERO_QUERIES[0];

  return (
    <section id="tanya" aria-labelledby="tanya-heading" className="mt-16 scroll-mt-24 md:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <MessagesSquare className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {lang === "id" ? "Tanya-Jawab Rekruter" : "Recruiter Q&A"}
          </span>
          <h2
            id="tanya-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Pertanyaan yang Sering <strong className="font-semibold text-white">Diajukan</strong>
              </>
            ) : (
              <>
                Frequently Asked <strong className="font-semibold text-white">Questions</strong>
              </>
            )}
          </h2>
        </div>

        <p className="font-mono text-[10.5px] leading-relaxed tracking-wide text-[#71717A] uppercase sm:shrink-0 sm:text-right">
          {lang === "id" ? "Klik atau ↑ ↓ untuk berpindah" : "Click or ↑ ↓ to switch"}
        </p>
      </div>

      <div className="mt-7 grid gap-3 lg:grid-cols-12 lg:gap-5">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={lang === "id" ? "Pertanyaan rekruter" : "Recruiter questions"}
          onKeyDown={handleKeyDown}
          className="flex flex-col gap-2 lg:col-span-5"
        >
          {HERO_QUERIES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tanya-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`tanya-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIdx(idx)}
                className={`group relative overflow-hidden rounded-[20px] border px-4 py-3.5 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-white/20 text-white"
                    : "border-white/10 text-[#A1A1AA] hover:border-white/20 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    layoutId="tanya-active-panel"
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-[20px] bg-white/[0.09]"
                  />
                ) : null}

                <span className="relative z-10 flex items-start gap-3">
                  <span
                    className={`mt-0.5 font-mono text-[10px] font-bold tabular-nums transition-colors ${
                      isActive ? "text-white" : "text-[#71717A] group-hover:text-[#A1A1AA]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-wider uppercase opacity-80">
                      {item.pill[lang]}
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug font-medium">
                      {item.prompt[lang]}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <div className="glass-obsidian relative overflow-hidden rounded-[20px]">
            <BorderBeam
              size={180}
              duration={11}
              borderWidth={1.5}
              colorFrom="rgba(255,255,255,0.75)"
              colorTo="rgba(255,255,255,0)"
            />

            <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span aria-hidden="true" className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </span>
                <span className="truncate font-mono text-[10.5px] tracking-wide text-[#71717A]">
                  konsultasi_k3 --{" "}
                  {active ? active.id.replace(/-/g, "_") : "ringkasan"}
                </span>
              </div>
              <span className="shrink-0 rounded-[20px] border border-white/15 bg-white/[0.07] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
                AK3U
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {active ? (
                <motion.div
                  key={active.id}
                  role="tabpanel"
                  id={`tanya-panel-${active.id}`}
                  aria-labelledby={`tanya-tab-${active.id}`}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="relative min-h-[236px] px-4 py-5 sm:px-6 sm:py-6"
                >
                  <h3 className="text-base leading-snug font-semibold text-white [text-wrap:pretty] sm:text-lg">
                    {active.prompt[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] [text-wrap:pretty]">
                    {active.answer[lang]}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {onContact ? (
            <button
              type="button"
              onClick={onContact}
              className="pressable glass-pill-dark mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[20px] px-5 text-sm font-semibold sm:w-auto"
            >
              {lang === "id" ? "Hubungi Saya" : "Contact Me"}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
