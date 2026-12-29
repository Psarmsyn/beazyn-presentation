"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame } from "@/components/ui";
import { ROLLOUT } from "@/content/copy";
import { numOf } from "@/content/deck";

const COLORS = ["#1c2b5e", "#1f3f94", "#2f6fe0", "#5ec4dc"];

export function RolloutScene() {
  const [sel, setSel] = useState(0);
  const p = ROLLOUT.phases[sel];
  const col = (w: number) => ((w - 1) / 12) * 100;

  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1200px 600px at 50% 100%, rgb(31 63 148 / .35), transparent 70%)" }} />
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("rollout")}>12-week campaign roadmap</Kicker>
            <Headline text={"From product readiness\nto everyday *usage.*"} d={0.1} className="display mt-6 text-[72px] text-white" />
          </div>
          <Rise d={0.6} className="mb-2 flex w-[640px] items-start gap-4 rounded-[18px] border border-coral/40 bg-coral/[.08] px-6 py-4">
            <Icon name="lock" size={26} className="mt-1 shrink-0 text-coral" />
            <p className="text-[17px] leading-snug text-white/85">
              <b className="text-coral">Launch dependency.</b> {ROLLOUT.dependency}
            </p>
          </Rise>
        </div>

        {/* Week ruler */}
        <div className="relative mt-14">
          <div className="grid grid-cols-12 border-b border-white/15 pb-3">
            {Array.from({ length: 12 }, (_, i) => (
              <Rise key={i} d={0.3 + i * 0.03} y={6} className="text-[15px] font-semibold tabular-nums text-white/45">
                W{i + 1}
              </Rise>
            ))}
          </div>
          <div className="pointer-events-none absolute -left-[2px] top-[36px] h-[300px] w-[2px] bg-coral/70" />
          <div className="pointer-events-none absolute left-[16px] top-[262px] w-[420px] text-[13px] font-semibold uppercase leading-snug tracking-[0.12em] text-coral">
            ← Upgraded app publicly available
            <span className="block font-normal normal-case tracking-normal text-coral/80">Feb 2027 · to confirm</span>
          </div>

          {/* Launch gates: nothing scales before these pass */}
          <Rise d={1.8} className="absolute right-0 top-[66px] w-[1100px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-gold">Launch gates · before paid acquisition scales</p>
            <div className="mt-3 flex gap-2">
              {ROLLOUT.gates.map((g) => (
                <span key={g} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/40 bg-gold/[.06] px-3 py-[5px] text-[14px] text-white/85">
                  <span className="h-[6px] w-[6px] rounded-full bg-gold" />
                  {g}
                </span>
              ))}
            </div>
          </Rise>

          {/* Phase bars */}
          <div className="relative mt-5 h-[260px]">
            {ROLLOUT.phases.map((ph, i) => {
              const left = col(ph.weeks[0]);
              const width = col(ph.weeks[1] + 1) - left;
              const on = sel === i;
              return (
                <motion.button
                  key={ph.n}
                  onClick={() => setSel(i)}
                  className="absolute flex h-[56px] items-center gap-4 overflow-hidden rounded-[14px] px-5 text-left"
                  style={{ left: `${left}%`, top: i * 66, background: COLORS[i], boxShadow: on ? "0 0 0 2px #fff inset" : undefined }}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: `calc(${width}% - 6px)`, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.6 + i * 0.25, ease: EASE }}
                >
                  <span className={`text-[14px] font-bold tabular-nums ${i === 3 ? "text-ink/60" : "text-white/55"}`}>P{ph.n}</span>
                  <span className={`whitespace-nowrap text-[19px] font-semibold ${i === 3 ? "text-ink" : "text-white"}`}>{ph.name}</span>
                  <span className={`ml-auto whitespace-nowrap text-[14px] ${i === 3 ? "text-ink/60" : "text-white/55"}`}>
                    Weeks {ph.weeks[0]}–{ph.weeks[1]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Expanded phase */}
        <div className="absolute bottom-[104px] left-[120px] right-[120px] h-[250px] rounded-[24px] border border-white/10 bg-white/[.03] p-9">
          <AnimatePresence mode="wait">
            <motion.div key={sel} className="flex h-full gap-12" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
              <div className="w-[380px] shrink-0">
                <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-cyan">
                  Phase {p.n} · Weeks {p.weeks[0]}–{p.weeks[1]}
                </p>
                <p className="display mt-3 text-[50px] leading-[1] text-white">{p.name}</p>
                <p className="mt-4 text-[15px] text-white/40">Click a phase above to expand it.</p>
              </div>
              <div className="grid flex-1 grid-cols-3 content-center gap-x-8 gap-y-5">
                {p.items.map((it, k) => (
                  <motion.p key={it} className="flex items-center gap-3 text-[21px] text-white" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.05 }}>
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: COLORS[sel] === "#1c2b5e" ? "#8d9bc2" : COLORS[sel] }} />
                    {it}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </SceneFrame>
    </div>
  );
}
