"use client";
import { AnimatePresence, motion } from "motion/react";
import { SCENES, MAIN_SECONDS, type SceneGroup } from "@/content/deck";

const GROUPS: { group: SceneGroup; title: string; note: string }[] = [
  { group: "main", title: "Follow-up · outdoor samples", note: `≈ ${Math.round(MAIN_SECONDS / 60)} minutes` },
  { group: "supporting", title: "First pitch · Q&A", note: "B1–B16" },
  { group: "appendix", title: "Appendix", note: "Reference pages" },
];

export function SceneMenu({
  open,
  index,
  onClose,
  onGo,
  onReset,
}: {
  open: boolean;
  index: number;
  onClose: () => void;
  onGo: (i: number) => void;
  onReset: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50 flex bg-ink/80 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-label="Scene navigation"
        >
          <motion.div
            className="m-12 flex flex-1 gap-14 overflow-hidden rounded-[28px] border border-white/10 bg-night/90 p-14"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {GROUPS.filter(({ group }) => SCENES.some((x) => x.group === group)).map(({ group, title, note }) => (
              <div key={group} className="flex min-w-0 flex-1 flex-col">
                <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
                  <h2 className="kicker text-cyan">{title}</h2>
                  <span className="text-[14px] text-white/40">{note}</span>
                </div>
                <ol className="no-scrollbar -mx-3 flex flex-col overflow-y-auto px-[2px] py-[2px]">
                  {SCENES.map((s, i) =>
                    s.group !== group ? null : (
                      <li key={s.id} ref={i === index ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}>
                        <button
                          onClick={() => onGo(i)}
                          className={`group flex w-full items-baseline gap-5 rounded-xl px-3 py-[8px] text-left transition-colors ${
                            i === index ? "bg-white/10 ring-1 ring-cyan/40" : "hover:bg-white/5"
                          }`}
                        >
                          <span className={`w-10 shrink-0 font-semibold tabular-nums ${i === index ? "text-cyan" : "text-white/35"}`}>{s.num}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[18px] font-medium text-white">{s.headline}</span>
                            <span className="block truncate text-[14px] text-white/45">{s.kicker}</span>
                          </span>
                          {s.range && <span className="shrink-0 text-[13px] tabular-nums text-white/35">{s.range}</span>}
                        </button>
                      </li>
                    ),
                  )}
                </ol>
              </div>
            ))}
          </motion.div>
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3 text-[14px] text-white/50" onClick={(e) => e.stopPropagation()}>
            <span>← → / Space to move · type a number + Enter to jump · N notes · P presenter view · F fullscreen · ? help</span>
            <button onClick={() => window.confirm("Reset to the opening scene and restart the timer?") && onReset()} className="ml-4 text-coral underline-offset-4 hover:underline">
              Reset presentation
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
