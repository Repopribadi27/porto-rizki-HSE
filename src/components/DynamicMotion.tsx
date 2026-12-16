import { useLayoutEffect } from "react";

/**
 * Mesin gerak global porto (pass dinamis 14 Des 2026):
 * - Scroll-reveal berlapis untuk judul seksi, artikel, figure, dan kartu
 *   kaca di dalam seksi — fade + rise + blur halus, stagger antar saudara.
 * - Hairline atas seksi menggambar saat seksi masuk layar (kelas pada
 *   seksi saja, TANPA transform agar sticky-stack Lapis Kendali aman).
 * - Sheen kaca mengikuti pointer pada kartu (pointer halus saja).
 * - prefers-reduced-motion: mati total, konten langsung terlihat.
 * - Elemen lazy (Suspense) ditangkap MutationObserver.
 */

const TARGET_SELECTOR =
  "main section[id] h2, main section[id] article, main section[id] figure, main section[id] .glass-inner, footer h2";

export function DynamicMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const pending = new Set<HTMLElement>();
    const reveal = (el: HTMLElement) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      revealObserver.unobserve(el);
      el.classList.add("dyn-in");
      const delay = Number(el.dataset.dynDelay ?? 0);
      window.setTimeout(
        () => {
          el.removeAttribute("data-dyn");
          el.classList.remove("dyn-in");
          el.style.removeProperty("--dyn-delay");
        },
        820 + delay,
      );
    };
    const revealObserver = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (record.isIntersecting) reveal(record.target as HTMLElement);
        }
      },
      // threshold 0: panel sangat tinggi tetap terpicu saat tepinya masuk.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    // Lompatan scroll cepat/anchor: elemen yang sudah terlewati tetap tampil.
    let checkRaf = 0;
    const checkPassed = () => {
      if (checkRaf) return;
      checkRaf = window.requestAnimationFrame(() => {
        checkRaf = 0;
        const limit = window.innerHeight * 0.94;
        pending.forEach((el) => {
          if (el.getBoundingClientRect().top < limit) reveal(el);
        });
      });
    };
    window.addEventListener("scroll", checkPassed, { passive: true });
    window.addEventListener("resize", checkPassed, { passive: true });

    const sectionObserver = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (!record.isIntersecting) continue;
          record.target.classList.add("dyn-section-in");
          sectionObserver.unobserve(record.target);
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -12% 0px" },
    );

    const scan = () => {
      document
        .querySelectorAll<HTMLElement>("main section[id]")
        .forEach((section) => {
          if (!section.dataset.dynSection) {
            section.dataset.dynSection = "1";
            sectionObserver.observe(section);
          }
        });

      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(TARGET_SELECTOR),
      ).filter((el) => {
        if (el.dataset.dyn) return false;
        // Sticky-stack: transform pada kartu/leluhurnya merusak sticky.
        if (el.closest("#lapis") && el.tagName !== "H2") return false;
        if (el.closest("[data-no-dyn]")) return false;
        // Carousel/marquee: geraknya diatur komponennya sendiri.
        if (el.closest(".embla, [class*='marquee']")) return false;
        // Sudah dianimasikan motion (inline transform/opacity).
        if (el.style.transform || el.style.opacity) return false;
        return true;
      });

      // Hanya lapisan terluar: anak di dalam target lain ikut induknya.
      const outermost = candidates.filter(
        (el) =>
          !candidates.some(
            (other) => other !== el && other.contains(el),
          ) &&
          !el.parentElement?.closest("[data-dyn]"),
      );

      const siblingCount = new Map<Element, number>();
      for (const el of outermost) {
        const parent = el.parentElement;
        const index = parent ? (siblingCount.get(parent) ?? 0) : 0;
        if (parent) siblingCount.set(parent, index + 1);
        const delay =
          el.tagName === "H2" ? 0 : Math.min(index, 5) * 60;
        el.dataset.dyn = el.tagName.toLowerCase();
        el.dataset.dynDelay = String(delay);
        el.style.setProperty("--dyn-delay", `${delay}ms`);
        pending.add(el);
        revealObserver.observe(el);
      }
    };

    scan();
    checkPassed();

    const mutation = new MutationObserver(() => {
      scan();
      checkPassed();
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    // Sheen kaca mengikuti pointer (satu listener, rAF-throttled).
    let rafId = 0;
    let lastEvent: PointerEvent | null = null;
    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!lastEvent) return;
        const el = (lastEvent.target as HTMLElement | null)?.closest?.(
          ".glass-inner, .dyn-sheen",
        ) as HTMLElement | null;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
        el.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
      });
    };
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, {
        passive: true,
      });
    }

    return () => {
      mutation.disconnect();
      revealObserver.disconnect();
      sectionObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", checkPassed);
      window.removeEventListener("resize", checkPassed);
      if (checkRaf) window.cancelAnimationFrame(checkRaf);
    };
  }, []);

  return null;
}
