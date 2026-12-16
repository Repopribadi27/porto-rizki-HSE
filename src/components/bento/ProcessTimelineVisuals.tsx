import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Check, CheckCircle2, FileCheck2, ShieldCheck, Terminal } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  HIERARCHY_OF_CONTROLS_5,
  PROCESS_STAGES,
  SHOWCASE_SCENARIOS,
  type Lang,
} from "@/data/portfolioData";

interface Props {
  lang: Lang;
  scenarioIdx: number;
  onSelectScenario: (idx: number) => void;
  checkedGates: Record<string, boolean>;
  onToggleGate: (idx: number) => void;
}

export function ProcessTimelineVisuals({
  lang,
  scenarioIdx,
  onSelectScenario,
  checkedGates,
  onToggleGate,
}: Props) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const activeScenario = SHOWCASE_SCENARIOS[scenarioIdx] ?? SHOWCASE_SCENARIOS[0];
  const totalGates = activeScenario.checks[lang].length;
  const verifiedCount = activeScenario.checks[lang].filter(
    (_, idx) => checkedGates[`${activeScenario.id}-${idx}`] !== false
  ).length;

  const residualRisk =
    verifiedCount === totalGates
      ? activeScenario.riskAfter
      : Math.round(
          activeScenario.riskAfter +
            ((activeScenario.riskBefore - activeScenario.riskAfter) *
              (totalGates - verifiedCount)) /
              totalGates
        );

  const reductionPct = Math.round(
    ((activeScenario.riskBefore - residualRisk) / activeScenario.riskBefore) * 100
  );

  return (
    <section id="sistem" aria-labelledby="process-heading" className="mt-16 scroll-mt-24 md:mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="process-heading"
          className="text-2xl font-normal tracking-[-0.03em] text-[#C4C9D1] [text-wrap:balance] sm:text-3xl lg:text-4xl"
        >
          {lang === "id" ? (
            <>
              Cara Kerja &amp; <strong className="font-semibold text-[#F4F5F6]">Hierarki Pengendalian</strong>
            </>
          ) : (
            <>
              How I Work &amp; the <strong className="font-semibold text-[#F4F5F6]">Hierarchy of Controls</strong>
            </>
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B9BEC6] sm:text-base">
          {lang === "id"
            ? "Tahapan kerja saya, dari identifikasi bahaya sampai tindak lanjut temuan, mengikuti hierarki pengendalian."
            : "My work process, from hazard identification to follow-up of findings, following the hierarchy of controls."}
        </p>
      </div>

      <div ref={timelineRef} className="relative mx-auto mt-12 max-w-[1080px] space-y-12 md:mt-16 md:space-y-20">
        {/* Static Base Guide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 bottom-10 left-1/2 hidden w-px -translate-x-1/2 border-l border-dashed border-[#A8ADB6]/25 lg:block"
        />
        {/* Live Scroll-Linked Garnet Light Conduit */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="pointer-events-none absolute top-10 bottom-10 left-1/2 hidden w-[2px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-[#E6E7E9] via-[#454B55] to-[#333943] shadow-[0_0_12px_rgba(126,53,70,0.65)] lg:block"
        />

        {PROCESS_STAGES.map((stage, idx) => {
          const isEvenVisualLeft = idx % 2 === 1;
          const stepNumber = idx + 1;

          const textColumn = (
            <div className={isEvenVisualLeft ? "lg:pl-14" : "lg:pr-14"}>
              <div className="flex items-center gap-2.5">
                <span className="rounded-[20px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-xs font-bold text-[#171A21]">
                  {stage.step}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-[#F4F5F6] sm:text-2xl">
                  {stage.title[lang]}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#B9BEC6]">{stage.description[lang]}</p>

              <ul className="mt-4 space-y-2">
                {stage.bullets[lang].map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-xs text-[#D8DBDF] sm:text-sm">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#A8ADB6]/35 bg-[#333943]/55 text-[#E6E7E9]">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          );

          const renderVisualStudio = () => {
            if (stage.key === "discover") {
              return (
                <div className="glass-obsidian bg-silk-sheen-panel relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[20px] p-5 sm:p-6">
                  <div className="relative z-10 w-full max-w-[330px]">
                    <div className="glass-inner rounded-[8px] p-4">
                      <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 pb-2.5">
                        <span className="text-xs font-semibold text-[#F4F5F6]">
                          RKS &amp; Site Inspection Map
                        </span>
                        <FileCheck2 className="h-4 w-4 text-[#A8ADB6]" strokeWidth={1.75} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-[#A8ADB6]/16 bg-[#333943]/25 p-3">
                          <div className="font-mono text-[10px] font-semibold text-[#E6E7E9]">
                            AK3U &amp; PP 50/2012
                          </div>
                          <div className="mt-1 text-[11px] text-[#B9BEC6]">
                            SMK3 Compliance Audit
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#A8ADB6]/16 bg-[#333943]/25 p-3">
                          <div className="font-mono text-[10px] font-semibold text-[#E6E7E9]">
                            PTW &amp; LOTO GATE
                          </div>
                          <div className="mt-1 text-[11px] text-[#B9BEC6]">
                            High-Risk Clearance
                          </div>
                        </div>
                        <div className="col-span-2 flex items-center justify-between rounded-xl border border-[#A8ADB6]/18 bg-[#0B0D11]/70 px-3 py-2.5">
                          <span className="text-[11px] font-medium text-[#D8DBDF]">
                            {lang === "id" ? "Ekstrak Klausul SMKK & SOP" : "Extracted SMKK & SOP Gates"}
                          </span>
                          <span className="rounded-[20px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#171A21]">
                            VERIFIED
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            if (stage.key === "design") {
              return (
                <div className="glass-obsidian bg-silk-sheen-panel relative overflow-hidden rounded-[20px] p-4 sm:p-5">
                  <div className="glass-inner rounded-[8px] p-4 sm:p-5">
                    <div className="no-scrollbar flex snap-x gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="HIRADC Scenario Tabs">
                      {SHOWCASE_SCENARIOS.map((sc, sIdx) => {
                        const active = scenarioIdx === sIdx;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => onSelectScenario(sIdx)}
                            className={`pressable min-h-[34px] shrink-0 snap-start rounded-[20px] px-3 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                              active
                                ? "bg-[#E6E7E9] text-[#171A21] shadow-xs"
                                : "glass-pill-dark"
                            }`}
                          >
                            {sc.chip[lang]}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#A8ADB6]/18 bg-[#0B0D11]/70 px-3.5 py-3 sm:flex-row sm:items-center">
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="font-mono text-[10px] font-semibold text-[#A8ADB6] uppercase">
                          {activeScenario.hierarchyLabel[lang]}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[#B9BEC6]">
                          {activeScenario.calloutMidA[lang]} → {activeScenario.calloutMidB[lang]}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 border-t border-[#A8ADB6]/16 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                        <div className="text-right">
                          <div className="font-mono text-[9px] text-[#8E939C]">
                            {lang === "id" ? "Awal" : "Init"}
                          </div>
                          <div className="font-mono text-sm font-semibold tabular-nums text-[#8E939C] line-through">
                            {activeScenario.riskBefore}
                          </div>
                        </div>
                        <span className="text-xs text-[#A8ADB6]">→</span>
                        <div className="text-right">
                          <div className="font-mono text-[9px] font-semibold text-[#E6E7E9]">
                            {lang === "id" ? "Sisa" : "Res"}
                          </div>
                          <div className="text-2xl font-bold leading-none tabular-nums text-[#F4F5F6]">
                            <NumberTicker
                              key={activeScenario.id}
                              startValue={activeScenario.riskBefore}
                              value={residualRisk}
                              direction="up"
                              className="text-2xl font-bold tabular-nums text-[#F4F5F6]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {HIERARCHY_OF_CONTROLS_5.map((hc, hcIdx) => (
                          <div
                            key={hc.tier}
                            title={`${hc.tier}. ${hc.name[lang]} — ${hc.desc[lang]}`}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold transition-colors ${
                              hcIdx === 0
                                ? "border-[#E6E7E9]/45 bg-[#E6E7E9] text-[#171A21]"
                                : hcIdx <= 2
                                  ? "border-[#A8ADB6]/30 bg-[#454B55]/40 text-[#F4F5F6]"
                                  : "border-[#A8ADB6]/18 bg-[#333943]/35 text-[#E6E7E9]"
                            }`}
                          >
                            <span className="font-mono text-[9px] font-bold opacity-80">{hc.tier}</span>
                            <span className="whitespace-nowrap">{hc.name[lang]}</span>
                          </div>
                        ))}
                      </div>

                    <div className="mt-3 space-y-2">
                      {activeScenario.checks[lang].map((checkText, cIdx) => {
                        const key = `${activeScenario.id}-${cIdx}`;
                        const isChecked = checkedGates[key] !== false;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => onToggleGate(cIdx)}
                            aria-pressed={isChecked}
                            className={`pressable flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                              isChecked
                                ? "border border-[#A8ADB6]/30 bg-[#333943]/32 text-[#F4F5F6]"
                                : "border border-[#A8ADB6]/10 bg-[#171A21]/25 text-[#8E939C]"
                            }`}
                          >
                            <span className="leading-snug">{checkText}</span>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isChecked
                                  ? "bg-[#E6E7E9] text-[#171A21]"
                                  : "border border-[#A8ADB6]/35 bg-transparent text-transparent"
                              }`}
                            >
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="font-semibold text-[#E6E7E9]">
                        {verifiedCount === totalGates
                          ? activeScenario.statusLabel[lang]
                          : lang === "id"
                            ? `${verifiedCount}/${totalGates} gate aktif (-${reductionPct}%)`
                            : `${verifiedCount}/${totalGates} gates active (-${reductionPct}%)`}
                      </span>
                      <span className="text-[#8E939C]">{activeScenario.exportFile}</span>
                    </div>
                  </div>
                </div>
              );
            }

            if (stage.key === "develop") {
              return (
                <div className="glass-obsidian bg-silk-sheen-panel relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[20px] p-5">
                  <div className="glass-inner relative z-10 w-full max-w-[360px] overflow-hidden rounded-[8px]">
                    <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 bg-[#333943]/25 px-4 py-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#E6E7E9]">
                        <Terminal className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.9} />
                        audit_rks_p2h.py
                      </span>
                      <span className="rounded-[20px] bg-[#E6E7E9] px-2 py-0.5 font-mono text-[9px] font-bold text-[#171A21]">
                        PYTHON + LLM
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-[#D8DBDF]">
                      <code>
                        <span className="text-[#A8ADB6]">def</span> verify_site_readiness(rks_pdf, p2h_log):{"\n"}
                        {"  "}clauses = llm_extract_smkk(rks_pdf){"\n"}
                        {"  "}matrix = build_hiradc(clauses, ppe=<span className="font-semibold text-[#F4F5F6]">True</span>){"\n"}
                        {"  "}fleet_ok = check_daily_p2h(p2h_log){"\n"}
                        {"  "}<span className="text-[#A8ADB6]">return</span> {"{"}{"\n"}
                        {"    "}<span className="text-[#E6E7E9]">"exclusion_zone"</span>: <span className="text-[#A8ADB6]">"CLEAR"</span>,{"\n"}
                        {"    "}<span className="text-[#E6E7E9]">"fleet_p2h"</span>: fleet_ok,{"\n"}
                        {"    "}<span className="text-[#E6E7E9]">"near_miss"</span>: 0{"\n"}
                        {"  "}{"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              );
            }

            return (
              <div className="glass-obsidian bg-silk-sheen-panel relative overflow-hidden rounded-[20px] p-5">
                <div className="glass-inner rounded-[8px] p-5">
                  <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 pb-3">
                    <div>
                      <div className="font-mono text-[10px] font-semibold text-[#A8ADB6]">
                        AUDIT COMPLIANCE LEDGER
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[#F4F5F6]">
                        {lang === "id" ? "Status Kesiapan" : "Readiness Status"}
                      </div>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] text-[#171A21]">
                      <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="mt-4 divide-y divide-[#A8ADB6]/16 text-xs">
                    {[
                      {
                        label: lang === "id" ? "Catatan Near-Miss & LTI" : "Near-Miss & LTI Record",
                        val: "0 Insiden",
                      },
                      {
                        label: lang === "id" ? "Modul Sistem Tools K3" : "Tools K3 Active Suite",
                        val: "18 Modul",
                      },
                      {
                        label: lang === "id" ? "Acuan Dasar Hukum RI" : "Indonesian Legal Basis",
                        val: "27 Regulasi",
                      },
                      {
                        label: lang === "id" ? "Audit Harian P2H & PTW" : "Daily P2H & PTW Log",
                        val: "100% Verifikasi",
                      },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between py-2.5">
                        <span className="text-[#B9BEC6]">{row.label}</span>
                        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#E6E7E9]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={2} />
                          {row.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          };

          return (
            <div key={stage.step} className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-0">
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 z-20 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4F5F6]/60 bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] font-mono text-xs font-bold text-[#171A21] shadow-[0_0_20px_rgba(126,53,70,0.45)] lg:flex"
              >
                {stepNumber}
              </div>

              {isEvenVisualLeft ? (
                <>
                  <div className="order-2 min-w-0 lg:order-1 lg:pr-14">{renderVisualStudio()}</div>
                  <div className="order-1 min-w-0 lg:order-2">{textColumn}</div>
                </>
              ) : (
                <>
                  <div className="min-w-0">{textColumn}</div>
                  <div className="min-w-0 lg:pl-14">{renderVisualStudio()}</div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
