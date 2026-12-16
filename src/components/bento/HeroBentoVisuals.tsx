import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Layers,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  onSelectScenario?: (idx: number) => void;
}

export function HeroBentoVisuals({ lang, onSelectScenario }: Props) {
  return (
    <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [mask-image:linear-gradient(to_right,black_93%,transparent_100%)] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:[mask-image:none]">
      {/* CARD 1: Universal Site Safety & PTW */}
      <button
        type="button"
        onClick={() => onSelectScenario?.(0)}
        className="group glass-obsidian hover-lift pressable flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col rounded-[20px] p-3.5 text-left md:w-auto md:max-w-none"
      >
        <div className="bg-silk-sheen-panel relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-4">
          <div className="relative z-10 w-full max-w-[245px] space-y-2.5 transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="glass-inner flex items-center justify-between rounded-xl px-3 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A8ADB6]/25 bg-[#333943]/55 text-[#E6E7E9]">
                  <HardHat className="h-4 w-4 text-[#A8ADB6]" strokeWidth={1.75} />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-medium text-[#A8ADB6]">
                    PTW &amp; HIRADC
                  </div>
                  <div className="text-xs font-semibold text-[#F4F5F6]">
                    {lang === "id" ? "Kendali Area Kritis" : "Critical Zone Control"}
                  </div>
                </div>
              </div>
              <span className="rounded-[20px] bg-[#E6E7E9] px-2 py-0.5 font-mono text-[10px] font-bold text-[#171A21]">
                PASS
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                { icon: ShieldCheck, label: "SMK3" },
                { icon: Lock, label: "PTW / LOTO" },
                { icon: ClipboardCheck, label: "APD 100%" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-inner flex flex-col items-center justify-center gap-1 rounded-xl py-2"
                >
                  <item.icon className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.75} />
                  <span className="font-mono text-[9px] font-medium text-[#E6E7E9]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-2 px-2 pt-4 pb-1.5">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-[#F4F5F6]">
              {lang === "id" ? "Pengawasan K3 & Izin Kerja" : "Site Safety & PTW Control"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
              {lang === "id"
                ? "Pengawasan pekerjaan berisiko tinggi: HIRADC, izin kerja (PTW), dan pemeriksaan APD."
                : "Supervision of high-risk work: HIRADC, work permits (PTW), and PPE checks."}
            </p>
          </div>
          <span className="btn-bordeaux-pearl mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </button>

      {/* CARD 2: Equipment P2H & Rigging Exclusion */}
      <button
        type="button"
        onClick={() => onSelectScenario?.(1)}
        className="group glass-obsidian hover-lift pressable flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col rounded-[20px] p-3.5 text-left md:w-auto md:max-w-none"
      >
        <div className="bg-silk-sheen-panel relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-4">
          <div className="relative z-10 w-full max-w-[245px] transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="glass-inner rounded-xl p-3">
              <div className="flex items-center justify-between border-b border-[#A8ADB6]/18 pb-2">
                <span className="text-[11px] font-semibold text-[#F4F5F6]">
                  {lang === "id" ? "Protokol Alat Berat & Angkat" : "Fleet P2H & Rigging Gate"}
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#A8ADB6]" strokeWidth={1.85} />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span className="text-[#B9BEC6]">
                  {lang === "id" ? "Zona Eksklusi Kru" : "Exclusion Perimeter"}
                </span>
                <span className="font-mono font-semibold text-[#E6E7E9]">100% STERIL</span>
              </div>

              <div className="mt-2 grid grid-cols-4 gap-1">
                {["P2H", "JSA", "SLING", "LOTO"].map((tag) => (
                  <div
                    key={tag}
                    className="flex h-6 items-center justify-center rounded-md border border-[#A8ADB6]/22 bg-[#333943]/35 font-mono text-[9px] font-semibold text-[#E6E7E9]"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto -mt-1.5 flex w-[88%] items-center justify-between rounded-b-xl border border-t-0 border-[#A8ADB6]/20 bg-[#171A21]/75 px-3 py-1.5 text-[10px] font-medium text-[#D8DBDF] backdrop-blur-md">
              <span>Pinch-Point Free</span>
              <span className="font-mono font-semibold text-[#E6E7E9]">0 Near-Miss</span>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-2 px-2 pt-4 pb-1.5">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-[#F4F5F6]">
              {lang === "id" ? "Keselamatan Alat & Zona Eksklusi" : "Equipment P2H & Exclusion Zone"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
              {lang === "id"
                ? "Pemeriksaan metode kerja dan P2H alat sebelum operasi, serta pengamanan area di bawah beban."
                : "Pre-operation method and equipment (P2H) checks, and keeping the area under suspended loads clear."}
            </p>
          </div>
          <span className="btn-bordeaux-pearl mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </button>

      {/* CARD 3: Real 4K Dark Mode Preview Card */}
      <button
        type="button"
        onClick={() => onSelectScenario?.(2)}
        className="group glass-obsidian hover-lift pressable flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col rounded-[20px] p-3.5 text-left md:w-auto md:max-w-none"
      >
        <div className="bg-silk-sheen-panel relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-2.5">
          <div className="relative h-full w-full overflow-hidden rounded-[8px] border border-[#A8ADB6]/25 bg-[#0B0D11] shadow-beautiful-md">
            <img
              src="/images/tools-k3/01-dashboard-dark-4k.webp?v=carbon1"
              alt="Tools K3 — Platform 18 Modul HSE"
              width={3840}
              height={2400}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute right-2 bottom-2 left-2 flex items-center justify-between rounded-xl border border-[#A8ADB6]/25 bg-[#0B0D11]/88 px-2.5 py-1.5 backdrop-blur-md">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#F4F5F6]">
                <Layers className="h-3 w-3 text-[#A8ADB6]" strokeWidth={2} />
                <span>Tools K3 Suite</span>
              </span>
              <span className="flex items-center gap-1 font-mono text-[9px] font-semibold text-[#E6E7E9]">
                <Activity className="h-3 w-3 text-[#A8ADB6]" />
                18 MODUL
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-2 px-2 pt-4 pb-1.5">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-[#F4F5F6]">
              {lang === "id" ? "Platform Tools K3 & AI Audit" : "Tools K3 Suite & AI Automation"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
              {lang === "id"
                ? "Aplikasi web buatan sendiri dengan 18 modul, ditambah otomasi Python & LLM untuk membantu penyusunan JSA/HIRADC."
                : "A self-built web app with 18 modules, plus Python & LLM automation to help prepare JSA/HIRADC documents."}
            </p>
          </div>
          <span className="btn-bordeaux-pearl mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </button>
    </div>
  );
}
