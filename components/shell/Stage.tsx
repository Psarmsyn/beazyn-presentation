"use client";
import { useEffect, useState } from "react";

export const STAGE_W = 1920;
export const STAGE_H = 1080;

/**
 * Copyright strip size in screen pixels. Phones (touch screens) get a line 20% smaller than desktop;
 * narrow screens get a taller strip so the line can wrap.
 */
export function footerMetrics(w: number, touch: boolean) {
  const font = touch ? (w < 640 ? 8 : 8.4) : w < 640 ? 10 : 10.5;
  const h = w < 640 ? (touch ? 36 : 44) : touch ? 18 : 22;
  return { font, h };
}

export type StageTone = "dark" | "paper" | "cyan";

const TONE: Record<StageTone, { bg: string; text: string }> = {
  dark: { bg: "var(--color-ink)", text: "rgb(255 255 255 / .6)" },
  paper: { bg: "var(--color-paper)", text: "rgb(5 10 28 / .6)" },
  cyan: { bg: "var(--color-cyan)", text: "rgb(5 10 28 / .6)" },
};

/**
 * Every scene is composed on a fixed 1920×1080 stage and scaled to fit the screen,
 * so the layout is identical on the pitch laptop, a projector or an external display.
 *
 * `footer` sits in its own strip directly under the stage, in screen pixels, coloured to
 * continue the slide (`tone`). It is outside the 1920×1080 frame, so it can never cover a
 * footnote, an image or the slide controls. On narrow screens the strip is taller so the
 * line can wrap.
 */
export function Stage({ children, footer, tone = "dark" }: { children: React.ReactNode; footer?: React.ReactNode; tone?: StageTone }) {
  const [size, setSize] = useState({ scale: 1, footerH: 22, font: 10.5 });
  const hasFooter = !!footer;
  useEffect(() => {
    const fit = () => {
      const m = footerMetrics(window.innerWidth, window.matchMedia("(pointer: coarse)").matches);
      const footerH = hasFooter ? m.h : 0;
      setSize({ footerH, font: m.font, scale: Math.min(window.innerWidth / STAGE_W, (window.innerHeight - footerH) / STAGE_H) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [hasFooter]);
  const { scale, footerH, font } = size;
  const t = TONE[tone];
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden bg-ink">
      <div className="relative shrink-0" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
        <div
          className="absolute left-0 top-0 overflow-hidden bg-ink"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          {children}
        </div>
      </div>
      {footer && (
        <div
          className="flex shrink-0 items-center justify-center px-3 text-center leading-[1.3] transition-colors duration-500"
          style={{ width: STAGE_W * scale, height: footerH, background: t.bg, color: t.text, fontSize: font }}
        >
          <span data-copyright>{footer}</span>
        </div>
      )}
    </div>
  );
}
