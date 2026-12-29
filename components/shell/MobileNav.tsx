"use client";
import { useEffect, useState } from "react";
import { SCENES } from "@/content/deck";
import { STAGE_H, STAGE_W } from "./Stage";

/** Must match the copyright strip height in Stage.tsx. */
const footerH = (w: number) => (w < 640 ? 44 : 22);

type Layout = { mode: "bottom" | "sides" | "overlay"; side: number; bottom: number };

/** Where the controls fit without covering the slide: under it, beside it, or (last resort) over it. */
function useLayout(): Layout {
  const [l, setL] = useState<Layout>({ mode: "bottom", side: 0, bottom: 0 });
  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight, fh = footerH(w);
      const s = Math.min(w / STAGE_W, (h - fh) / STAGE_H);
      const side = (w - STAGE_W * s) / 2;
      const bottom = (h - STAGE_H * s - fh) / 2;
      setL({ side, bottom, mode: bottom >= 84 ? "bottom" : side >= 56 ? "sides" : "overlay" });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return l;
}

/**
 * Touch-screen controls, drawn at phone size outside the scaled 1920×1080 stage.
 * Upright phone: a bar under the slide. Sideways phone: back and next in the margins either side.
 * The scene picker is a native <select>, so the phone shows its own large list.
 */
export function MobileNav({ index, moved, onPrev, onNext, onGo }: { index: number; moved: boolean; onPrev: () => void; onNext: () => void; onGo: (i: number) => void }) {
  const scene = SCENES[index];
  const layout = useLayout();
  // Only when the controls must sit over the slide do they fade out after a few seconds without a touch.
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), 3000);
    };
    wake();
    window.addEventListener("touchstart", wake, { passive: true });
    return () => {
      window.removeEventListener("touchstart", wake);
      clearTimeout(t);
    };
  }, [index]);

  const btn = "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-white active:bg-white/20 disabled:opacity-30";
  const prev = (
    <button type="button" aria-label="Previous slide" onClick={onPrev} disabled={index === 0} className={btn}>
      <Chevron flip />
    </button>
  );
  const next = (
    <button type="button" aria-label="Next slide" onClick={onNext} disabled={index === SCENES.length - 1} className={btn}>
      <Chevron />
    </button>
  );
  const picker = (compact: boolean) => (
    <label
      className={`relative flex min-w-0 items-center text-white ${compact ? "h-9 justify-center gap-1 rounded-full bg-white/[0.06] px-2" : "h-12 flex-1 gap-3 rounded-full border border-white/20 bg-white/[0.06] px-4"}`}
    >
      <span className={`shrink-0 font-semibold tabular-nums text-cyan ${compact ? "text-[12px]" : "text-[15px]"}`}>
        {scene.num}
        {compact ? "/" : " / "}
        {SCENES.length}
      </span>
      {!compact && <span className="truncate text-[15px] text-white/85">{scene.headline}</span>}
      <svg viewBox="0 0 24 24" width={compact ? 12 : 16} height={compact ? 12 : 16} fill="none" stroke="currentColor" strokeWidth="2" className={`shrink-0 text-white/60 ${compact ? "" : "ml-auto"}`} aria-hidden>
        <path d="M6 9l6 6 6-6" />
      </svg>
      <select aria-label="Go to slide" value={index} onChange={(e) => onGo(Number(e.target.value))} className="absolute inset-0 cursor-pointer opacity-0">
        {SCENES.map((s, i) => (
          <option key={s.id} value={i}>
            {s.num} · {s.headline}
          </option>
        ))}
      </select>
    </label>
  );

  if (layout.mode === "sides") {
    const col = "fixed top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 pointer-coarse:flex";
    const x = Math.max(4, layout.side / 2 - 24);
    return (
      <nav aria-label="Slide controls">
        <div className={col} style={{ left: x }}>
          {prev}
        </div>
        <div className={col} style={{ right: x }}>
          {next}
          {layout.side >= 70 && picker(true)}
        </div>
      </nav>
    );
  }

  const overlay = layout.mode === "overlay";
  return (
    <nav
      aria-label="Slide controls"
      data-idle={overlay && idle}
      className="fixed inset-x-0 bottom-0 z-50 hidden flex-col items-center gap-2 px-4 pb-[max(16px,env(safe-area-inset-bottom))] transition-opacity duration-500 pointer-coarse:flex data-[idle=true]:pointer-events-none data-[idle=true]:opacity-0"
    >
      <div className={`flex w-full max-w-[480px] items-center gap-3 ${overlay ? "rounded-full bg-ink/70 p-1 backdrop-blur" : ""}`}>
        {prev}
        {picker(false)}
        {next}
      </div>
      {!overlay && <p className="text-[13px] text-white/50">{moved ? "Turn your phone sideways for a bigger view" : "Swipe or tap the arrows to move through the slides"}</p>}
    </nav>
  );
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
