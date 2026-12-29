"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame, StatusTag } from "@/components/ui";
import { COMMERCIAL, KEY_TO_MORE, QUESTIONS } from "@/content/copy";
import { numOf } from "@/content/deck";

// ---------------------------------------------------------------- 15
export function ProductQuestionsScene() {
  const [open, setOpen] = useState(0);
  return (
    <div className="absolute inset-0 bg-ink">
      <SceneFrame>
        <div className="flex gap-20">
          <div className="w-[640px] shrink-0">
            <Kicker num={numOf("questions")}>Supporting · product questions</Kicker>
            <Headline text={"Before we scale, we need to understand the *experience.*"} d={0.1} className="display mt-6 text-[64px] text-white" />
            <Rise d={0.7} className="mt-8 text-[21px] leading-[1.5] text-white/65">
              What we advertise must match what customers experience.
            </Rise>
            <Rise d={0.9} className="mt-8 rounded-[18px] border border-white/10 bg-white/[.03] p-6">
              <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-ice">Already seen in the KeyMobile design</p>
              <p className="mt-3 text-[17px] leading-snug text-white/75">
                *7111# USSD banner · FX Conversion · Transfer within Africa · Scheduled & bulk payments · Loans · Bus Ticketing. We’ll confirm which ship in the upgraded release.
              </p>
              <StatusTag s="design" className="mt-4" />
            </Rise>
          </div>
          <div className="flex flex-1 flex-col gap-3 pt-2">
            {QUESTIONS.map((q, i) => {
              const on = open === i;
              return (
                <Rise key={q.cat} d={0.4 + i * 0.1} className="overflow-hidden rounded-[20px] border border-white/10 bg-night">
                  <button onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center gap-5 px-7 py-5 text-left">
                    <span className="text-[15px] font-semibold tabular-nums text-cyan">0{i + 1}</span>
                    <span className="flex-1 text-[26px] font-semibold text-white">{q.cat}</span>
                    <span className="text-[14px] text-white/40">{q.qs.length} questions</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} className="text-cyan">
                      <Icon name="plus" size={24} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                        <div className="flex flex-col gap-3 px-7 pb-6 pl-[68px]">
                          {q.qs.map((x) => (
                            <li key={x} className="flex items-start gap-3 text-[20px] leading-snug text-white/85">
                              <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-cyan" />
                              {x}
                            </li>
                          ))}
                        </div>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </Rise>
              );
            })}
          </div>
        </div>
      </SceneFrame>
    </div>
  );
}

// ---------------------------------------------------------------- 16
export function KeyToMoreScene() {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1000px 700px at 80% 20%, rgb(94 196 220 / .13), transparent 70%)" }} />
      <SceneFrame>
        <Kicker num={numOf("key-to-more")}>Supporting · sustained engagement</Kicker>
        <Headline text="The Key to *More.*" d={0.1} className="display mt-6 text-[96px] text-white" />
        <Rise d={0.5} className="mt-4 w-[900px] text-[22px] leading-snug text-white/65">
          A monthly rhythm of themes, plus behavioural CRM that sends each customer the next useful message for where they are.
        </Rise>
        <div className="mt-12 grid grid-cols-4 gap-5">
          {KEY_TO_MORE.weeks.map((w, i) => (
            <motion.div
              key={w.w}
              className="rounded-[22px] border border-white/10 p-7"
              style={{ background: `linear-gradient(160deg, rgb(47 111 224 / ${0.12 + i * 0.07}), rgb(10 18 48 / .7))` }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease: EASE }}
            >
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-cyan">{w.w}</p>
              <p className="display mt-3 text-[38px] leading-[1] text-white">{w.name}</p>
              <p className="mt-3 text-[18px] text-white/65">{w.body}</p>
            </motion.div>
          ))}
        </div>
        <div className="absolute left-[120px] right-[120px] top-[660px]">
          <Rise d={1.2} className="kicker mb-5 text-[13px] text-white/50">
            Behavioural CRM
          </Rise>
          <div className="flex items-stretch gap-3">
            {KEY_TO_MORE.crm.map((c, i) => (
              <Rise key={c.state} d={1.3 + i * 0.1} className="flex flex-1 items-center gap-3">
                <div className="flex-1 rounded-[16px] bg-white/[.04] px-5 py-4">
                  <p className="text-[15px] text-white/55">{c.state}</p>
                  <p className="mt-1 text-[19px] font-semibold text-white">{c.action}</p>
                </div>
                {i < KEY_TO_MORE.crm.length - 1 && <Icon name="arrow" size={18} className="shrink-0 text-cyan/50" />}
              </Rise>
            ))}
          </div>
        </div>
      </SceneFrame>
    </div>
  );
}

// ---------------------------------------------------------------- 17
export function CommercialScene() {
  return (
    <div className="absolute inset-0 bg-ink">
      <SceneFrame>
        <div className="flex gap-20">
          <div className="w-[620px] shrink-0">
            <Kicker num={numOf("commercial")}>Supporting · commercial framework</Kicker>
            <Headline text={"Transparent investment.\nMeasurable *delivery.*"} d={0.1} className="display mt-6 text-[66px] text-white" />
            <Rise d={0.6} className="mt-8 text-[21px] leading-[1.5] text-white/65">
              Every cost shown separately. Every naira visible.
            </Rise>
            <Rise d={0.8} className="mt-10">
              <p className="kicker mb-4 text-[13px] text-white/50">The final total depends on</p>
              <div className="flex flex-wrap gap-2">
                {COMMERCIAL.depends.map((d) => (
                  <span key={d} className="rounded-full border border-white/15 px-4 py-[6px] text-[16px] text-white/80">
                    {d}
                  </span>
                ))}
              </div>
            </Rise>
            <Rise d={1} className="mt-10 flex items-center gap-4">
              <StatusTag s="confirm" />
              <span className="text-[16px] leading-snug text-white/55">No total until scope and budget are agreed.</span>
            </Rise>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3 pt-2">
            {COMMERCIAL.lines.map((l, i) => (
              <Rise key={l} d={0.3 + i * 0.05} y={12} className="flex items-center gap-4 rounded-[16px] border border-white/10 bg-night px-6 py-[30px]">
                <span className="w-8 text-[15px] font-semibold tabular-nums text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[20px] text-white">{l}</span>
                <span className="text-[14px] tabular-nums text-white/30">₦ —</span>
              </Rise>
            ))}
          </div>
        </div>
      </SceneFrame>
    </div>
  );
}
