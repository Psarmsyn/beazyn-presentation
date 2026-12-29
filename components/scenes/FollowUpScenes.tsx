"use client";
/**
 * Follow-up meeting scenes: the outdoor samples (03–11), tracking, rollout and next step (14–16).
 * Past work (12) and the team (13) are in DeliveryScenes.tsx. All words come from content/copy.ts.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BeazynLogo, EASE, Headline, Icon, Kicker, Rise } from "@/components/ui";
import { EDON_POSTERS, MATERIALS_KIT, MATERIALS_SOCIAL, NEXT_STEP, SAMPLES, SITE_ROLLOUT, SITE_TRACKING, SYSTEM, TAKE_THE_BANK, type Sample } from "@/content/copy";
import { numOf } from "@/content/deck";

const NAVY_BG = "absolute inset-0 bg-ink bg-[radial-gradient(ellipse_at_25%_15%,#142142_0%,#050a1c_70%)]";

// ---------------------------------------------------------------- shared: image with full-screen view

/** Full-screen view of one image. Click anywhere or press Esc to close. */
export function Lightbox({ src, alt, onClose }: { src: string | null; alt: string; onClose: () => void }) {
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, onClose]);
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="absolute inset-0 z-40 grid cursor-zoom-out place-items-center bg-ink/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-label={`${alt}, full screen`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-[1040px] max-w-[1880px] object-contain" draggable={false} />
          <span className="absolute bottom-6 right-8 text-[16px] text-white/50">Esc to close</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A sample image: one slow, gentle reveal; click for full screen. Sized and positioned by the caller, never cropped. */
