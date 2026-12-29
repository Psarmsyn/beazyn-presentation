"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, Headline, Kicker, Rise, SceneFrame } from "@/components/ui";
import { INSIGHT } from "@/content/copy";
import { numOf } from "@/content/deck";

/** Five cinematic panels. One opens at a time (auto-advances; click to take control). */
export function InsightScene() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % INSIGHT.moments.length), 5200);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1200px 500px at 20% 0%, rgb(31 63 148 / .35), transparent 70%)" }} />
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("insight")}>The human truth</Kicker>
            <Headline text={"Every important moment has\na *money* *moment* behind it."} d={0.1} className="display mt-6 text-[80px] text-white" />
          </div>
          <Rise d={0.9} className="mb-3 text-right text-[18px] uppercase tracking-[0.2em] text-white/40">
            Five moments · one truth
          </Rise>
        </div>

        <div className="absolute bottom-[210px] left-[120px] right-[120px] top-[360px] flex gap-4">
          {INSIGHT.moments.map((m, i) => {
            const on = i === active;
            return (
              <motion.button
                key={m.key}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                onMouseEnter={() => {
                  setActive(i);
                  setAuto(false);
                }}
                className="group relative h-full overflow-hidden rounded-[26px] text-left outline-none"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0, flexGrow: on ? 3.6 : 1 }}
                transition={{
                  opacity: { duration: 0.9, delay: 0.5 + i * 0.1, ease: EASE },
                  y: { duration: 0.9, delay: 0.5 + i * 0.1, ease: EASE },
                  flexGrow: { duration: 0.9, ease: EASE },
                }}
                style={{ flexBasis: 0 }}
                aria-pressed={on}
                aria-label={m.key}
              >
                <motion.div
                  className="absolute inset-0 bg-cover"
                  style={{ backgroundImage: `url(${m.img})`, backgroundPosition: m.pos }}
                  animate={{ scale: on ? 1.06 : 1.18, filter: on ? "saturate(1.05)" : "saturate(.35) brightness(.7)" }}
                  transition={{ duration: on ? 6 : 0.9, ease: "easeOut" }}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{ background: "linear-gradient(to top, rgb(5 10 28 / .92), rgb(5 10 28 / .15) 55%, rgb(5 10 28 / .25))" }}
                />
                {/* collapsed label */}
                <div className={`absolute bottom-8 left-0 right-0 flex justify-center transition-opacity duration-500 ${on ? "opacity-0" : "opacity-100"}`}>
                  <span className="kicker whitespace-nowrap text-white/85" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                    {m.key}
                  </span>
                </div>
                <span className={`absolute left-7 top-6 text-[18px] font-semibold tabular-nums ${on ? "text-cyan" : "text-white/40"}`}>0{i + 1}</span>
                <AnimatePresence>
                  {on && (
                    <motion.div
                      className="absolute bottom-10 left-10 right-10"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
                    >
                      <p className="serif mb-4 text-[34px] leading-tight text-ice">{m.whisper}</p>
                      <h3 className="display text-[64px] text-white">{m.key}</h3>
                      <p className="mt-3 max-w-[620px] text-[23px] leading-snug text-white/80">{m.items}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* auto-advance progress */}
                {on && auto && (
                  <motion.div
                    className="absolute left-0 top-0 h-[3px] bg-cyan"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5.2, ease: "linear" }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        <Rise d={1.6} className="absolute bottom-[104px] left-[120px] right-[120px] flex items-center gap-8">
          <span className="h-px flex-1 bg-white/15" />
          <p className="serif max-w-[1560px] whitespace-nowrap text-center text-[33px] leading-tight text-white">{INSIGHT.statement}</p>
          <span className="h-px flex-1 bg-white/15" />
        </Rise>
      </SceneFrame>
    </div>
  );
}
