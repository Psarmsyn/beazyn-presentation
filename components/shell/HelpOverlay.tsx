"use client";
import { AnimatePresence, motion } from "motion/react";

const KEYS: [string, string][] = [
  ["→  Space  PageDown", "Next scene"],
  ["←  PageUp", "Previous scene"],
  ["Scroll / swipe", "Next or previous scene"],
  ["Home / End", "Opening / Closing"],
  ["0–9 then Enter", "Jump to scene number (e.g. 1 2 Enter)"],
  ["M", "Scene menu"],
  ["N", "Notes panel (this window)"],
  ["P", "Open presenter view in a new window"],
  ["F", "Fullscreen on / off (Esc exits)"],
  ["R", "Reset presentation and timer"],
  ["?", "This help"],
];

export function HelpOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50 grid place-items-center bg-ink/80 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="w-[860px] rounded-[28px] border border-white/10 bg-night p-14">
            <h2 className="kicker mb-8 text-cyan">Keyboard</h2>
            <dl className="grid grid-cols-[300px_1fr] gap-x-8 gap-y-4 text-[20px]">
              {KEYS.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-semibold tabular-nums text-white">{k}</dt>
                  <dd className="text-white/70">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-[16px] text-white/50">
              Live pitch tip: put this window on the projector (F for fullscreen) and press P to open presenter view on the laptop screen. Both stay in sync.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
