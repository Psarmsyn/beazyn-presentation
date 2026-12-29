"use client";
import { AnimatePresence, motion } from "motion/react";

/** Desktop hint (inside the stage) until the viewer first moves: scroll, or press →. Hidden on touch screens. */
export function ScrollHint({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none absolute bottom-[104px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/15 bg-ink/70 py-3 pl-4 pr-6 text-[18px] text-white/85 backdrop-blur pointer-coarse:hidden"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          role="note"
        >
          <span className="relative block h-[34px] w-[22px] rounded-full border-2 border-white/70" aria-hidden>
            <motion.span
              className="absolute left-1/2 top-[6px] block h-[7px] w-[3px] -translate-x-1/2 rounded-full bg-cyan"
              animate={{ y: [0, 9, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll or press <kbd className="rounded-md border border-white/25 px-2 py-[1px] font-sans text-[16px]">→</kbd> for the next slide
        </motion.div>
      )}
    </AnimatePresence>
  );
}
