import { useEffect, useState } from "react";

export interface RailSection {
  id: string;
  label: string;
}

interface SectionRailProps {
  sections: RailSection[];
  /** Nama landmark navigasi untuk pembaca layar. */
  ariaLabel: string;
}

/**
 * Rel navigasi bagian di sisi kanan (hanya desktop lebar).
 *
 * Titik yang sedang aktif ditentukan lewat IntersectionObserver dengan pita
 * sempit di tengah viewport, sehingga satu bagian selalu terlihat aktif.
 * Setiap titik adalah tautan anchor asli, jadi tetap bisa dijangkau keyboard.
 */
export function SectionRail({ sections, ariaLabel }: SectionRailProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [retry, setRetry] = useState(0);

  // Bagian yang dimuat lewat lazy baru muncul setelah Suspense selesai,
  // jadi observer dipasang ulang satu kali setelah semuanya ter-render.
  useEffect(() => {
    const timer = setTimeout(() => setRetry((value) => value + 1), 1500);
    return () => clearTimeout(timer);
  }, []);

  const sectionKey = sections.map((section) => section.id).join("|");

  useEffect(() => {
    const nodes = sectionKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const first = visible[0];
        if (first) setActiveId(first.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6, 1] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionKey, retry]);

  return (
    <nav
      aria-label={ariaLabel}
      className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col items-center gap-1">
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group relative flex h-6 w-6 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2.5 w-2.5 bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.16)]"
                      : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/70"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="glass-pill-dark pointer-events-none absolute right-full mr-3 rounded-[20px] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {section.label}
                </span>
                <span className="sr-only">{section.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