export function SampleImage({ src, alt, className = "", d = 0.15, hint = true }: { src: string; alt: string; className?: string; d?: number; hint?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className={`group cursor-zoom-in overflow-hidden bg-night ${className}`}
        initial={{ opacity: 0, scale: 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: d, ease: EASE }}
        aria-label={`${alt}. Open full screen`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block h-full w-full object-contain" draggable={false} />
        <span className={`absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-[6px] text-[14px] text-white/80 backdrop-blur transition group-hover:opacity-100 ${hint ? "opacity-70" : "opacity-0"}`}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
          Full screen
        </span>
      </motion.button>
      <Lightbox src={open ? src : null} alt={alt} onClose={() => setOpen(false)} />
    </>
  );
}

function Points({ points, d = 0.7 }: { points: Sample["points"]; d?: number }) {
  return (
    <div className="flex flex-col gap-8">
      {points.map((p, i) => (
        <Rise key={p.title} d={d + i * 0.15} y={16}>
          <p className="text-[26px] font-semibold leading-tight text-cyan">{p.title}</p>
          {p.body.map((b) => (
            <p key={b} className="mt-2 text-[26px] leading-[1.38] text-white/88">
              {b}
            </p>
          ))}
        </Rise>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- 03 system

export function SystemScene() {
  return (
    <div className={NAVY_BG}>
      <div className="absolute inset-0 flex gap-16 px-[120px] pb-[96px] pt-[96px]">
        <div className="flex w-[600px] shrink-0 flex-col">
          <Kicker num={numOf("system")}>Outdoor samples</Kicker>
          <Headline text={"Every site starts\nwith a *moment*"} d={0.1} className="display mt-6 text-[68px] text-white" />
          <Rise d={0.5} className="mt-7 text-[26px] leading-[1.4] text-white/75">
            {SYSTEM.lead}
          </Rise>
          <div className="relative mt-auto h-[338px] w-[600px]">
            <SampleImage src={SYSTEM.img} alt={SYSTEM.imgAlt} className="absolute inset-0 rounded-[20px]" d={0.4} />
          </div>
        </div>
        <div className="flex flex-1 flex-col pt-2">
          <div className="grid grid-cols-[250px_1fr_1fr_215px] gap-x-6 border-b border-white/25 pb-3 text-[18px] font-semibold uppercase tracking-[0.12em] text-white/50">
            {SYSTEM.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {SYSTEM.rows.map((r, i) => (
            <Rise
              key={r[0]}
              d={0.5 + i * 0.09}
              y={10}
              className="grid flex-1 grid-cols-[250px_1fr_1fr_215px] content-center items-baseline gap-x-6 border-b border-white/10 py-[10px] text-[26px] leading-[1.25]"
            >
              <span className="font-semibold text-white">{r[0]}</span>
              <span className="text-white/85">{r[1]}</span>
              <span className="font-medium text-cyan">{r[2]}</span>
              <span className="text-white/60">{r[3]}</span>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 04–11 samples

function SampleLayout({ s }: { s: Sample }) {
  const num = numOf(s.id);
  if (s.shape === "tall") {
    // Portrait image: full height on the left (3:4), text on the right.
    return (
      <div className={NAVY_BG}>
        <SampleImage src={s.img} alt={s.alt} className="absolute left-0 top-0 h-[1080px] w-[810px]" />
        <div className="absolute bottom-[96px] left-[900px] right-[120px] top-[96px] flex flex-col">
          <Kicker num={num}>Outdoor samples</Kicker>
          <Headline text={s.headline} d={0.3} className="display mt-6 text-[64px] text-white" />
          <div className="mt-12">
            <Points points={s.points} />
          </div>
        </div>
      </div>
    );
  }
  // Landscape image: top left at full quality, headline under it, points on the right.
  return (
    <div className={NAVY_BG}>
      <div className="absolute left-0 top-0 w-[1300px]">
        <SampleImage src={s.img} alt={s.alt} className="relative block w-[1300px] rounded-br-[28px]" />
        <Headline text={s.headline} d={0.4} className="display ml-[80px] mt-[52px] w-[1180px] text-[60px] text-white" />
      </div>
      <div className="absolute bottom-[96px] left-[1380px] right-[80px] top-[72px]">
        <Kicker num={num}>Outdoor samples</Kicker>
        <div className="mt-10">
          <Points points={s.points} />
        </div>
      </div>
    </div>
  );
}

/** One component per sample id, so content/deck.ts and the registry stay the single source of order. */
export const SAMPLE_SCENES: Record<string, () => React.JSX.Element> = Object.fromEntries(
  SAMPLES.map((s) => {
    const Scene = () => <SampleLayout s={s} />;
    Scene.displayName = `Sample(${s.id})`;
    return [s.id, Scene];
  }),
);

// ---------------------------------------------------------------- take the bank to the people

/** Opener for the ground activations: the market photo, the line, and the four everyday places. */
export function PeopleScene() {
  const t = TAKE_THE_BANK;
  return (
    <div className="absolute inset-0 bg-ink">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.img} alt="A crowded open-air market in Nigeria, under umbrellas" className="h-full w-full object-cover" draggable={false} />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,28,.55)_0%,rgba(5,10,28,.7)_38%,rgba(5,10,28,.96)_62%,#050a1c_100%)]" />
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[96px]">
        <Kicker num={numOf("people")}>On the ground</Kicker>
        <Headline text={t.headline} d={0.3} className="display mt-6 text-[112px] leading-[0.95] text-white" />
        <Rise d={0.7} className="mt-8 max-w-[900px] text-[28px] leading-[1.4] text-white/85">
          {t.lead}
        </Rise>
        <div className="mt-auto grid grid-cols-4 gap-7">
          {t.places.map((p, i) => (
            <Rise key={p.where} d={1 + i * 0.15} y={24} className="overflow-hidden rounded-[20px] bg-navy/90 ring-1 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.alt} className="block aspect-[8/5] w-full object-cover" draggable={false} />
              <div className="px-7 pb-8 pt-6">
                <p className="text-[18px] font-semibold text-cyan">{p.where}</p>
                <p className="display mt-2 text-[32px] leading-[1.1] text-white">{p.line}</p>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- "E don enter" posters

/** Four posters side by side on paper, like the PDF page. Each opens full screen. */
export function EdonPostersScene() {
  const c = EDON_POSTERS;
  return (
    <div className="absolute inset-0 bg-paper text-ink">
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[84px]">
        <div className="flex items-end justify-between">
          <div>
            <Rise d={0} y={12} className="kicker flex items-center gap-4 text-royal">
              <span className="tabular-nums text-ink/45">{numOf("edonposters")}</span>
              <span className="h-px w-10 bg-current opacity-60" />
              <span>Outdoor samples · market</span>
            </Rise>
            <Headline text={c.headline} d={0.1} className="display mt-5 text-[64px]" />
          </div>
          <Rise d={0.9} className="max-w-[420px] pb-3 text-right text-[18px] leading-snug text-ink/55">
            {c.note}
          </Rise>
        </div>
        <div className="mt-10 grid grid-cols-4 gap-[30px]">
          {c.posters.map((p, i) => (
            <div key={p.src} className="relative aspect-[3/4]">
              <SampleImage src={p.src} alt={p.alt} className="absolute inset-0 rounded-[14px] shadow-[0_30px_60px_-30px_rgba(5,10,28,.45)]" d={0.3 + i * 0.15} hint={false} />
            </div>
          ))}
        </div>
        <div className="mt-auto grid grid-cols-3 gap-12">
          {c.points.map((p, i) => (
            <Rise key={p.title} d={1 + i * 0.15} y={14}>
              <p className="text-[26px] font-semibold leading-tight text-ink">{p.title}</p>
              {p.body.map((b) => (
                <p key={b} className="mt-2 text-[24px] leading-[1.35] text-ink/75">{b}</p>
              ))}
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 14 site tracking

export function SiteTrackingScene() {
  const t = SITE_TRACKING;
  return (
    <div className={NAVY_BG}>
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[96px]">
        <Kicker num={numOf("site-tracking")}>Measurement</Kicker>
        <Headline text={"Every site gets its own *download* link"} d={0.1} className="display mt-6 text-[72px] text-white" />
        <Rise d={0.4} className="mt-5 text-[26px] text-white/70">
          {t.lead}
        </Rise>
        <div className="mt-12">
          <div className="grid grid-cols-[300px_1fr_560px] gap-x-8 border-b border-white/30 pb-3 text-[18px] font-semibold uppercase tracking-[0.12em] text-white/50">
            {t.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {t.rows.map((r, i) => (
            <Rise key={r[0]} d={0.5 + i * 0.1} y={10} className="grid grid-cols-[300px_1fr_560px] gap-x-8 border-b border-white/10 py-[17px] text-[26px]">
              <span className="font-semibold text-white">{r[0]}</span>
              <span className="text-white/85">{r[1]}</span>
              <span className="text-cyan">{r[2]}</span>
            </Rise>
          ))}
        </div>
        <Rise d={1.2} className="mt-9 flex items-center gap-4 text-[26px] text-white">
          <Icon name="key" size={30} className="shrink-0 text-gold" />
          {t.targets}
        </Rise>
        <Rise d={1.4} className="mt-auto text-[20px] text-white/55">
          {t.footnote}
        </Rise>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 15 site rollout

const PHASE_STYLE = ["bg-white/[0.07] text-white border border-white/12", "bg-cyan text-ink", "bg-royal text-white"];

export function SiteRolloutScene() {
  const r = SITE_ROLLOUT;
  return (
    <div className={NAVY_BG}>
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[72px] pt-[96px]">
        <Kicker num={numOf("site-rollout")}>Rollout</Kicker>
        <Headline text={"Go live after the *elections*"} d={0.1} className="display mt-6 text-[72px] text-white" />
        <Rise d={0.4} className="mt-5 max-w-[1500px] text-[26px] leading-[1.4] text-white/75">
          {r.lead}
        </Rise>
        <div className="mt-10 grid grid-cols-3 gap-6">
          {r.phases.map((p, i) => (
            <Rise key={p.when} d={0.6 + i * 0.15} className={`rounded-[22px] px-9 py-8 ${PHASE_STYLE[i]}`}>
              <p className="display text-[36px]">{p.when}</p>
              <p className="mt-3 text-[26px] leading-[1.35] opacity-90">{p.body}</p>
            </Rise>
          ))}
        </div>
        <Rise d={1.1} className="mt-10">
          <p className="text-[26px] font-semibold text-white">{r.approvalsTitle}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-12 gap-y-3">
            {r.approvals.map((a) => (
              <li key={a} className="flex gap-3 text-[24px] leading-snug text-white/85">
                <Icon name="check" size={26} className="mt-[2px] shrink-0 text-cyan" />
                {a}
              </li>
            ))}
          </ul>
        </Rise>
        <Rise d={1.3} className="mt-auto text-[16px] text-white/45">
          {r.sources}
        </Rise>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 16 next step

export function NextStepScene() {
  const n = NEXT_STEP;
  return (
    <div className="absolute inset-0 bg-cyan text-ink">
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[96px]">
        <Rise d={0} y={12} className="kicker flex items-center gap-4 text-ink/70">
          <span className="tabular-nums">{numOf("next-step")}</span>
          <span className="h-px w-10 bg-current opacity-60" />
          <span>Next step</span>
        </Rise>
        <Headline text={"Start with one campus,\none billboard and one *market*"} d={0.1} className="display mt-6 text-[96px]" />
        <Rise d={0.5} className="mt-8 max-w-[1240px] text-[28px] leading-[1.4] text-ink/85">
          {n.lead}
        </Rise>
        <Rise d={0.8} className="mt-12">
          <p className="text-[26px] font-bold">{n.needsTitle}</p>
          <ol className="mt-5 grid grid-cols-2 gap-x-12 gap-y-4">
            {n.needs.map((x, i) => (
              <li key={x} className="flex items-baseline gap-4 text-[26px] leading-snug">
                <span className="w-8 shrink-0 font-semibold tabular-nums text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                {x}
              </li>
            ))}
          </ol>
        </Rise>
        <Rise d={1.1} className="mt-auto text-[18px] text-ink/70">
          {n.footnote}
        </Rise>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- thank you

/** Closing page: thank you, signed with the Beazyn logo. */
export function ThanksScene() {
  return (
    <div className={NAVY_BG}>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Headline text={"Thank *you.*"} d={0.1} className="display text-[200px] leading-none text-white" />
        <motion.div className="mt-24" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.8, ease: EASE }}>
          <BeazynLogo height={84} />
        </motion.div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- campaign materials

/** Three social stories in a row, large enough to read; each opens full screen. The stories speak for themselves. */
export function MaterialsSocialScene() {
  const c = MATERIALS_SOCIAL;
  return (
    <div className={NAVY_BG}>
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[64px] pt-[88px]">
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("materials-social")}>{c.kicker}</Kicker>
            <Headline text={c.headline} d={0.1} className="display mt-5 text-[64px] text-white" />
          </div>
          <Rise d={1.2} className="max-w-[360px] pb-3 text-right text-[18px] leading-snug text-white/50">
            {c.footnote}
          </Rise>
        </div>
        <div className="mt-auto flex justify-center gap-[64px]">
          {c.stories.map((st, i) => (
            <div key={st.src} className="relative h-[740px] w-[416px] shrink-0">
              <SampleImage src={st.src} alt={st.alt} className="absolute inset-0 rounded-[28px] shadow-[0_40px_90px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/10" d={0.3 + i * 0.18} hint={false} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The crew T-shirts: the 2×2 board full height on the left, four short points on the right. */
export function MaterialsKitScene() {
  const c = MATERIALS_KIT;
  return (
    <div className={NAVY_BG}>
      <SampleImage src={c.img} alt={c.alt} className="absolute left-0 top-0 h-[1080px] w-[987px]" />
      <div className="absolute bottom-[80px] left-[1067px] right-[110px] top-[96px] flex flex-col">
        <Kicker num={numOf("materials-kit")}>{c.kicker}</Kicker>
        <Headline text={c.headline} d={0.3} className="display mt-6 text-[60px] text-white" />
        <div className="mt-12 flex flex-col gap-8">
          {c.points.map((p, i) => (
            <Rise key={p.title} d={0.7 + i * 0.15} y={16}>
              <p className="text-[26px] font-semibold leading-tight text-cyan">{p.title}</p>
              <p className="mt-2 text-[26px] leading-[1.38] text-white/88">{p.body}</p>
            </Rise>
          ))}
        </div>
        <Rise d={1.4} className="mt-auto text-[18px] text-white/50">
          {c.footnote}
        </Rise>
      </div>
    </div>
  );
}
