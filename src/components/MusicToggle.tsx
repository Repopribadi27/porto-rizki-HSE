import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/portfolioData";

/**
 * Musik latar porto — "bye (instrumental)" oleh Altare, diputar lewat
 * YouTube IFrame API tersembunyi (bukan unduhan audio; menghormati hak
 * cipta & ToS YouTube). Tidak pernah autoplay bersuara: hanya mulai
 * setelah klik pengguna. Preferensi on/off disimpan; bila kunjungan
 * sebelumnya "on", musik menunggu interaksi pertama lalu melanjutkan.
 */

const VIDEO_ID = "-EdPhiR7ddw";
const PREF_KEY = "porto-music";
const TARGET_VOLUME = 40;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (v: number) => void;
  getVolume: () => number;
  seekTo: (s: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: (e: { data: number }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number; PAUSED: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
      else reject(new Error("YT API kosong"));
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => reject(new Error("YT API gagal dimuat"));
    document.head.appendChild(script);
    window.setTimeout(() => {
      if (!window.YT?.Player) reject(new Error("YT API timeout"));
    }, 12000);
  });
  return apiPromise;
}

type Phase = "off" | "loading" | "on" | "pending" | "error";

export function MusicToggle({ lang }: { lang: Lang }) {
  const [phase, setPhase] = useState<Phase>(() => {
    try {
      return window.localStorage.getItem(PREF_KEY) === "on" ? "pending" : "off";
    } catch {
      return "off";
    }
  });
  const [playing, setPlaying] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const fadeRef = useRef<number | null>(null);
  const wantOnRef = useRef(phase === "pending");

  const fadeTo = useCallback((target: number, ms: number, done?: () => void) => {
    const player = playerRef.current;
    if (!player) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const from = player.getVolume();
    const steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    fadeRef.current = window.setInterval(() => {
      i += 1;
      const v = Math.round(from + ((target - from) * i) / steps);
      try {
        player.setVolume(v);
      } catch {
        /* player sudah hancur */
      }
      if (i >= steps) {
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        fadeRef.current = null;
        done?.();
      }
    }, 50);
  }, []);

  const start = useCallback(async () => {
    wantOnRef.current = true;
    try {
      window.localStorage.setItem(PREF_KEY, "on");
    } catch {
      /* abaikan */
    }
    if (playerRef.current) {
      setPhase("on");
      playerRef.current.setVolume(0);
      playerRef.current.playVideo();
      fadeTo(TARGET_VOLUME, 1200);
      return;
    }
    setPhase("loading");
    try {
      const YT = await loadYouTubeApi();
      if (!wantOnRef.current || !hostRef.current) return;
      const mount = document.createElement("div");
      hostRef.current.appendChild(mount);
      playerRef.current = new YT.Player(mount, {
        videoId: VIDEO_ID,
        width: "1",
        height: "1",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: VIDEO_ID,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            if (!wantOnRef.current) return;
            e.target.setVolume(0);
            e.target.playVideo();
            setPhase("on");
            fadeTo(TARGET_VOLUME, 1400);
          },
          onStateChange: (e) => {
            setPlaying(e.data === YT.PlayerState.PLAYING);
            if (e.data === YT.PlayerState.ENDED && wantOnRef.current) {
              e.target.seekTo(0, true);
              e.target.playVideo();
            }
          },
          onError: () => {
            setPhase("error");
            setPlaying(false);
          },
        },
      });
    } catch {
      setPhase("error");
      setPlaying(false);
    }
  }, [fadeTo]);

  const stop = useCallback(() => {
    wantOnRef.current = false;
    try {
      window.localStorage.setItem(PREF_KEY, "off");
    } catch {
      /* abaikan */
    }
    setPhase("off");
    fadeTo(0, 600, () => {
      try {
        playerRef.current?.pauseVideo();
      } catch {
        /* abaikan */
      }
      setPlaying(false);
    });
  }, [fadeTo]);

  // Preferensi "on" dari kunjungan lalu: lanjutkan setelah interaksi pertama
  // (browser melarang autoplay bersuara tanpa gestur pengguna).
  useEffect(() => {
    if (phase !== "pending") return;
    const resume = () => void start();
    window.addEventListener("pointerdown", resume, { once: true });
    window.addEventListener("keydown", resume, { once: true });
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, [phase, start]);

  // Jeda saat tab tersembunyi, lanjut saat kembali bila masih "on".
  useEffect(() => {
    const onVis = () => {
      const player = playerRef.current;
      if (!player) return;
      if (document.hidden) {
        try {
          player.pauseVideo();
        } catch {
          /* abaikan */
        }
      } else if (wantOnRef.current) {
        try {
          player.playVideo();
        } catch {
          /* abaikan */
        }
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(
    () => () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      try {
        playerRef.current?.destroy();
      } catch {
        /* abaikan */
      }
    },
    []
  );

  const isOn = phase === "on" || phase === "pending" || phase === "loading";
  const label =
    phase === "error"
      ? lang === "id"
        ? "Musik tidak tersedia"
        : "Music unavailable"
      : phase === "loading"
        ? lang === "id"
          ? "Memuat musik…"
          : "Loading music…"
        : phase === "pending"
          ? lang === "id"
            ? "Musik siap — klik untuk memutar bye (instrumental) — Altare"
            : "Music ready — click to play bye (instrumental) — Altare"
          : isOn
            ? lang === "id"
              ? "Matikan musik (bye — Altare)"
              : "Turn music off (bye — Altare)"
            : lang === "id"
              ? "Putar musik (bye (instrumental) — Altare)"
              : "Play music (bye (instrumental) — Altare)";

  return (
    <>
      <button
        type="button"
        onClick={() => (phase === "on" || phase === "loading" ? stop() : void start())}
        aria-pressed={isOn}
        aria-label={label}
        title={label}
        data-music-phase={phase}
        className={`pressable glass-pill-dark inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[20px] px-2.5 text-xs font-medium whitespace-nowrap transition-opacity sm:px-3 ${
          phase === "error" ? "cursor-not-allowed opacity-40" : ""
        } ${isOn ? "text-[#F4F5F6]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"}`}
      >
        <span
          aria-hidden="true"
          className={`music-eq ${playing && phase === "on" ? "music-eq--playing" : ""} ${
            phase === "loading" ? "music-eq--loading" : ""
          }`}
        >
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="hidden min-[1280px]:inline">
          {lang === "id" ? "Musik" : "Music"}
        </span>
        <span
          aria-hidden="true"
          className={`hidden font-mono text-[9px] font-semibold tracking-wider uppercase sm:inline ${
            isOn ? "text-[#E6E7E9]" : "text-[#858A92]"
          }`}
        >
          {isOn ? "On" : "Off"}
        </span>
      </button>
      <div
        ref={hostRef}
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-4 -left-4 h-px w-px overflow-hidden opacity-0"
      />
    </>
  );
}
