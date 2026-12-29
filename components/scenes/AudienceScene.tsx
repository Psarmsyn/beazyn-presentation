"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame } from "@/components/ui";
import { AUDIENCE } from "@/content/copy";
import { numOf } from "@/content/deck";

export function AudienceScene() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % AUDIENCE.people.length), 4600);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1000px 600px at 85% 0%, rgb(47 111 224 / .25), transparent 70%)" }} />
      <SceneFrame>
        <div className="flex items-end justify-between gap-12">
          <div>
            <Kicker num={numOf("audience")}>The people we want to reach</Kicker>
            <Headline text={"Different people. Different needs.\nOne financial *companion.*"} d={0.1} className="display mt-6 text-[70px] text-white" />
          </div>
          <div className="mb-2 flex gap-4">
            {AUDIENCE.split.map((s, i) => (
              <Rise key={s.label} d={0.8 + i * 0.12} className="w-[300px] rounded-[18px] border border-white/12 bg-white/[.04] px-6 py-5">
                <p className="kicker mb-2 text-[13px] text-cyan">{s.label}</p>
                <p className="text-[18px] leading-snug text-white/80">{s.body}</p>
              </Rise>
            ))}
          </div>
        </div>

        {/* Five audience portraits with their campaign thought */}
        <div className="absolute left-[120px] right-[120px] top-[340px] flex h-[400px] gap-4">
          {AUDIENCE.people.map((p, i) => {
            const on = i === active;
            return (
              <motion.button
                key={p.who}
                className="relative overflow-hidden rounded-[24px] text-left outline-none"
                style={{ flexBasis: 0 }}
                onMouseEnter={() => (setActive(i), setAuto(false))}
                onClick={() => (setActive(i), setAuto(false))}
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0, flexGrow: on ? 2.3 : 1 }}
                transition={{
                  opacity: { duration: 0.9, delay: 0.4 + i * 0.1, ease: EASE },
                  y: { duration: 0.9, delay: 0.4 + i * 0.1, ease: EASE },
                  flexGrow: { duration: 0.8, ease: EASE },
                }}
                aria-pressed={on}
              >
                <motion.div
                  className="absolute inset-0 bg-cover"
                  style={{ backgroundImage: `url(${p.img})`, backgroundPosition: p.pos }}
                  animate={{ scale: on ? 1.03 : 1.1, filter: on ? "saturate(1)" : "saturate(.55) brightness(.75)" }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgb(5 10 28 / .95) 8%, rgb(5 10 28 / .2) 60%, transparent)" }} />
                <div className="absolute inset-x-7 bottom-7">
                  <p className="mb-2 flex items-center gap-3 whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] text-cyan">
                    <span className="tabular-nums text-white/50">{p.n}</span> {p.who}
                  </p>
                  <p className={`display leading-[1.02] text-white transition-all duration-700 ${on ? "text-[38px]" : "text-[24px]"}`}>{p.thought}</p>
                  <motion.p
                    className="overflow-hidden text-[18px] leading-snug text-white/70"
                    animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0, marginTop: on ? 12 : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <span className="font-semibold text-white/90">Need: </span>
                    {p.need}
                  </motion.p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Behavioural journey */}
        <div className="absolute bottom-[104px] left-[120px] right-[120px]">
          <Rise d={1.2} className="mb-4 flex items-center gap-4">
            <span className="kicker text-[13px] text-white/50">Four behavioural states</span>
          </Rise>
          <div className="relative flex gap-8">
            <motion.div
              className="absolute left-[22px] right-0 top-[22px] h-px origin-left bg-gradient-to-r from-cyan/20 via-cyan/70 to-cyan"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 1.3, ease: EASE }}
            />
            {AUDIENCE.states.map((s, i) => (
              <Rise key={s.name} d={1.4 + i * 0.15} className="relative flex flex-1 flex-col items-start gap-3">
                <span className="relative z-10 grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full border border-cyan/50 bg-ink text-[17px] font-semibold text-cyan">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[22px] font-semibold text-white">{s.name}</p>
                  <p className="mt-1 text-[16px] leading-snug text-white/60">{s.body}</p>
                  <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-[2px] text-[13px] font-semibold uppercase tracking-[0.1em] text-cyan">
                    <Icon name="arrow" size={14} /> {s.job}
                  </p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </SceneFrame>
    </div>
  );
}
