"use client";
import { AnimatePresence, motion } from "motion/react";
import { SCENES } from "@/content/deck";
import { Notes } from "./Notes";

/** In-window notes (N). For the live pitch, use the presenter window (P) so notes never reach the projector. */
export function NotesPanel({ open, index, onClose }: { open: boolean; index: number; onClose: () => void }) {
  const s = SCENES[index];
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          className="absolute right-0 top-0 z-50 flex h-full w-[640px] flex-col border-l border-white/10 bg-night/95 p-12 backdrop-blur-xl"
          initial={{ x: 660 }}
          animate={{ x: 0 }}
          exit={{ x: 660 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Presenter notes"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="kicker text-cyan">
              {s.num} · Notes {s.range ? `· ${s.range}` : ""}
            </span>
            <button onClick={onClose} className="text-white/50 hover:text-white">
              Close ✕
            </button>
          </div>
          <p className="mb-6 rounded-lg bg-coral/10 px-4 py-2 text-[13px] text-coral">Private. When projecting, use the presenter window (P) instead.</p>
          <div className="no-scrollbar flex-1 overflow-y-auto">
            <Notes scene={s} size={20} />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
