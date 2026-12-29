"use client";
import { motion } from "motion/react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame } from "@/components/ui";
import { MEASUREMENT } from "@/content/copy";
import { numOf } from "@/content/deck";

export function MeasurementScene() {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1100px 600px at 30% 0%, rgb(47 111 224 / .22), transparent 70%)" }} />
      <SceneFrame>
        <Kicker num={numOf("measurement")}>Measurement & customer experience</Kicker>
        <Headline text={"We don’t just measure attention.\nWe measure *adoption.*"} d={0.1} className="display mt-6 text-[68px] text-white" />

        <div className="mt-12 flex gap-10">
          {/* KPI journey */}
          <div className="flex-1">
            <div className="grid grid-cols-6 gap-3">
              {MEASUREMENT.tiers.map((t, i) => (
                <motion.div
                  key={t.name}
                  className="relative flex h-[370px] flex-col rounded-[20px] border border-white/10 p-5"
                  style={{ background: `linear-gradient(180deg, rgb(47 111 224 / ${0.08 + i * 0.05}), rgb(10 18 48 / .6))` }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.12, ease: EASE }}
                >
                  <p className="text-[13px] font-semibold tabular-nums text-cyan">0{i + 1}</p>
                  <p className="mt-1 text-[21px] font-semibold leading-tight text-white">{t.name}</p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {t.kpis.map((k) => (
                      <li key={k} className="text-[15px] leading-snug text-white/70">
                        {k}
                      </li>
                    ))}
                  </ul>
                  {/* metric slot: never invented */}
                  <div className="mt-auto rounded-xl border border-dashed border-white/15 px-3 py-2">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">Baseline</p>
                    <p className="text-[15px] font-semibold text-white/45">To be agreed</p>
                  </div>
                  {i < 5 && <Icon name="arrow" size={16} className="absolute -right-[13px] top-[44px] z-10 text-cyan/70" />}
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-4 gap-3">
              {MEASUREMENT.reporting.map((r, i) => (
                <Rise key={r.when} d={1.4 + i * 0.1} className="rounded-[16px] bg-white/[.04] px-5 py-4">
                  <p className="text-[15px] font-semibold uppercase tracking-[0.12em] text-cyan">{r.when}</p>
                  <p className="mt-1 text-[16px] leading-snug text-white/75">{r.what}</p>
                </Rise>
              ))}
            </div>
            <Rise d={1.9} className="mt-5 flex flex-wrap items-center gap-2 text-[14px]">
              <span className="mr-2 font-semibold uppercase tracking-[0.12em] text-white/45">Experiential also measures</span>
              {MEASUREMENT.experiential.map((e) => (
                <span key={e} className="rounded-full border border-white/15 px-3 py-[3px] text-white/70">
                  {e}
                </span>
              ))}
            </Rise>
          </div>

          {/* Readiness */}
          <Rise d={1.1} className="w-[400px] shrink-0 rounded-[24px] border border-gold/30 bg-gold/[.06] p-7">
            <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-gold">Before we scale</p>
            <p className="display mt-2 text-[32px] leading-[1.05] text-white">Product readiness check</p>
            <ul className="mt-5 flex flex-col gap-[10px]">
              {MEASUREMENT.readiness.map((r, i) => (
                <motion.li key={r} className="flex items-center gap-3 text-[18px] text-white/90" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.08 }}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-gold/60 text-gold">
                    <Icon name="check" size={14} />
                  </span>
                  {r}
                </motion.li>
              ))}
            </ul>
            <p className="mt-5 border-t border-gold/30 pt-4 text-[15px] font-semibold uppercase leading-snug tracking-[0.08em] text-gold">Never scale acquisition faster than the product can support.</p>
          </Rise>
        </div>
      </SceneFrame>
    </div>
  );
}
