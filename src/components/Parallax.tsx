import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Parallax scrolling halus (rancangan DeepSeek V4.1 Flash + skill better-motion):
 * - Satu listener scroll passive + satu rAF bersama untuk semua elemen terdaftar.
 * - Hanya transform: translate3d; tanpa setState per frame.
 * - IntersectionObserver: elemen di luar layar tidak dihitung.
 * - prefers-reduced-motion: mati total. Pointer kasar (HP): gerak dibatasi mobileMax.
 * - Wrapper terpisah agar tidak bentrok dengan scroll-reveal/sticky.
 */

interface Entry {
  el: HTMLElement;
  speed: number;
  max: number;
  mobileMax: number;
  visible: boolean;
}

const entries = new Set<Entry>();
let rafId = 0;
let listening = false;
let reducedMotion = false;
let coarsePointer = false;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function tick() {
  rafId = 0;
  if (reducedMotion) return;
  const vh = window.innerHeight;
  entries.forEach((entry) => {
    if (!entry.visible) return;
    const rect = entry.el.getBoundingClientRect();
    const cap = coarsePointer ? entry.mobileMax : entry.max;
    if (cap <= 0) {
      entry.el.style.transform = "";
      return;
    }
    const centerDelta = vh / 2 - (rect.top + rect.height / 2);
    const y = clamp(centerDelta * entry.speed, -cap, cap);
    entry.el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
  });
}

function schedule() {
  if (!rafId) rafId = window.requestAnimationFrame(tick);
}

function ensureListeners() {
  if (listening) return;
  listening = true;
  reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

interface ParallaxProps {
  children: ReactNode;
  /** Faktor gerak terhadap jarak ke tengah layar (0.02–0.1). */
  speed?: number;
  /** Batas gerak maksimum desktop (px). */
  max?: number;
  /** Batas gerak maksimum HP/pointer kasar (px); 0 = mati di HP. */
  mobileMax?: number;
  className?: string;
  style?: CSSProperties;
}

export function Parallax({
  children,
  speed = 0.05,
  max = 14,
  mobileMax = 6,
  className,
  style,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureListeners();
    if (reducedMotion) return;

    const entry: Entry = { el, speed, max, mobileMax, visible: false };
    entries.add(entry);
    el.style.willChange = "transform";

    const io = new IntersectionObserver(
      (records) => {
        records.forEach((r) => {
          entry.visible = r.isIntersecting;
        });
        schedule();
      },
      { rootMargin: "12% 0px" },
    );
    io.observe(el);
    schedule();

    return () => {
      io.disconnect();
      entries.delete(entry);
      el.style.transform = "";
      el.style.willChange = "";
    };
  }, [speed, max, mobileMax]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
