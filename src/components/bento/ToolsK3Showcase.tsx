import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Gauge,
  Grid2X2,
  Maximize2,
  Monitor,
  Moon,
  Pause,
  Play,
  QrCode,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sun,
} from "lucide-react";
import { Lens } from "@/components/ui/lens";
import { ImageLightbox4KModal, type LightboxSlide } from "@/components/Modals";
import {
  TOOLS_K3_GROUPS,
  TOOLS_K3_SPOTLIGHTS,
  type Lang,
} from "@/data/portfolioData";

interface Props {
  lang: Lang;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const TAB_ICONS = [
  Gauge,
  Grid2X2,
  QrCode,
  ClipboardCheck,
  Calculator,
  Flame,
  BookOpen,
  Activity,
];

const IBPR_MATRIX_DATA: {
  freqIdx: number;
  sevIdx: number;
  level: "RENDAH" | "SEDANG" | "TINGGI" | "EKSTRIM";
  hazards: { title: string; control: string; tier: string }[];
}[] = [
  {
    freqIdx: 0,
    sevIdx: 4,
    level: "EKSTRIM",
    hazards: [
      { title: "Energi listrik / mesin hidup saat perbaikan", control: "Prosedur LOTO penuh & verifikasi zero-energy", tier: "Rekayasa & Admin" },
      { title: "Paparan ruang terbatas tanpa uji atmosfer gas", control: "Gas detector multi-gas & Izin Ruang Terbatas", tier: "Eliminasi & PTW" },
    ],
  },
  {
    freqIdx: 1,
    sevIdx: 3,
    level: "TINGGI",
    hazards: [
      { title: "Pekerjaan ketinggian >1,8 m tanpa titik tambat", control: "Full-body harness double lanyard & guardrail", tier: "Rekayasa & APD" },
      { title: "Operasi angkat di jalur lintas pekerja aktif", control: "Barikade zona eksklusi & signalman bersertifikat", tier: "Administrasi" },
    ],
  },
  {
    freqIdx: 2,
    sevIdx: 2,
    level: "SEDANG",
    hazards: [
      { title: "Kebisingan area utilitas melebihi NAB 85 dBA", control: "Rotasi shift, penutup akustik & ear muff/plug", tier: "Permenaker 5/2018" },
      { title: "Lantai kerja licin / tumpahan oli mesin", control: "Inspeksi housekeeping 5R & spill kit standar", tier: "Admin & APD" },
    ],
  },
  {
    freqIdx: 3,
    sevIdx: 0,
    level: "RENDAH",
    hazards: [
      { title: "Ergonomi posisi duduk/angkat beban ringan", control: "Manual handling brief & ergonomi workstation", tier: "Administrasi" },
    ],
  },
];

const LAWS_DATA = [
  { cat: "UU", code: "UU No. 1 Tahun 1970", title: "Keselamatan Kerja & Kewajiban APD (Ps. 14)" },
  { cat: "PP", code: "PP No. 50 Tahun 2012", title: "Penerapan Sistem Manajemen K3 (SMK3)" },
  { cat: "Permenaker", code: "PER.03/MEN/1998", title: "Tata Cara Pelaporan & Statistik Kecelakaan" },
  { cat: "Permenaker", code: "PER.04/MEN/1980", title: "Syarat Pemasangan & Pemeliharaan APAR" },
  { cat: "Permenaker", code: "Permenaker No. 5/2018", title: "K3 Lingkungan Kerja & NAB Fisika/Kimia" },
  { cat: "Permenaker", code: "Permenaker No. 13/2025", title: "Kelembagaan & Pelaporan Berkala P2K3" },
];

export function ToolsK3Showcase({ lang }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"real-4k" | "simulator">("real-4k");
  const [captureTheme, setCaptureTheme] = useState<"dark" | "light">("dark");
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [autoPlay, setAutoPlay] = useState(false);
  const [activeGroupId, setActiveGroupId] = useState<string>("operasional");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [simFixes, setSimFixes] = useState<Record<string, boolean>>({
    capa: false,
    apar: false,
    shift: false,
  });
  const baseScore = 75;
  const currentScore =
    baseScore +
    (simFixes.capa ? 10 : 0) +
    (simFixes.apar ? 5 : 0) +
    (simFixes.shift ? 10 : 0);

  const [selectedCell, setSelectedCell] = useState<{ f: number; s: number }>({ f: 0, s: 4 });
  const [manHours, setManHours] = useState(480000);
  const [cases, setCases] = useState(1);
  const [lostDays, setLostDays] = useState(4);
  const [workers, setWorkers] = useState(120);
  const [shiftActive, setShiftActive] = useState<"Pagi" | "Siang" | "Malam">("Pagi");
  const [shiftChecks, setShiftChecks] = useState<boolean[]>([true, true, false, true]);
  const [capaStatus, setCapaStatus] = useState<Record<string, "Open" | "Proses" | "Close">>({
    c1: "Open",
    c2: "Proses",
    c3: "Close",
  });
  const [ptwType, setPtwType] = useState<"Panas" | "Ketinggian" | "Terbatas">("Panas");
  const [quarter, setQuarter] = useState<"1Thn" | "TW1" | "TW2" | "TW3">("1Thn");
  const [lawCat, setLawCat] = useState<"Semua" | "UU" | "PP" | "Permenaker">("Semua");

  useEffect(() => {
    const qMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const qPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setReducedMotion(qMotion.matches);
      if (qMotion.matches) setAutoPlay(false);
      setFinePointer(qPointer.matches);
    };
    sync();
    qMotion.addEventListener("change", sync);
    qPointer.addEventListener("change", sync);
    return () => {
      qMotion.removeEventListener("change", sync);
      qPointer.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay || reducedMotion || lightboxOpen) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TOOLS_K3_SPOTLIGHTS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoPlay, reducedMotion, lightboxOpen]);

