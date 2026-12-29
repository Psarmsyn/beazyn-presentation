"use client";
import { useEffect, useState } from "react";
import { SCENES } from "@/content/deck";

/**
 * Touch-screen controls, drawn at phone size outside the scaled 1920×1080 stage.
 * Portrait: a bar under the slide. Landscape: a small pill over the bottom of the slide.
 * The scene picker is a native <select>, so the phone shows its own large list.
 */
export function MobileNav({ index, moved, onPrev, onNext, onGo }: { index: number; moved: boolean; onPrev: () => void; onNext: () => void; onGo: (i: number) => void }) {
  const scene = SCENES[index];
  // In landscape the pill sits over the slide, so it fades out after a few seconds without a touch.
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
  const btn =
    "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-white active:bg-white/20 disabled:opacity-30 landscape:h-10 landscape:w-10";
  return (
    <nav
      aria-label="Slide controls"
      data-idle={idle}
      className="fixed transition-opacity duration-500 landscape:data-[idle=true]:pointer-events-none landscape:data-[idle=true]:opacity-0 inset-x-0 bottom-0 z-50 hidden flex-col items-center gap-2 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pointer-coarse:flex landscape:inset-x-auto landscape:left-1/2 landscape:-translate-x-1/2 landscape:px-0 landscape:pb-2"
    >
      <div className="flex w-full max-w-[480px] items-center gap-3 landscape:w-auto landscape:gap-2 landscape:rounded-full landscape:bg-ink/70 landscape:p-1 landscape:backdrop-blur">
        <button type="button" aria-label="Previous slide" onClick={onPrev} disabled={index === 0} className={btn}>
          <Chevron flip />
        </button>
        <label className="relative flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full border border-white/20 bg-white/[0.06] px-4 text-white landscape:h-10 landscape:flex-none landscape:border-0 landscape:bg-transparent landscape:px-2">
          <span className="shrink-0 text-[15px] font-semibold tabular-nums text-cyan">
            {scene.num} / {SCENES.length}
          </span>
          <span className="truncate text-[15px] text-white/85 landscape:hidden">{scene.headline}</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto shrink-0 text-white/60" aria-hidden>
            <path d="M6 9l6 6 6-6" />
          </svg>
          <select
            aria-label="Go to slide"
            value={index}
            onChange={(e) => onGo(Number(e.target.value))}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {SCENES.map((s, i) => (
              <option key={s.id} value={i}>
                {s.num} · {s.headline}
              </option>
            ))}
          </select>
        </label>
        <button type="button" aria-label="Next slide" onClick={onNext} disabled={index === SCENES.length - 1} className={btn}>
          <Chevron />
        </button>
      </div>
      <p className="text-[13px] text-white/50 landscape:hidden">
        {moved ? "Turn your phone sideways for a bigger view" : "Swipe or tap the arrows to move through the slides"}
      </p>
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
