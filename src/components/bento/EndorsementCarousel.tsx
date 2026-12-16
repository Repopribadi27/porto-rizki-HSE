import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { VERIFICATION_HIGHLIGHTS, type Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  wibTime: string;
}

export function EndorsementCarousel({ lang, wibTime }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="profil"
      aria-labelledby="verification-heading"
      className="glass-obsidian bg-silk-sheen-panel relative mt-16 scroll-mt-24 overflow-hidden rounded-[20px] py-12 sm:py-16 md:mt-24"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Portrait Stage (Photo 2 Smooth Garnet Studio) */}
          <div className="lg:col-span-4">
            <div className="glass-inner relative mx-auto flex h-[310px] max-w-[300px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#12151C] sm:h-[330px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 78% 70% at 50% 40%, rgba(69, 75, 85, 0.24) 0%, rgba(23, 26, 33, 0.72) 64%, #0B0D11 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 88% 86% at 50% 42%, #000 50%, rgba(0, 0, 0, 0.5) 78%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse 88% 86% at 50% 42%, #000 50%, rgba(0, 0, 0, 0.5) 78%, transparent 100%)",
                }}
              >
                <img
                  src="/images/ahmad-hse-side.webp?v=studio3"
                  alt="Ahmad Rizki Syah Putra, S.T. — Wearpack HSE"
                  className="h-full w-full object-cover object-[50%_12%]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15"
                style={{
                  background:
                    "radial-gradient(ellipse 76% 74% at 50% 42%, transparent 48%, rgba(23, 26, 33, 0.52) 82%, rgba(11, 13, 17, 0.92) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/75 to-transparent"
              />
              <div className="relative z-30 m-2.5 mt-auto flex items-center justify-between rounded-xl border border-[#A8ADB6]/25 bg-[#10131A]/85 px-3 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[10px] font-medium text-[#E6E7E9]">
                  Tuban &amp; Surabaya
                </span>
                <span className="font-mono text-[10px] font-semibold tabular-nums text-[#A8ADB6]">
                  {wibTime || "08:00"} WIB
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Verification Intro */}
          <div className="text-center lg:col-span-8 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-[20px] border border-[#A8ADB6]/25 bg-[#0B0D11]/75 px-3.5 py-1.5 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={2} />
              <span className="text-xs font-semibold text-[#F4F5F6]">
                Ahmad Rizki Syah Putra, S.T. · Ahli K3 Umum
              </span>
            </div>

            <h2
              id="verification-heading"
              className="mt-4 text-2xl font-normal tracking-[-0.03em] text-[#C4C9D1] sm:text-3xl lg:text-4xl"
            >
              {lang === "id" ? (
                <>
                  Profil <strong className="font-semibold text-[#F4F5F6]">Singkat</strong>
                </>
              ) : (
                <>
                  Profile <strong className="font-semibold text-[#F4F5F6]">Summary</strong>
                </>
              )}
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#B9BEC6] lg:mx-0 sm:text-base">
              {lang === "id"
                ? "Sertifikasi AK3U Kemenaker RI, pengalaman pengawasan K3, pengembangan Tools K3 (18 modul), dan otomasi Python/AI."
                : "AK3U Kemenaker RI certification, field safety supervision experience, Tools K3 development (18 modules), and Python/AI automation."}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:max-w-md lg:max-w-lg">
              {[
                { val: "AK3U", lbl: lang === "id" ? "Sertifikasi Kemenaker RI" : "Kemenaker RI Certification" },
                { val: "18 Modul", lbl: "Tools K3" },
                { val: "27 Regulasi", lbl: lang === "id" ? "Referensi JDIH" : "JDIH References" },
              ].map((stat) => (
                <div
                  key={stat.val}
                  className="glass-inner rounded-[8px] px-3 py-2.5 text-center lg:text-left"
                >
                  <div className="font-mono text-sm font-bold text-[#E6E7E9] sm:text-base">
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-[10px] text-[#B9BEC6] sm:text-[11px]">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-10">
          <div ref={emblaRef} className="overflow-hidden px-1 py-2">
            <div className="-ml-4 flex">
              {VERIFICATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 flex-[0_0_90%] pl-4 sm:flex-[0_0_52%] lg:flex-[0_0_38%]"
                >
                  <article className="glass-inner relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-6">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-4 select-none font-sans text-8xl font-extrabold leading-none text-[#A8ADB6]/[0.07]"
                    >
                      ”
                    </span>

                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-1.5 rounded-[20px] border border-[#A8ADB6]/25 bg-[#333943]/40 px-3 py-1 font-mono text-[10px] font-medium text-[#E6E7E9]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.8} />
                        <span>{item.scope[lang]}</span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#D8DBDF]">
                        “{item.statement[lang]}”
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 border-t border-[#A8ADB6]/16 pt-3.5">
                      <div className="text-xs font-semibold text-[#F4F5F6]">{item.source}</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#A8ADB6]">
                        {item.role[lang]}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={lang === "id" ? "Kartu sebelumnya" : "Previous card"}
              className="pressable btn-bordeaux-pearl flex h-11 w-11 items-center justify-center rounded-full"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {VERIFICATION_HIGHLIGHTS.map((item, idx) => (
                <span
                  key={item.id}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    selectedIndex === idx ? "w-6 bg-[#A8ADB6]" : "w-1.5 bg-[#A8ADB6]/30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={lang === "id" ? "Kartu berikutnya" : "Next card"}
              className="pressable btn-bordeaux-pearl flex h-11 w-11 items-center justify-center rounded-full"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