  const active = TOOLS_K3_SPOTLIGHTS[activeIdx];
  const activeGroup =
    TOOLS_K3_GROUPS.find((g) => g.id === activeGroupId) ?? TOOLS_K3_GROUPS[0];

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      TOOLS_K3_SPOTLIGHTS.map((item) => ({
        id: item.id,
        title: item.title[lang],
        subtitle: item.summary[lang],
        imageDesktop:
          captureTheme === "dark" ? item.imageDesktopDark : item.imageDesktop,
        imageMobile:
          captureTheme === "dark" ? item.imageMobileDark : item.imageMobile,
      })),
    [lang, captureTheme]
  );

  const freqRate = manHours > 0 ? ((cases * 1_000_000) / manHours).toFixed(2) : "0.00";
  const sevRate = manHours > 0 ? ((lostDays * 1_000_000) / manHours).toFixed(2) : "0.00";
  const altr = cases > 0 ? (lostDays / cases).toFixed(1) : "0.0";
  const incRate = workers > 0 ? ((cases / workers) * 100).toFixed(2) : "0.00";

  const matchedIbpr =
    IBPR_MATRIX_DATA.find(
      (item) => item.freqIdx === selectedCell.f && item.sevIdx === selectedCell.s
    ) ?? IBPR_MATRIX_DATA[0];

  const freqLabels = ["Sangat Sering", "Sering", "Sedang", "Jarang", "Sangat Jarang"];
  const sevLabels = ["Ringan", "Sedang", "Serius", "Berat", "Sangat Berat"];

  const getCellTier = (f: number, s: number): "RENDAH" | "SEDANG" | "TINGGI" | "EKSTRIM" => {
    const riskVal = (5 - f) * (s + 1);
    if (riskVal >= 15) return "EKSTRIM";
    if (riskVal >= 9) return "TINGGI";
    if (riskVal >= 5) return "SEDANG";
    return "RENDAH";
  };

  const getCellStyle = (tier: string, isSelected: boolean) => {
    const ring = isSelected ? "ring-2 ring-[#E6E7E9] ring-offset-1 ring-offset-[#0B0D11] scale-[1.03] z-10" : "";
    if (tier === "EKSTRIM") return `bg-red-500/25 text-red-100 border-red-400/40 ${ring}`;
    if (tier === "TINGGI") return `bg-amber-500/20 text-amber-100 border-amber-400/35 ${ring}`;
    if (tier === "SEDANG") return `bg-[#454B55]/25 text-[#E6E7E9] border-[#A8ADB6]/35 ${ring}`;
    return `bg-emerald-500/18 text-emerald-100 border-emerald-400/32 ${ring}`;
  };

  const renderSimulatorStage = () => {
    if (active.id === "dashboard") {
      const radius = 44;
      const circumference = 2 * Math.PI * radius;
      const strokeDashoffset = circumference - (currentScore / 100) * circumference;

      return (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[8px] border border-[#A8ADB6]/20 p-4 md:col-span-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#A8ADB6]/28 bg-[#333943]/45 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#E6E7E9]">
                  Live Simulasi K3
                </span>
                <div className="mt-2.5 text-lg font-semibold tracking-tight text-[#F4F5F6]">
                  Pusat Komando Kesiapan K3
                </div>
                <p className="mt-1 text-xs text-[#B9BEC6]">
                  {currentScore === 100
                    ? lang === "id"
                      ? "Seluruh temuan kritis dan kesiapan patroli shift terpenuhi optimal."
                      : "All critical findings resolved and shift inspections verified."
                    : lang === "id"
                      ? "Klik tombol aksi di kanan untuk memulihkan Skor Kesiapan K3 ke 100 PTS."
                      : "Toggle recovery actions to watch readiness recover to 100 PTS."}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Patroli 17 Titik", "QR Checkpoint", "Izin PTW", "Darurat (E)"].map((act) => (
                  <span
                    key={act}
                    className="rounded-lg border border-[#A8ADB6]/20 bg-[#333943]/35 px-2.5 py-1 text-[10px] font-medium text-[#E6E7E9]"
                  >
                    + {act}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[8px] p-4 md:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-medium text-[#A8ADB6] uppercase">
                  Skor Kesiapan K3
                </span>
                <span
                  className={`rounded-[12px] px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    currentScore >= 95
                      ? "bg-[#E6E7E9] text-[#171A21]"
                      : "border border-[#A8ADB6]/35 bg-[#333943]/45 text-[#E6E7E9]"
                  }`}
                >
                  {currentScore >= 95 ? "PRIMA" : "BAIK"}
                </span>
              </div>

              <div className="my-2 flex items-center gap-4">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="bordeauxGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E6E7E9" />
                        <stop offset="55%" stopColor="#A8ADB6" />
                        <stop offset="100%" stopColor="#454B55" />
                      </linearGradient>
                    </defs>
                    <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(213,167,177,0.16)" strokeWidth="8" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="url(#bordeauxGaugeGrad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold tabular-nums text-[#F4F5F6]">
                      {currentScore}
                    </span>
                    <span className="font-mono text-[8px] font-medium text-[#A8ADB6]">/ 100</span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  {[
                    { key: "capa", label: "Tutup CAPA (+10)" },
                    { key: "apar", label: "Refill APAR (+5)" },
                    { key: "shift", label: "Patroli Shift (+10)" },
                  ].map((sim) => {
                    const activeSim = simFixes[sim.key];
                    return (
                      <button
                        key={sim.key}
                        type="button"
                        onClick={() =>
                          setSimFixes((prev) => ({ ...prev, [sim.key]: !prev[sim.key] }))
                        }
                        aria-pressed={activeSim}
                        className={`pressable flex min-h-[32px] w-full items-center justify-between rounded-lg border px-2 text-left font-mono text-[10px] font-semibold transition-colors ${
                          activeSim
                            ? "border-[#E6E7E9] bg-[#E6E7E9] text-[#171A21]"
                            : "border-[#A8ADB6]/20 bg-[#333943]/25 text-[#D8DBDF] hover:border-[#A8ADB6]/45"
                        }`}
                      >
                        <span>{sim.label}</span>
                        <Check className={`h-3 w-3 ${activeSim ? "opacity-100" : "opacity-35"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (active.id === "ibpr") {
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5">
            <div className="text-xs font-medium text-[#D8DBDF]">
              {lang === "id"
                ? "Ketuk sel 5×5 untuk memfilter bahaya:"
                : "Click a 5×5 matrix cell to filter hazards:"}
            </div>
            <span className="rounded-[12px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#171A21]">
              {freqLabels[selectedCell.f]} × {sevLabels[selectedCell.s]}
            </span>
          </div>

          <div className="no-scrollbar overflow-x-auto">
            <div className="min-w-[420px] space-y-1.5">
              <div className="grid grid-cols-6 gap-1.5 text-center font-mono text-[9px] font-medium text-[#A8ADB6]">
                <div className="flex items-center justify-end pr-2">FREK \ KEP</div>
                {sevLabels.map((s) => (
                  <div key={s} className="truncate py-1">
                    {s}
                  </div>
                ))}
              </div>
              {freqLabels.map((fLabel, fIdx) => (
                <div key={fLabel} className="grid grid-cols-6 gap-1.5">
                  <div className="flex items-center justify-end pr-2 text-right font-mono text-[9px] text-[#B9BEC6]">
                    {fLabel}
                  </div>
                  {sevLabels.map((_, sIdx) => {
                    const tier = getCellTier(fIdx, sIdx);
                    const isSel = selectedCell.f === fIdx && selectedCell.s === sIdx;
                    return (
                      <button
                        key={`${fIdx}-${sIdx}`}
                        type="button"
                        onClick={() => setSelectedCell({ f: fIdx, s: sIdx })}
                        className={`pressable rounded-lg border py-2 text-center font-mono text-[9px] font-bold transition-all ${getCellStyle(
                          tier,
                          isSel
                        )}`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-xl p-3.5">
            {(matchedIbpr.hazards ?? IBPR_MATRIX_DATA[0].hazards).map((h) => (
              <div
                key={h.title}
                className="flex flex-col justify-between gap-2 rounded-lg border border-[#A8ADB6]/16 bg-[#333943]/20 p-2.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-xs font-semibold text-[#F4F5F6]">{h.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#B9BEC6]">Kendali: {h.control}</div>
                </div>
                <span className="shrink-0 self-start rounded-[12px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#171A21] sm:self-center">
                  {h.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active.id === "statistik") {
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#F4F5F6]">
              Basis Perhitungan PER.03/MEN/1998
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "Pabrik 480k", mh: 480000, cs: 1, ld: 4, wk: 120 },
                { label: "Proyek 250k", mh: 250000, cs: 2, ld: 10, wk: 95 },
                { label: "Zero LTI", mh: 600000, cs: 0, ld: 0, wk: 150 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setManHours(preset.mh);
                    setCases(preset.cs);
                    setLostDays(preset.ld);
                    setWorkers(preset.wk);
                  }}
                  className="pressable glass-pill-dark rounded-[12px] px-2.5 py-1 font-mono text-[10px] font-medium"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl p-3.5 sm:grid-cols-4">
            <label className="block">
              <span className="text-[10px] font-medium text-[#A8ADB6]">Jam Kerja</span>
              <input
                type="number"
                min={1000}
                step={10000}
                value={manHours}
                onChange={(e) => setManHours(Math.max(1000, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-2.5 py-1.5 font-mono text-base font-bold text-[#F4F5F6] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-medium text-[#A8ADB6]">Kasus</span>
              <input
                type="number"
                min={0}
                max={100}
                value={cases}
                onChange={(e) => setCases(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-2.5 py-1.5 font-mono text-base font-bold text-[#F4F5F6] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-medium text-[#A8ADB6]">Hari Hilang</span>
              <input
                type="number"
                min={0}
                max={6000}
                value={lostDays}
                onChange={(e) => setLostDays(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-2.5 py-1.5 font-mono text-base font-bold text-[#F4F5F6] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-medium text-[#A8ADB6]">Pekerja</span>
              <input
                type="number"
                min={1}
                value={workers}
                onChange={(e) => setWorkers(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-lg border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-2.5 py-1.5 font-mono text-base font-bold text-[#F4F5F6] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "FREQUENCY RATE", value: freqRate },
              { label: "SEVERITY RATE", value: sevRate },
              { label: "ALTR (SR / FR)", value: altr },
              { label: "INCIDENCE RATE", value: `${incRate}%` },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl p-3.5">
                <div className="font-mono text-[9px] font-medium text-[#A8ADB6]">{stat.label}</div>
                <div className="mt-1 text-2xl font-bold tabular-nums text-[#F4F5F6]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active.id === "shift17" || active.id === "temuan") {
      const checkItems = [
        "Jalur evakuasi & pintu darurat bebas hambatan (5R)",
        "Pelindung mesin & prosedur LOTO terpasang aman",
        "Kepatuhan APD wajib sesuai identifikasi bahaya",
        "Tabung APAR terjangkau, segel utuh & pin aman",
      ];
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl p-3.5">
            <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 pb-2">
              <span className="text-xs font-semibold text-[#F4F5F6]">Patroli 1-Tangan (QR)</span>
              <div className="flex gap-1">
                {(["Pagi", "Siang", "Malam"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShiftActive(s)}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      shiftActive === s ? "bg-[#E6E7E9] text-[#171A21]" : "bg-[#333943]/35 text-[#B9BEC6]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2.5 space-y-1.5">
              {checkItems.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setShiftChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                  }
                  className="pressable flex min-h-[38px] w-full items-center justify-between gap-2 rounded-lg border border-[#A8ADB6]/16 bg-[#333943]/20 px-2.5 py-2 text-left text-[11px]"
                >
                  <span className="text-[#D8DBDF]">{item}</span>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[9px] font-bold ${
                      shiftChecks[idx]
                        ? "bg-[#E6E7E9] text-[#171A21]"
                        : "bg-[#454B55]/45 text-[#E6E7E9]"
                    }`}
                  >
                    {shiftChecks[idx] ? "OK" : "NG"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-3.5">
            <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 pb-2">
              <span className="text-xs font-semibold text-[#F4F5F6]">Kanban Tindak Lanjut</span>
              <span className="font-mono text-[10px] text-[#A8ADB6]">Ketuk ubah</span>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                { id: "c1", title: "Panel distribusi tanpa pembatas isolasi", tier: "TINGGI" },
                { id: "c2", title: "Selang bertekanan tanpa whip-check", tier: "TINGGI" },
                { id: "c3", title: "Stok respirator area B3 restock", tier: "SEDANG" },
              ].map((card) => {
                const st = capaStatus[card.id];
                const nextStatus = st === "Open" ? "Proses" : st === "Proses" ? "Close" : "Open";
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setCapaStatus((prev) => ({ ...prev, [card.id]: nextStatus }))}
                    className="pressable flex w-full items-center justify-between gap-3 rounded-xl border border-[#A8ADB6]/16 bg-[#333943]/22 p-2.5 text-left"
                  >
                    <div>
                      <div className="text-[11px] font-semibold text-[#F4F5F6]">{card.title}</div>
                      <div className="mt-0.5 font-mono text-[9px] text-[#B9BEC6]">
                        Risiko: {card.tier} → {nextStatus}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-[12px] px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        st === "Close"
                          ? "bg-[#E6E7E9] text-[#171A21]"
                          : st === "Proses"
                            ? "bg-amber-400/25 text-amber-100"
                            : "bg-[#454B55]/50 text-[#E6E7E9]"
                      }`}
                    >
                      {st}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (active.id === "ptw-apar") {
      const ptwMap = {
        Panas: {
          code: "PTW-014 · Pekerjaan Panas",
          req: ["Singkirkan bahan mudah terbakar min. 11 m", "Siagakan APAR siap pakai & Fire Watcher", "Uji atmosfer LEL 0% sebelum pengelasan"],
          pic: "Supervisor Mekanik",
        },
        Ketinggian: {
          code: "PTW-019 · Bekerja di Ketinggian",
          req: ["Inspeksi scaffolding & tagging hijau laik pakai", "Wajib Full Body Harness Double Lanyard", "Sterilkan area bawah dari lalu lintas pekerja"],
          pic: "Site Safety Coordinator",
        },
        Terbatas: {
          code: "PTW-022 · Ruang Terbatas",
          req: ["Kalibrasi Multi-Gas Detector (O2 19.5–23.5%)", "Lock-Out Tag-Out seluruh jalur pipa/listrik", "Standby Rescue Man & sistem komunikasi aktif"],
          pic: "Petugas Madya / AK3U",
        },
      }[ptwType];

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["Panas", "Ketinggian", "Terbatas"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPtwType(t)}
                className={`pressable rounded-[12px] px-3.5 py-1.5 text-xs font-semibold ${
                  ptwType === t ? "bg-[#E6E7E9] text-[#171A21]" : "glass-pill-dark"
                }`}
              >
                Izin {t}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="rounded-xl p-4 sm:col-span-7">
              <div className="font-mono text-xs font-bold text-[#E6E7E9]">{ptwMap.code}</div>
              <div className="mt-1 text-[11px] text-[#A8ADB6]">PIC: {ptwMap.pic}</div>
              <div className="mt-3 space-y-1.5 border-t border-[#A8ADB6]/16 pt-3">
                {ptwMap.req.map((r) => (
                  <div key={r} className="flex items-start gap-2 text-xs text-[#D8DBDF]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A8ADB6]" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-4 sm:col-span-5">
              <div className="font-mono text-[10px] font-semibold text-[#A8ADB6]">
                REGISTER APAR · PER.04/MEN/1980
              </div>
              <div className="mt-2.5 space-y-2 text-xs">
                {[
                  { id: "APAR-01 · Powder 6 kg", due: "95 hari lagi", ok: true },
                  { id: "APAR-02 · CO2 5 kg", due: "20 hari lagi", ok: true },
                  { id: "APAR-03 · Powder 9 kg", due: "Lewat 12 hari", ok: false },
                ].map((unit) => (
                  <div key={unit.id} className="flex items-center justify-between rounded-lg border border-[#A8ADB6]/16 bg-[#333943]/20 px-2.5 py-2">
                    <span className="font-medium text-[#F4F5F6]">{unit.id}</span>
                    <span className={`font-mono text-[10px] font-bold ${unit.ok ? "text-[#E6E7E9]" : "text-[#A8ADB6] underline decoration-[#454B55]"}`}>
                      {unit.due}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    const ratioMap = {
      "1Thn": { pro: 78, react: 22 },
      TW1: { pro: 72, react: 28 },
      TW2: { pro: 81, react: 19 },
      TW3: { pro: 84, react: 16 },
    }[quarter];

    const filteredLaws = LAWS_DATA.filter(
      (law) => lawCat === "Semua" || law.cat === lawCat
    );

    return (
      <div className="space-y-4">
        <div className="rounded-xl p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#F4F5F6]">
              Rasio Kendali Proaktif ({quarter})
            </span>
            <div className="flex gap-1">
              {(["1Thn", "TW1", "TW2", "TW3"] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuarter(q)}
                  className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                    quarter === q ? "bg-[#E6E7E9] text-[#171A21]" : "bg-[#333943]/35 text-[#B9BEC6]"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2.5 flex justify-between font-mono text-[10px] font-semibold">
            <span className="text-[#E6E7E9]">{ratioMap.pro}% Proaktif</span>
            <span className="text-[#B9BEC6]">{ratioMap.react}% Reaktif</span>
          </div>
          <div className="mt-1.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#171A21]">
            <motion.div
              animate={{ width: `${ratioMap.pro}%` }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="h-full bg-gradient-to-r from-[#333943] via-[#454B55] to-[#A8ADB6]"
            />
          </div>
        </div>

        <div className="rounded-xl p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
            <span className="text-xs font-semibold text-[#F4F5F6]">Cuplikan 27 Regulasi RI</span>
            <div className="flex gap-1">
              {(["Semua", "UU", "PP", "Permenaker"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setLawCat(cat)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    lawCat === cat ? "bg-[#E6E7E9] text-[#171A21]" : "bg-[#333943]/35 text-[#B9BEC6]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredLaws.map((law) => (
              <div key={law.code} className="rounded-lg border border-[#A8ADB6]/16 bg-[#333943]/20 px-3 py-2">
                <div className="font-mono text-[10px] font-semibold text-[#E6E7E9]">{law.code}</div>
                <div className="mt-0.5 text-[11px] text-[#B9BEC6]">{law.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const hasMobileCapture =
    captureTheme === "dark" ? Boolean(active.imageMobileDark) : Boolean(active.imageMobile);
  const currentDesktopSrc =
    captureTheme === "dark" ? active.imageDesktopDark : active.imageDesktop;
  /* Stage & filmstrip memakai varian turunan yang jauh lebih ringan;
     berkas 4K asli hanya dimuat di lightbox. */
  const stageDesktopSrc = currentDesktopSrc.replace("-4k.webp", "-1600.webp");
  const thumbSrcOf = (p: string) => p.replace("-4k.webp", "-480.webp");
  const currentMobileSrc =
    captureTheme === "dark" ? active.imageMobileDark : active.imageMobile;

  return (
    <section
      id="tools-k3"
      aria-labelledby="tools-k3-heading"
      className="mt-14 scroll-mt-24 sm:mt-24"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#A8ADB6]/16 pb-6 lg:flex-row lg:items-end">
        <div>
          <h2
            id="tools-k3-heading"
            className="text-2xl font-normal leading-tight tracking-[-0.03em] text-[#C4C9D1] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                <strong className="font-semibold text-[#F4F5F6]">Tools K3</strong> — aplikasi K3 yang saya bangun dan jalankan sendiri
              </>
            ) : (
              <>
                <strong className="font-semibold text-[#F4F5F6]">Tools K3</strong> — the HSE app I built and run myself
              </>
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B9BEC6]">
            {lang === "id"
              ? "Banyak pelamar HSE membawa CV. Saya juga membawa alatnya: 18 modul live di k3tools.my.id untuk pekerjaan K3 harian — IBPR, temuan, APAR, izin kerja, patroli, statistik — dirancang dari kebutuhan lapangan dan regulasi, lalu dibangun sampai bisa dipakai. Proyek mandiri dengan data contoh; belum dipakai perusahaan."
              : "Many HSE applicants bring a CV. I also bring the tool: 18 live modules at k3tools.my.id for daily HSE work — IBPR, findings, extinguishers, work permits, patrols, statistics — designed from field needs and regulation, then built until usable. An independent project with sample data; not yet used by a company."}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#A8ADB6]/22 bg-[#0B0D11]/75 p-1" role="group" aria-label="View mode">
            {[
              { key: "real-4k" as const, icon: Sparkles, label: lang === "id" ? "Tangkapan Layar" : "Screenshots" },
              { key: "simulator" as const, icon: SlidersHorizontal, label: lang === "id" ? "Simulator" : "Simulator" },
            ].map((mode) => {
              const isAct = viewMode === mode.key;
              return (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => setViewMode(mode.key)}
                  aria-pressed={isAct}
                  className={`relative pressable inline-flex min-h-[36px] items-center gap-1.5 rounded-[12px] px-3.5 text-xs font-semibold transition-colors ${
                    isAct ? "text-[#171A21]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                  }`}
                >
                  {isAct && (
                    <motion.span
                      layoutId="toolsViewMode"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[#E6E7E9]"
                    />
                  )}
                  <mode.icon className="relative z-10 h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                  <span className="relative z-10 whitespace-nowrap">{mode.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-pressed={autoPlay}
            className="pressable glass-pill-dark inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] px-3.5 text-xs font-medium"
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5 text-[#A8ADB6]" /> : <Play className="h-3.5 w-3.5 text-[#A8ADB6]" />}
            <span className="whitespace-nowrap">
              {autoPlay ? (lang === "id" ? "Jeda" : "Pause") : (lang === "id" ? "Tur Otomatis" : "Auto Tour")}
            </span>
          </button>
        </div>
      </div>


      {/* Nilai guna: masalah lapangan -> fitur -> manfaat */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {(lang === "id"
          ? [
              { judul: "IBPR tanpa kerja ulang", isi: "Penilaian Fine-Kinney P×F×S dihitung otomatis dan diekspor ke Excel mengikuti format template IBPR — rekap konsisten dan mudah ditinjau auditor." },
              { judul: "Temuan tidak hilang", isi: "Setiap temuan punya penanggung jawab dan tenggat; yang lewat tenggat ditandai jelas, jadi tindak lanjut CAPA tidak tercecer di chat." },
              { judul: "APAR terpantau", isi: "Register APAR menampilkan yang kedaluwarsa dan yang jatuh tempo ≤30 hari, supaya isi ulang direncanakan sebelum terlambat." },
              { judul: "Patroli & izin terbukti", isi: "Patroli QR dan izin kerja PTW tercatat dengan waktu dan penanggung jawab — bukti kegiatan rapi saat diminta pengawas." },
            ]
          : [
              { judul: "IBPR without rework", isi: "Fine-Kinney P×F×S scoring is computed automatically and exported to Excel in the IBPR template format — consistent records, easy for auditors to review." },
              { judul: "Findings don't vanish", isi: "Every finding has an owner and a deadline; overdue items are flagged clearly, so CAPA follow-ups don't scatter across chats." },
              { judul: "Extinguishers tracked", isi: "The extinguisher register surfaces expired units and those due within 30 days, so refills are planned before they lapse." },
              { judul: "Patrols & permits proven", isi: "QR patrols and work permits are recorded with time and owner — clean evidence when supervisors ask." },
            ]
        ).map((b, i) => (
          <motion.article
            key={b.judul}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: reducedMotion ? 0 : i * 0.07, ease: EASE_OUT }}
            className="glass-inner rounded-[16px] p-4"
          >
            <p className="font-mono text-[11px] font-semibold text-[#A8ADB6]">0{i + 1}</p>
            <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[#F4F5F6]">{b.judul}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#B9BEC6]">{b.isi}</p>
          </motion.article>
        ))}
      </div>

      {/* Angka jujur + CTA demo */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <p className="text-sm text-[#B9BEC6]">
          <strong className="font-semibold text-[#F4F5F6]">18</strong> {lang === "id" ? "modul live" : "live modules"}
          <span aria-hidden className="mx-2 text-[#A8ADB6]/50">·</span>
          <strong className="font-semibold text-[#F4F5F6]">27</strong> {lang === "id" ? "regulasi terindeks" : "indexed regulations"}
          <span aria-hidden className="mx-2 text-[#A8ADB6]/50">·</span>
          <strong className="font-semibold text-[#F4F5F6]">6</strong> {lang === "id" ? "prototipe demo di bawah" : "demo prototypes below"}
        </p>
        <a
          href="https://k3tools.my.id"
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] bg-[#E6E7E9] px-4 text-sm font-semibold text-[#171A21] transition hover:bg-white"
        >
          {lang === "id" ? "Buka k3tools.my.id" : "Open k3tools.my.id"}
          <span aria-hidden>↗</span>
        </a>
      </div>

      {/* Horizontal Snap-Scroll Module Rail */}
      <div
        className="no-scrollbar mt-5 flex snap-x gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Tools K3 modules"
      >
        {TOOLS_K3_SPOTLIGHTS.map((item, idx) => {
          const Icon = TAB_ICONS[idx % TAB_ICONS.length];
          const isSelected = activeIdx === idx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveIdx(idx);
                setAutoPlay(false);
              }}
              className={`relative pressable inline-flex min-h-[40px] shrink-0 snap-start items-center gap-2 rounded-[12px] px-3.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-[#E6E7E9] text-[#171A21]"
                  : "glass-pill-dark"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span className="whitespace-nowrap">{item.tabLabel[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Stage */}
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="relative">
            {/* Dual-Theme + Desktop/Mobile + 4K Inspect Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="rounded-[12px] border border-[#A8ADB6]/25 bg-[#333943]/45 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#E6E7E9]">
                  {viewMode === "real-4k"
                    ? deviceView === "mobile" && hasMobileCapture
                      ? "1170×2532"
                      : "3840×2400 4K"
                    : "INTERACTIVE"}
                </span>

                {viewMode === "real-4k" && (
                  <div className="inline-flex rounded-full border border-[#A8ADB6]/22 bg-[#0B0D11]/75 p-0.5" role="group" aria-label="Screenshot theme">
                    <button
                      type="button"
                      onClick={() => setCaptureTheme("dark")}
                      className={`inline-flex items-center gap-1 rounded-[12px] px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                        captureTheme === "dark" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                      }`}
                    >
                      <Moon className="h-3 w-3" />
                      <span>Dark</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCaptureTheme("light")}
                      className={`inline-flex items-center gap-1 rounded-[12px] px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                        captureTheme === "light" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                      }`}
                    >
                      <Sun className="h-3 w-3" />
                      <span>Light</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {viewMode === "real-4k" && hasMobileCapture && (
                  <div className="inline-flex items-center rounded-full border border-[#A8ADB6]/22 bg-[#0B0D11]/75 p-0.5">
                    <button
                      type="button"
                      onClick={() => setDeviceView("desktop")}
                      aria-label="Desktop 4K preview"
                      className={`inline-flex items-center gap-1 rounded-[12px] px-2 py-1 text-[10px] font-semibold sm:px-2.5 ${
                        deviceView === "desktop" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6]"
                      }`}
                    >
                      <Monitor className="h-3 w-3" />
                      <span className="hidden sm:inline">Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeviceView("mobile")}
                      aria-label="Mobile HD preview"
                      className={`inline-flex items-center gap-1 rounded-[12px] px-2 py-1 text-[10px] font-semibold sm:px-2.5 ${
                        deviceView === "mobile" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6]"
                      }`}
                    >
                      <Smartphone className="h-3 w-3" />
                      <span className="hidden sm:inline">Mobile</span>
                    </button>
                  </div>
                )}

                {viewMode === "real-4k" && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="pressable btn-bordeaux-pearl inline-flex min-h-[34px] items-center gap-1.5 rounded-[12px] px-3 text-[11px] font-semibold"
                  >
                    <Maximize2 className="h-3 w-3" strokeWidth={2.1} />
                    <span>{lang === "id" ? "Perbesar 4K" : "Inspect 4K"}</span>
                  </button>
                )}
              </div>
            </div>

            {autoPlay && (
              <div className="mb-3 h-0.5 w-full overflow-hidden rounded-full bg-[#333943]/45">
                <motion.div
                  key={active.id}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6.5, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-[#454B55] to-[#E6E7E9]"
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {viewMode === "real-4k" ? (
                <motion.div
                  key={`real-${active.id}-${captureTheme}-${deviceView}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex justify-center"
                >
                  {deviceView === "mobile" && hasMobileCapture && currentMobileSrc ? (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={active.title[lang]}
className="w-[min(228px,68vw)] shrink-0 overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)] bg-[#0B0D11]"
                    >
                      <span className="block overflow-hidden rounded-[12px]">
                        <img
                          src={currentMobileSrc}
                          alt={active.title[lang]}
                          width={1170}
                          height={2532}
                          className="img-outline block h-auto w-full"
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    </button>
                  ) : finePointer ? (
                    <Lens zoomFactor={1.65} lensSize={170} ariaLabel={active.title[lang]}>
                      <div
                        onClick={() => setLightboxOpen(true)}
                        className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)] bg-[#0B0D11]"
                      >
                        <img
                          src={stageDesktopSrc}
                          alt={active.title[lang]}
                          width={3840}
                          height={2400}
                          className="img-outline h-full w-full object-cover object-top"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </Lens>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={active.title[lang]}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[rgba(230,231,233,0.10)] bg-[#0B0D11]"
                    >
                      <img
                        src={stageDesktopSrc}
                        alt={active.title[lang]}
                        width={3840}
                        height={2400}
                        className="img-outline h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={`sim-${active.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="border border-[rgba(230,231,233,0.10)] rounded-[12px] p-3.5 sm:p-5"
                >
                  {renderSimulatorStage()}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Real 4K Thumbnail Filmstrip (All 8 Modules) */}
            {viewMode === "real-4k" && (
              <div className="no-scrollbar mt-3.5 flex snap-x gap-2 overflow-x-auto pb-1">
                {TOOLS_K3_SPOTLIGHTS.map((item, idx) => {
                  const isSel = idx === activeIdx;
                  const thumbSrc = thumbSrcOf(
                    captureTheme === "dark" ? item.imageDesktopDark : item.imageDesktop
                  );
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setAutoPlay(false);
                      }}
                      className={`pressable relative aspect-[16/10] w-24 shrink-0 snap-start overflow-hidden rounded-[8px] border bg-[#0B0D11] transition-all sm:w-28 ${
                        isSel
                          ? "border-[#E6E7E9]"
                          : "border-[rgba(230,231,233,0.10)] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt={item.tabLabel[lang]}
                        width={3840}
                        height={2400}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute right-1 bottom-1 rounded bg-[#0B0D11]/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#E6E7E9]">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Details Column */}
        <div className="lg:col-span-4">
          <div className="border-t border-[rgba(230,231,233,0.10)] pt-5 lg:border-t-0 lg:pt-0">
            <div className="font-mono text-[11px] font-medium text-[#A8ADB6]">
              {active.modCode}
            </div>
            <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#F4F5F6] sm:text-xl">
              {active.title[lang]}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[#B9BEC6] sm:text-sm">
              {active.summary[lang]}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[rgba(230,231,233,0.10)] py-3">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-[10px] font-medium text-[#8E939C]">{m.label}</div>
                  <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#E6E7E9]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-[#A8ADB6]/16 pt-4">
              {active.bullets[lang].map((b) => (
                <div key={b} className="flex items-start gap-2 text-xs leading-relaxed text-[#D8DBDF]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A8ADB6]" strokeWidth={2} />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            {viewMode === "real-4k" ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="pressable btn-bordeaux-pearl mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] px-4 text-xs font-semibold"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{lang === "id" ? "Buka Resolusi 4K Penuh" : "Open Full 4K View"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setViewMode("real-4k")}
                className="pressable glass-pill-dark mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] px-4 text-xs font-semibold"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#A8ADB6]" />
                <span>{lang === "id" ? "Kembali ke Galeri 4K" : "View 4K Screens"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full 18-Module Directory Explorer — Divided List on Mobile (< sm), Grid on Tablet/Desktop */}
      <div className="mt-8 border-t border-[#A8ADB6]/16 pt-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-[#F4F5F6] sm:text-lg">
              {lang === "id"
                ? "Arsitektur Penuh 18 Modul Operasional Tools K3"
                : "Complete 18-Module Operational Architecture"}
            </h3>
            <p className="mt-0.5 text-xs text-[#B9BEC6]">
              {lang === "id"
                ? "Tersusun dalam 4 cluster dari inspeksi harian sampai pelaporan manajemen P2K3."
                : "Structured into 4 operational clusters from shift patrols to P2K3 statutory audits."}
            </p>
          </div>

          <div className="no-scrollbar flex snap-x gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="18 module groups">
            {TOOLS_K3_GROUPS.map((grp) => {
              const activeGrp = grp.id === activeGroup.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={activeGrp}
                  onClick={() => setActiveGroupId(grp.id)}
                  className={`relative pressable inline-flex min-h-[36px] shrink-0 snap-start items-center gap-1.5 rounded-[12px] px-3.5 text-xs font-semibold transition-colors ${
                    activeGrp ? "text-[#171A21]" : "glass-pill-dark"
                  }`}
                >
                  {activeGrp && (
                    <motion.span
                      layoutId="groupTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#E6E7E9]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{grp.label[lang]}</span>
                  <span
                    className={`relative z-10 rounded-[12px] px-1.5 font-mono text-[10px] ${
                      activeGrp ? "bg-[#171A21]/12 text-[#171A21]" : "bg-[#333943]/60 text-[#E6E7E9]"
                    }`}
                  >
                    {grp.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="mt-4 divide-y divide-[rgba(230,231,233,0.08)] sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0 lg:grid-cols-3"
          >
            {activeGroup.modules.map((mod) => (
              <div
                key={mod.code}
                className="flex items-start gap-3 border-t border-[rgba(230,231,233,0.08)] py-3.5 first:border-t-0 sm:first:border-t"
              >
                <span className="w-8 shrink-0 pt-0.5 font-mono text-xs font-semibold text-[#A8ADB6]">
                  {mod.code}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#F4F5F6]">{mod.name[lang]}</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#B9BEC6]">
                    {mod.note[lang]}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4K Fullscreen Inspection Lightbox Modal */}
      <ImageLightbox4KModal
        open={lightboxOpen}
        slides={lightboxSlides}
        activeIdx={activeIdx}
        onChangeIdx={setActiveIdx}
        onClose={() => setLightboxOpen(false)}
        lang={lang}
      />
    </section>
  );
}
