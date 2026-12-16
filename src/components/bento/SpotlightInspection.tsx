import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { Flashlight } from "lucide-react";

import { SPOTLIGHT_HAZARDS, type Lang } from "@/data/portfolioData";

interface SpotlightInspectionProps {
  lang: Lang;
  finePointer: boolean;
}

/**
 * Bagian "Senter Inspeksi".
 *
 * Lembar bahaya ditampilkan dua kali: lapisan dasar yang tetap terbaca, dan
 * lapisan terang di atasnya yang dibuka lewat mask radial mengikuti kursor.
 * Sorot menyala sejak panel terlihat, jadi mekanismenya langsung terbaca
 * sebelum pengguna sempat menggerakkan kursor.
 * Efeknya seperti menyorotkan senter di lembar inspeksi malam hari. Pada
 * perangkat sentuh atau saat pengguna meminta gerak minimal, mask dimatikan
 * sehingga seluruh kendali langsung terbaca tanpa perlu berinteraksi.
 */
export function SpotlightInspection({ lang, finePointer }: SpotlightInspectionProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const interactive = finePointer && !reduced;
  const showFull = revealed || !interactive;

  const trackTorch = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || revealed) return;
    const panel = panelRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty("--torch-x", `${event.clientX - rect.left}px`);
    panel.style.setProperty("--torch-y", `${event.clientY - rect.top}px`);
  };

  const renderSheet = (bright: boolean) => (
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {SPOTLIGHT_HAZARDS.map((hazard) => (
        <li key={hazard.id} className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-[10px] font-semibold tracking-widest ${
                bright ? "text-white" : "text-[#9A9AA3]"
              }`}
            >
              {hazard.code}
            </span>
            <span
              className={`rounded-[20px] border px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase ${
                bright ? "border-white/45 text-white" : "border-white/15 text-[#9A9AA3]"
              }`}
            >
              {hazard.level[lang]}
            </span>
          </div>

          <h3
            className={`mt-2 text-[15px] leading-snug font-semibold ${
              bright ? "text-white" : "text-[#C4C4CC]"
            }`}
          >
            {hazard.zone[lang]}
          </h3>

          <p className={`mt-2 font-mono text-[9.5px] tracking-[0.16em] uppercase ${bright ? "text-[#A1A1AA]" : "text-[#71717A]"}`}>
            {lang === "id" ? "Bahaya" : "Hazard"}
          </p>
          <p className={`mt-1 text-[12.5px] leading-relaxed ${bright ? "text-[#D4D4D8]" : "text-[#9A9AA3]"}`}>
            {hazard.hazard[lang]}
          </p>

          <p className={`mt-2.5 font-mono text-[9.5px] tracking-[0.16em] uppercase ${bright ? "text-[#A1A1AA]" : "text-[#71717A]"}`}>
            {lang === "id" ? "Kendali Wajib" : "Required Control"}
          </p>
          <p className={`mt-1 text-[12.5px] leading-relaxed ${bright ? "text-white" : "text-[#9A9AA3]"}`}>
            {hazard.control[lang]}
          </p>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="senter" aria-labelledby="senter-heading" className="mt-14 scroll-mt-24 sm:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <Flashlight className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {lang === "id" ? "Senter Inspeksi" : "Inspection Torch"}
          </span>
          <h2
            id="senter-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Sorot tiap bahaya sebelum <strong className="font-semibold text-white">jadi insiden</strong>
              </>
            ) : (
              <>
                Spotlight each hazard <strong className="font-semibold text-white">before it happens</strong>
              </>
            )}
          </h2>
        </div>
        <p className="font-mono text-[10.5px] leading-relaxed tracking-wide text-[#71717A] uppercase sm:shrink-0 sm:text-right">
          {lang === "id" ? "Enam pekerjaan berisiko tinggi" : "Six high-risk activities"}
        </p>
      </div>

      <div
        ref={panelRef}
        onPointerMove={trackTorch}
        style={{ "--torch-x": "50%", "--torch-y": "50%" } as CSSProperties}
        className="sentor-panel glass-obsidian relative mt-7 overflow-hidden rounded-[20px] bg-[#07070b]"
      >
        <div className="relative p-5 sm:p-8">
          {renderSheet(false)}

          <div
            aria-hidden="true"
            data-revealed={showFull}
            className="sentor-layer pointer-events-none absolute inset-0 p-5 sm:p-8"
          >
            {renderSheet(true)}
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{ opacity: interactive && !revealed ? 1 : 0 }}
          className="sentor-rim pointer-events-none absolute inset-0 transition-opacity duration-500"
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10.5px] leading-relaxed tracking-wide text-[#71717A] uppercase">
          {interactive
            ? revealed
              ? lang === "id"
                ? "Mode sorot penuh aktif — seluruh kendali terbaca."
                : "Full spotlight active — every control is readable."
              : lang === "id"
                ? "Gerakkan kursor di atas lembar untuk menyorot tiap bahaya."
                : "Move the cursor across the sheet to spotlight each hazard."
            : lang === "id"
              ? "Sorot penuh aktif agar seluruh kendali langsung terbaca."
              : "Full spotlight active so every control reads at once."}
        </p>

        {interactive ? (
          <button
            type="button"
            onClick={() => setRevealed((value) => !value)}
            aria-pressed={revealed}
            className="pressable glass-pill-dark inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-[20px] px-4 text-xs font-semibold"
          >
            <Flashlight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            {revealed
              ? lang === "id"
                ? "Kembali ke mode sorot"
                : "Back to spotlight mode"
              : lang === "id"
                ? "Sorot seluruh lembar"
                : "Spotlight the whole sheet"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
