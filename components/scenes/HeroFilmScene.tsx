"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, Headline, Icon, Kicker, KeyMobileLogo, Phone, Rise, SceneFrame, StoreBadges } from "@/components/ui";
import { CTA, FILM, PLATFORM } from "@/content/copy";
import { numOf } from "@/content/deck";

type Frame = (typeof FILM.frames)[number];
const TOTAL = 30;

function FrameView({ f, playing }: { f: Frame; playing: boolean }) {
  if ("end" in f && f.end) {
    return (
      <div className="absolute inset-0 grid place-items-center" style={{ background: "radial-gradient(800px 500px at 50% 40%, rgb(31 63 148 / .8), var(--color-ink))" }}>
        <div className="text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: EASE }}>
            <KeyMobileLogo size={64} />
          </motion.div>
          <p className="display mt-6 text-[44px] text-white">{PLATFORM}</p>
          <p className="mt-4 text-[20px] font-semibold text-cyan">{CTA}</p>
          <StoreBadges className="mt-5 justify-center" scale={1.1} />
        </div>
      </div>
    );
  }
  if ("app" in f && f.app) {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-10" style={{ background: "linear-gradient(135deg, var(--color-deep), var(--color-ink))" }}>
        {f.app.map((src, i) => (
          <motion.div key={src} initial={{ y: 80, opacity: 0 }} animate={{ y: i === 1 ? -14 : 14, opacity: 1 }} transition={{ duration: 0.8, delay: i * (playing ? 0.6 : 0.12), ease: EASE }}>
            <Phone src={src} width={200} />
          </motion.div>
        ))}
      </div>
    );
  }
  return (
    <div className="absolute inset-0">
      <div className="kenburns absolute inset-0 bg-cover" style={{ backgroundImage: `url(${f.img})`, backgroundPosition: f.pos }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgb(5 10 28 / .7), transparent 50%)" }} />
      {"auth" in f && f.auth && (
        <motion.div
          className="absolute right-[90px] top-[90px] grid h-[150px] w-[150px] place-items-center rounded-full border border-cyan/60 bg-ink/60 text-cyan backdrop-blur"
          initial={{ scale: 0.4, opacity: 0, rotate: -40 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
        >
          <Icon name="lock" size={64} />
        </motion.div>
      )}
    </div>
  );
}

export function HeroFilmScene() {
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - t * 1000;
    const tick = (now: number) => {
      const s = (now - start) / 1000;
      if (s >= TOTAL) {
        setT(TOTAL);
        setPlaying(false);
        setSel(FILM.frames.length - 1);
        return;
      }
      setT(s);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const cur = playing ? Math.max(0, FILM.frames.findIndex((f) => t >= f.t[0] && t < f.t[1])) : sel;
  const f = FILM.frames[cur];
  const toggle = () => {
    if (playing) return setPlaying(false);
    if (t >= TOTAL || !playing) setT(t >= TOTAL ? 0 : FILM.frames[sel].t[0]);
    setPlaying(true);
  };

  return (
    <div className="absolute inset-0 bg-ink">
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("hero-film")}>30-second hero film · director’s treatment</Kicker>
            <Headline text="The moments that *matter.*" d={0.1} className="display mt-6 text-[76px] text-white" />
          </div>
          <Rise d={0.6} className="mb-3 text-right text-[18px] text-white/50">
            {FILM.format}
          </Rise>
        </div>

        <div className="mt-10 flex gap-10">
          {/* Monitor */}
          <Rise d={0.4} className="w-[1060px] shrink-0">
            <div className="relative h-[596px] overflow-hidden rounded-[22px] bg-black ring-1 ring-white/10">
              <AnimatePresence initial={false}>
                <motion.div key={cur} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <FrameView f={f} playing={playing} />
                </motion.div>
              </AnimatePresence>
              {/* letterbox + HUD */}
              <div className="pointer-events-none absolute left-6 top-5 flex items-center gap-3 text-[14px] font-semibold tabular-nums text-white/80">
                <span className={`h-2.5 w-2.5 rounded-full ${playing ? "animate-pulse bg-coral" : "bg-white/40"}`} />
                {playing ? "ANIMATIC" : `SHOT ${cur + 1}`} · 00:{String(Math.floor(playing ? t : f.t[0])).padStart(2, "0")} / 00:30
              </div>
              {!("end" in f && f.end) && (
                <div className="absolute inset-x-0 bottom-8 flex justify-center px-16">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={f.vo}
                      className="rounded-lg bg-black/55 px-5 py-2 text-center text-[26px] font-medium leading-snug text-white backdrop-blur-sm"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className="mr-2 text-[15px] font-semibold uppercase tracking-widest text-cyan">VO</span>“{f.vo}”
                    </motion.p>
                  </AnimatePresence>
                </div>
              )}
              <button
                onClick={toggle}
                className="absolute right-5 top-4 flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[16px] font-semibold text-ink hover:bg-ice"
              >
                <Icon name={playing ? "pause" : "play"} size={18} />
                {playing ? "Pause" : "Play animatic"}
              </button>
            </div>
            {/* Timeline */}
            <div className="relative mt-4 flex h-[10px] gap-[3px]">
              {FILM.frames.map((fr, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPlaying(false);
                    setSel(i);
                    setT(fr.t[0]);
                  }}
                  className={`h-full rounded-full transition-colors ${i === cur ? "bg-cyan" : "bg-white/15 hover:bg-white/30"}`}
                  style={{ flexGrow: fr.t[1] - fr.t[0] }}
                  aria-label={`Shot ${i + 1}`}
                />
              ))}
              {playing && <div className="pointer-events-none absolute -top-1 h-[18px] w-[2px] bg-white" style={{ left: `${(t / TOTAL) * 100}%` }} />}
            </div>
            <div className="mt-4 flex gap-8 text-[17px]">
              <p className="flex-1 text-white/80">
                <span className="mr-2 font-semibold uppercase tracking-widest text-cyan">Camera</span>
                {f.camera}
              </p>
            </div>
          </Rise>

          {/* Shot list */}
          <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
            {FILM.frames.map((fr, i) => (
              <Rise key={i} d={0.6 + i * 0.07} y={10}>
                <button
                  onClick={() => {
                    setPlaying(false);
                    setSel(i);
                    setT(fr.t[0]);
                  }}
                  className={`flex w-full gap-4 rounded-[14px] border px-4 py-[10px] text-left transition-colors ${
                    i === cur ? "border-cyan/50 bg-cyan/10" : "border-white/8 hover:bg-white/5"
                  }`}
                >
                  <span className={`w-[70px] shrink-0 pt-[2px] text-[14px] font-semibold tabular-nums ${i === cur ? "text-cyan" : "text-white/40"}`}>
                    {fr.t[0]}–{fr.t[1]}s
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-medium leading-tight text-white">{fr.scene}</span>
                    <span className="serif mt-1 block text-[17px] leading-tight text-ice/80">“{fr.vo}”</span>
                  </span>
                </button>
              </Rise>
            ))}
            <Rise d={1.2} className="mt-2 text-[14px] leading-snug text-white/40">
              Stock stand-ins. Approved app journeys only.
            </Rise>
          </div>
        </div>
      </SceneFrame>
    </div>
  );
}
