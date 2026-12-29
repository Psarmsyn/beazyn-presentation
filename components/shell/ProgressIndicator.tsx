"use client";
import { motion } from "motion/react";
import { SCENES, MAIN } from "@/content/deck";

/** Bottom chrome: progress through the main pitch, scene counter and quick controls. */
export function ProgressIndicator({
  index,
  visible,
  onMenu,
  onPrev,
  onNext,
}: {
  index: number;
  visible: boolean;
  onMenu: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const scene = SCENES[index];
  const mainPos = MAIN.findIndex((s) => s.id === scene.id);
  const label =
    scene.group === "main"
      ? `${String(mainPos + 1).padStart(2, "0")} / ${MAIN.length}`
      : scene.group === "supporting"
        ? `Supporting · ${scene.num}`
        : `Appendix · ${scene.num}`;

  return (
    <>
      {/* Always-on hairline progress (very subtle) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[3px] bg-white/5">
        <motion.div
          className="h-full bg-cyan"
          animate={{ width: `${mainPos >= 0 ? ((mainPos + 1) / MAIN.length) * 100 : 100}%`, opacity: mainPos >= 0 ? 0.8 : 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <motion.nav
        aria-label="Presentation controls"
        className="absolute inset-x-0 bottom-0 z-40 flex h-[72px] pointer-coarse:hidden items-center gap-6 px-12 text-[15px] text-white/70"
        style={{ background: "linear-gradient(to top, rgb(5 10 28 / .85), transparent)" }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
        transition={{ duration: 0.4 }}
      >
        <button onClick={onMenu} className="flex items-center gap-3 rounded-full border border-white/15 px-4 py-2 font-medium text-white hover:bg-white/10">
          <span className="grid gap-[3px]">
            <span className="block h-[2px] w-4 bg-white" />
            <span className="block h-[2px] w-4 bg-white" />
            <span className="block h-[2px] w-3 bg-white" />
          </span>
          Scenes
        </button>
        <div className="flex flex-1 items-center gap-[6px]">
          {MAIN.map((s, i) => (
            <div
              key={s.id}
              title={`${s.num} · ${s.headline}`}
              className="h-[3px] flex-1 rounded-full transition-colors duration-500"
              style={{ background: i <= mainPos ? "var(--color-cyan)" : "rgb(255 255 255 / .16)" }}
            />
          ))}
        </div>
        <span className="min-w-[150px] text-right font-medium tabular-nums text-white">{label}</span>
        <div className="flex gap-2">
          <button aria-label="Previous scene" onClick={onPrev} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            ←
          </button>
          <button aria-label="Next scene" onClick={onNext} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            →
          </button>
        </div>
      </motion.nav>
    </>
  );
}
