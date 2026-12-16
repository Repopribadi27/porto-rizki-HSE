import { useState } from "react";
import { motion } from "motion/react";
import { Camera, Maximize2 } from "lucide-react";

import { ImageLightbox4KModal, type LightboxSlide } from "@/components/Modals";
import { FIELD_GALLERY, type Lang } from "@/data/portfolioData";
import { Parallax } from "@/components/Parallax";

interface FieldGalleryProps {
  lang: Lang;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Section 4 — Dokumentasi lapangan asli.
 *
 * Tiga tangkapan area kerja nyata ditata sebagai bento bertingkat: kartu
 * bergeser naik-turun mengikuti irama grid, gambar tampil sedikit desaturasi
 * lalu kembali berwarna saat disorot, dan setiap kartu membuka pemirsa layar
 * penuh yang sama dengan galeri Tools K3 agar pengalaman terasa menyatu.
 */
export function FieldGallery({ lang }: FieldGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides: LightboxSlide[] = FIELD_GALLERY.map((photo) => ({
    id: photo.id,
    badge: lang === "id" ? "FOTO ASLI" : "REAL PHOTO",
    title: photo.title[lang],
    subtitle: photo.caption[lang],
    imageDesktop: photo.image,
  }));

  const openAt = (idx: number) => {
    setActiveIdx(idx);
    setLightboxOpen(true);
  };

  return (
    <section
      id="lapangan"
      aria-labelledby="lapangan-heading"
      className="glass-obsidian bg-silk-sheen-panel mt-14 scroll-mt-24 overflow-hidden rounded-[20px] p-4 sm:mt-24 sm:rounded-[20px] sm:p-8 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <Camera className="h-3 w-3" strokeWidth={2} />
            {lang === "id" ? "Dokumentasi Lapangan" : "Field Documentation"}
          </span>
          <h2
            id="lapangan-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Bukti <strong className="font-semibold text-white">Praktik HSE</strong> di Area Kerja
              </>
            ) : (
              <>
                Real <strong className="font-semibold text-white">HSE Practice</strong> on Site
              </>
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] [text-wrap:pretty]">
            {lang === "id"
              ? "Dokumentasi inspeksi checklist, patroli area plant, dan identifikasi bahaya di lapangan. Klik foto untuk melihat detailnya."
              : "Documentation of checklist inspections, plant-area patrols, and hazard identification in the field. Click a photo for details."}
          </p>
        </div>

        <div className="shrink-0 font-mono text-[11px] tracking-wide text-[#71717A] uppercase">
          {lang === "id"
            ? `${FIELD_GALLERY.length} Tangkapan Asli`
            : `${FIELD_GALLERY.length} Real Captures`}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 items-start gap-3 sm:gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-5">
        {FIELD_GALLERY.map((photo, idx) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => openAt(idx)}
            aria-label={`${photo.title[lang]} — ${lang === "id" ? "buka pratinjau" : "open preview"}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: idx * 0.09 }}
            className={`group relative block overflow-hidden rounded-[20px] border border-white/12 bg-[#0B0B0E] text-left shadow-beautiful-md transition-colors duration-300 hover:border-white/25 ${
              idx === 1 ? "lg:mt-8" : idx === 2 ? "col-span-2 sm:col-span-1 lg:mt-16" : ""
            }`}
          >
            <div className={`relative w-full overflow-hidden ${idx === 2 ? "aspect-[16/11] sm:aspect-[3/4]" : "aspect-[3/4]"}`}>
              <Parallax
                speed={0.04 + idx * 0.012}
                max={14}
                mobileMax={7}
                className="absolute inset-x-0 -top-4 -bottom-4"
              >
              <motion.img
                src={photo.image}
                srcSet={`${photo.imageSmall} 540w, ${photo.image} 1080w`}
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
                alt={photo.alt[lang]}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                initial={{ filter: "grayscale(45%) brightness(0.92)" }}
                whileInView={{ filter: "grayscale(0%) brightness(1)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.05]"
              />
              </Parallax>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/30 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-white/10 ring-inset"
              />
            </div>

            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-[20px] border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              {photo.chip[lang]}
            </span>

            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-sm leading-snug font-semibold text-white">
                  {photo.title[lang]}
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#A1A1AA]">
                  {photo.caption[lang]}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#09090B] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={2.1} />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <ImageLightbox4KModal
        open={lightboxOpen}
        slides={slides}
        activeIdx={activeIdx}
        onChangeIdx={setActiveIdx}
        onClose={() => setLightboxOpen(false)}
        lang={lang}
      />
    </section>
  );
}
