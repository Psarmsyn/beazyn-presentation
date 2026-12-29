"use client";
/**
 * Follow-up scenes 13 (ProvidusBank) and 14 (i-invest): full case studies after the past-work grid.
 * All words come from CASE_PROVIDUS and CASE_IINVEST in content/copy.ts.
 */
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, Headline, Icon, Kicker, Rise } from "@/components/ui";
import { CASE_IINVEST, CASE_PROVIDUS } from "@/content/copy";
import { numOf } from "@/content/deck";
import { SampleImage } from "./FollowUpScenes";

// ---------------------------------------------------------------- TV commercial player

/**
 * Plays muted on arrival as a moving image (not with reduced motion).
 * "Play with sound" restarts it once with audio; "Full screen" uses the browser's own full screen.
 */
function TVCPlayer({ src, poster, alt, className = "" }: { src: string; poster: string; alt: string; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  const playWithSound = () => {
    const el = v.current;
    if (!el) return;
    el.loop = false;
    el.muted = false;
    el.currentTime = 0;
    el.play().catch(() => {});
    setSound(true);
  };
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  const fullscreen = () => v.current?.requestFullscreen?.().catch(() => {});

  const btn = "flex items-center gap-2 rounded-full bg-ink/70 px-5 py-[10px] text-[16px] font-medium text-white backdrop-blur hover:bg-ink";
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-[24px] bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,.8)] ${className}`}
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
    >
      <video
        ref={v}
        src={src}
        poster={poster}
        loop
        muted
        playsInline
        preload="auto"
        aria-label={alt}
        className="h-full w-full cursor-pointer object-cover"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setSound(false);
        }}
      />
      <div className="absolute bottom-5 left-5 flex gap-3">
        <button type="button" className={btn} onClick={sound && playing ? toggle : playWithSound}>
          <Icon name={sound && playing ? "pause" : "play"} size={18} />
          {sound && playing ? "Pause" : sound ? "Resume" : "Play with sound"}
        </button>
        <button type="button" className={btn} onClick={fullscreen} aria-label="Watch full screen">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
          Full screen
        </button>
      </div>
      <span className="absolute right-5 top-5 rounded-full bg-ink/60 px-3 py-[5px] text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
        TV commercial · 0:22
      </span>
    </motion.div>
  );
}

// ---------------------------------------------------------------- 13 ProvidusBank

export function ProvidusScene() {
  const c = CASE_PROVIDUS;
  return (
    <div className="absolute inset-0 bg-ink bg-[radial-gradient(ellipse_at_70%_20%,#1c2b5e_0%,#050a1c_65%)]">
      <div className="absolute inset-0 flex gap-[60px] px-[120px] pb-[96px] pt-[96px]">
        {/* Left: the story */}
        <div className="flex w-[560px] shrink-0 flex-col">
          <Kicker num={numOf("providus")}>{c.kicker}</Kicker>
          <Headline text={c.headline} d={0.1} className="display mt-6 text-[92px] text-white" />
          <Rise d={0.5} className="mt-8">
            <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-white/45">PCL Web Jurist standards</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.standards.map((s) => (
                <span key={s} className="rounded-full border border-gold/50 px-4 py-[6px] text-[18px] font-medium text-gold">
                  {s}
                </span>
              ))}
            </div>
          </Rise>
          <div className="mt-auto flex flex-col gap-6">
            {c.points.map((p, i) => (
              <Rise key={p.title} d={0.8 + i * 0.15} y={14}>
                <p className="text-[22px] font-semibold text-cyan">{p.title}</p>
                <p className="mt-1 text-[22px] leading-[1.4] text-white/85">{p.body}</p>
              </Rise>
            ))}
          </div>
        </div>

        {/* Right: the work */}
        <div className="flex flex-1 flex-col">
          <TVCPlayer src={c.video} poster={c.poster} alt={c.videoAlt} className="h-[596px] w-full" />
          <div className="mt-7 flex flex-1 items-stretch gap-7">
            <div className="relative h-full w-[390px] shrink-0">
              <SampleImage src={c.site} alt={c.siteAlt} className="absolute inset-0 rounded-[18px] bg-[#e9e9e9]" d={0.7} />
            </div>
            <Rise d={1.1} className="flex flex-col justify-center">
              <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-white/45">The website</p>
              <p className="mt-2 text-[30px] font-semibold text-white">{c.siteCaption}</p>
              <p className="mt-2 text-[20px] leading-snug text-white/65">Designed around UI/UX, accessibility, technology and SEO.</p>
              <span className="mt-4 self-start rounded-full bg-white/10 px-4 py-[6px] text-[16px] text-white/75">{c.credit}</span>
            </Rise>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 14 i-invest

const COLS = 3;
const TILE_W = 270;
const TILE_H = 338; // 4:5, the creatives' own shape
const GAP = 18;
const COL_OFFSET = [0, 72, 24];

export function IInvestScene() {
  const c = CASE_IINVEST;
  return (
    <div className="absolute inset-0 bg-ink bg-[radial-gradient(ellipse_at_78%_45%,#3a1466_0%,#140a33_38%,#050a1c_72%)]">
      <div className="absolute bottom-[96px] left-[120px] top-[96px] flex w-[740px] flex-col">
        <Kicker num={numOf("i-invest")}>{c.kicker}</Kicker>
        <Headline text={c.headline} d={0.1} className="display mt-6 text-[92px] text-white" />

        <Rise d={0.6} className="mt-auto flex items-end gap-7">
          <div>
            <p className="text-[15px] font-semibold uppercase tracking-[0.18em] text-gold/75">Approximately</p>
            <p className="display mt-2 whitespace-nowrap text-[140px] leading-[0.85] text-gold">{c.stat}</p>
          </div>
          <p className="max-w-[300px] pb-1 text-[21px] leading-[1.35] text-white/80">{c.statCaption}</p>
        </Rise>

        <div className="mt-auto grid grid-cols-2 gap-8">
          {c.initiatives.map((it, i) => (
            <Rise key={it.title} d={0.9 + i * 0.15} y={14} className="border-t border-white/15 pt-4">
              <p className="text-[22px] font-semibold text-white">{it.title}</p>
              <p className="mt-2 text-[19px] leading-[1.4] text-white/70">{it.body}</p>
            </Rise>
          ))}
        </div>
        <Rise d={1.3} className="mt-8 flex items-center gap-4 rounded-[18px] border border-cyan/30 bg-cyan/[0.07] px-6 py-4">
          <Icon name="key" size={30} className="shrink-0 text-cyan" />
          <p className="text-[21px] leading-snug text-white">
            <span className="font-semibold text-cyan">For KeyMobile: </span>
            {c.forKeyMobile}
          </p>
        </Rise>
      </div>

      {/* Creative wall: three staggered columns of the real posts, each opens full screen */}
      <div className="absolute right-[120px] top-[120px]" style={{ width: COLS * TILE_W + (COLS - 1) * GAP }}>
        {c.images.map((im, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return (
            <div
              key={im.src}
              className="absolute"
              style={{ left: col * (TILE_W + GAP), top: COL_OFFSET[col] + row * (TILE_H + GAP), width: TILE_W, height: TILE_H }}
            >
              <SampleImage src={im.src} alt={im.alt} className="absolute inset-0 rounded-[18px] shadow-[0_30px_60px_-25px_rgba(0,0,0,.8)]" d={0.4 + i * 0.12} hint={false} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
