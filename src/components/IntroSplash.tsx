import { motion } from "motion/react";

const EASE_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function IntroSplash() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.65, ease: EASE_EXPO }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0D]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_EXPO }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-white font-mono text-lg font-bold text-[#09090B] shadow-beautiful-lg"
      >
        AR
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14, duration: 0.4, ease: EASE_EXPO }}
        className="mt-5 text-center"
      >
        <div className="text-base font-semibold tracking-[0.22em] text-white uppercase">
          Ahmad Rizki Syah Putra
        </div>
        <div className="mt-1.5 font-mono text-[11px] tracking-[0.3em] text-[#A1A1AA] uppercase">
          Ahli K3 Umum · Fullstack Developer
        </div>
      </motion.div>
      <div className="mt-7 h-px w-44 overflow-hidden rounded-full bg-white/12">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.95, ease: "easeInOut" }}
          className="h-full w-full origin-left bg-white"
        />
      </div>
    </motion.div>
  );
}
