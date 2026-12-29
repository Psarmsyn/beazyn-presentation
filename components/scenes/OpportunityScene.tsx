"use client";
import { motion } from "motion/react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame } from "@/components/ui";
import { OPPORTUNITY } from "@/content/copy";
import { Atmosphere } from "./OpeningScene";
import { numOf } from "@/content/deck";

const HEIGHTS = [370, 420, 470, 520];
const TONES = [
  "linear-gradient(180deg, rgb(28 43 94 / .9), rgb(20 33 66 / .55))",
  "linear-gradient(180deg, rgb(31 63 148 / .85), rgb(20 33 66 / .5))",
  "linear-gradient(180deg, rgb(47 111 224 / .75), rgb(28 43 94 / .5))",
  "linear-gradient(180deg, rgb(94 196 220 / .55), rgb(31 63 148 / .45))",
];

export function OpportunityScene() {
  return (
    <div className="absolute inset-0">
      <Atmosphere tone="deep" />
      <SceneFrame>
        <div className="flex items-start justify-between gap-16">
          <div>
            <Kicker num={numOf("opportunity")}>The opportunity</Kicker>
            <Headline
              text={"Banking is not the moment.\nWhat people do *with* their money is."}
              d={0.15}
              className="display mt-7 text-[72px] text-white"
            />
          </div>
          <Rise d={0.8} className="mt-[52px] w-[470px] border-l border-cyan/40 pl-8 text-[25px] leading-[1.4] text-white/75">
            {OPPORTUNITY.lead}
          </Rise>
        </div>

        {/* Four challenges as rising pillars: one connected journey */}
        <div className="absolute bottom-[230px] left-[120px] right-[120px] flex items-end gap-6">
          {OPPORTUNITY.pillars.map((p, i) => (
            <motion.div
              key={p.n}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 p-9"
              style={{ background: TONES[i] }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: HEIGHTS[i], opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.9 + i * 0.18, ease: EASE }}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-[60px] w-[60px] place-items-center rounded-full border border-white/20 bg-white/5 text-ice">
                  <Icon name={p.icon} size={30} />
                </span>
                <span className="display text-[64px] text-white/12">{p.n}</span>
              </div>
              <div>
                <h3 className="display text-[46px] text-white">{p.title}</h3>
                <p className="mt-3 text-[20px] leading-[1.4] text-white/75">{p.body}</p>
                <p className="mt-4 border-t border-white/15 pt-3 text-[16px] font-medium leading-snug text-ice"><span className="text-cyan">Our task: </span>{p.task}</p>
              </div>
            </motion.div>
          ))}
          {/* the journey line across the tops */}
          <svg className="pointer-events-none absolute -top-[30px] left-0 h-[200px] w-full overflow-visible" viewBox="0 0 1680 200" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M 40 170 C 420 160, 840 120, 1640 20"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="2"
              strokeDasharray="6 8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 1.8, ease: EASE }}
            />
          </svg>
        </div>

        {/* Launch vs adoption */}
        <Rise d={2.3} className="absolute bottom-[110px] left-[120px] right-[120px] flex items-center gap-5 rounded-[20px] border border-white/10 bg-white/[.03] px-8 py-5 text-[19px]">
          <span className="text-white/45">{OPPORTUNITY.launch.label}:</span>
          <span className="rounded-full border border-white/15 px-4 py-1 text-white/50 line-through decoration-white/30">{OPPORTUNITY.launch.focus[0]}</span>
          <span className="mx-3 h-8 w-px bg-white/15" />
          <span className="font-semibold text-cyan">{OPPORTUNITY.adoption.label}:</span>
          {OPPORTUNITY.adoption.focus.map((f, i) => (
            <span key={f} className="flex items-center gap-3">
              {i > 0 && <Icon name="arrow" size={18} className="text-cyan/60" />}
              <span className="rounded-full bg-cyan/12 px-4 py-1 font-medium text-white">{f}</span>
            </span>
          ))}
        </Rise>
      </SceneFrame>
    </div>
  );
}
