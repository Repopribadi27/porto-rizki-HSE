import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowUpRight,
  Award,
  FileText,
  Menu,
  Search,
  X,
} from "lucide-react";
import type { Lang } from "@/data/portfolioData";
import { MusicToggle } from "@/components/MusicToggle";

export interface NavItem {
  id: string;
  label: Record<Lang, string>;
}

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  navLinks: NavItem[];
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function Navbar({
  lang,
  onChangeLang,
  navLinks,
  onNavigate,
  onOpenContact,
  onOpenResume,
  onOpenCommand,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(navLinks[0]?.id ?? "kredensial");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const ids = navLinks.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -56% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navLinks]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-[max(0.65rem,env(safe-area-inset-top))] sm:px-6 sm:pt-3.5">
      <div
        className={`relative mx-auto overflow-hidden rounded-[12px] border transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] backdrop-blur-xl ${
          scrolled
            ? "max-w-[1220px] border-[#A8ADB6]/25 bg-[#10131A]/82 px-3 py-1.5 shadow-beautiful-lg sm:px-5"
            : "max-w-[1280px] border-[#A8ADB6]/18 bg-[#171A21]/68 px-3 py-1.5 shadow-beautiful-md sm:px-5"
        }`}
      >
        <div className="flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("top");
            }}
            aria-label={lang === "id" ? "Ke atas halaman" : "Back to top"}
            className="pressable flex min-h-[40px] shrink-0 items-center gap-2.5 rounded-full pr-1.5 text-left whitespace-nowrap"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] font-mono text-xs font-bold text-[#171A21] shadow-xs">
              AR
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-[#F4F5F6] min-[1150px]:inline">
              ahmad<span className="font-normal text-[#A8ADB6]">.hse</span>
            </span>
            <span
              aria-hidden="true"
              className="relative ml-0.5 hidden h-2 w-2 sm:inline-flex"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A8ADB6] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E6E7E9]" />
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 px-1 lg:flex">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative inline-flex h-9 items-center justify-center rounded-[20px] px-[clamp(4px,0.6vw,8px)] text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-[#F4F5F6]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#A8ADB6]/35 bg-gradient-to-b from-[#454B55]/50 to-[#333943]/55 shadow-inner"
                    />
                  )}
                  <span className="relative z-10 leading-none">{item.label[lang]}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <MusicToggle lang={lang} />

            <button
              type="button"
              onClick={onOpenCommand}
              title={lang === "id" ? "Cari Cepat (Ctrl+K)" : "Quick Search (Ctrl+K)"}
              aria-label={lang === "id" ? "Cari Cepat" : "Quick Search"}
              className={`pressable glass-pill-dark h-9 w-9 items-center justify-center rounded-full ${scrolled ? "hidden" : "hidden xl:inline-flex"}`}
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="pressable glass-pill-dark inline-flex h-9 items-center gap-1.5 rounded-[20px] px-3 text-xs font-medium whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#A8ADB6]" strokeWidth={1.85} />
              <span className="hidden min-[1536px]:inline">{lang === "id" ? "Ringkas CV" : "CV Summary"}</span>
              <span className="min-[1536px]:hidden">CV</span>
            </button>

            <div
              className="flex shrink-0 items-center rounded-full border border-[#A8ADB6]/20 bg-[#0B0D11]/70 p-0.5"
              role="group"
              aria-label="Language switch"
            >
              {(["id", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={lang === code}
                  className={`pressable min-h-[28px] min-w-[28px] rounded-[20px] px-2 font-mono text-[10px] font-semibold uppercase transition-colors ${
                    lang === code
                      ? "bg-[#E6E7E9] text-[#171A21]"
                      : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="pressable btn-bordeaux-pearl hidden min-h-[38px] items-center gap-1 rounded-[20px] px-3.5 text-xs font-semibold whitespace-nowrap sm:inline-flex"
            >
              <span>{lang === "id" ? "Hubungi HSE" : "Contact"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.1} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="pressable glass-pill-dark flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.85} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.85} />
              )}
            </button>
          </div>
        </div>

        {/* Continuous Garnet Silk Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute right-5 bottom-0 left-5 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-[#333943] via-[#454B55] to-[#E6E7E9]"
        />
      </div>

      {/* Responsive Garnet Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_DRAWER }}
            id="mobile-nav"
            className={`glass-obsidian mx-auto mt-2.5 overflow-hidden rounded-[20px] p-3.5 transition-all duration-300 lg:hidden ${scrolled ? "max-w-[1220px]" : "max-w-[1280px]"}`}
          >
            <div className="mb-2.5 flex items-center justify-between rounded-[8px] border border-[#A8ADB6]/20 bg-[#0B0D11]/75 px-3.5 py-2.5 text-xs text-[#E6E7E9]">
              <span className="flex items-center gap-1.5 font-medium">
                <Award className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.9} />
                AK3U Kemenaker RI · Mutiara Mutu
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="btn-bordeaux-pearl flex h-7 items-center gap-1 rounded-[20px] px-2.5 font-mono text-[10px] font-semibold"
              >
                <Search className="h-3 w-3" />
                <span>Cari</span>
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={activeId === item.id ? "true" : undefined}
                  className={`pressable flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-left text-sm font-medium ${
                    activeId === item.id
                      ? "border border-[#A8ADB6]/35 bg-gradient-to-r from-[#454B55]/45 to-[#333943]/45 text-[#F4F5F6]"
                      : "text-[#D8DBDF] active:bg-[#333943]/35"
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A8ADB6]" strokeWidth={1.75} />
                </a>
              ))}

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#A8ADB6]/15 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="pressable glass-pill-dark flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium"
                >
                  <FileText className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.85} />
                  <span>{lang === "id" ? "Ringkas CV" : "CV Summary"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="pressable btn-bordeaux-pearl flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                >
                  <span>{lang === "id" ? "Hubungi HSE" : "Contact HSE"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
