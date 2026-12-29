"use client";
import { motion } from "motion/react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame, StatusTag } from "@/components/ui";
import { DEPLOYMENT } from "@/content/copy";
import NG from "@/content/nigeria.json";
import { numOf } from "@/content/deck";

function Donut() {
  const R = 190;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="relative h-[460px] w-[460px]">
      <svg viewBox="0 0 460 460" className="absolute inset-0 -rotate-90">
        <circle cx="230" cy="230" r={R} fill="none" stroke="rgb(255 255 255 / .06)" strokeWidth="46" />
        {DEPLOYMENT.split.map((s, i) => {
          const len = (s.pct / 100) * C;
          const off = acc;
          acc += len;
          return (
            <motion.circle
              key={s.label}
              cx="230"
              cy="230"
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth="46"
              strokeDasharray={`${len - 6} ${C}`}
              strokeDashoffset={-off}
              initial={{ opacity: 0, strokeDasharray: `0 ${C}` }}
              animate={{ opacity: 1, strokeDasharray: `${len - 6} ${C}` }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.35, ease: EASE }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="kicker text-[12px] text-white/50">Initial planning split</p>
          <p className="display mt-2 text-[44px] leading-none text-white">
            30 · 60 · 10
          </p>
          <p className="mt-2 text-[15px] text-white/50">digital · physical · direct</p>
        </div>
      </div>
    </div>
  );
}

export function DeploymentScene() {
  const cityList = DEPLOYMENT.cities;
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(900px 700px at 25% 60%, rgb(31 63 148 / .35), transparent 70%)" }} />
      <SceneFrame>
        <Kicker num={numOf("deployment")}>Resource & channel deployment</Kicker>
        <Headline text={"The right channels. The right people.\nThe right *places.*"} d={0.1} className="display mt-6 text-[68px] text-white" />

        <div className="mt-12 flex gap-14">
          <Rise d={0.4}>
            <Donut />
          </Rise>
          <div className="flex w-[520px] flex-col justify-center gap-7">
            {DEPLOYMENT.split.map((s, i) => (
              <Rise key={s.label} d={0.9 + i * 0.3} className="flex gap-5">
                <span className="display w-[110px] shrink-0 text-[54px] leading-none" style={{ color: s.color }}>
                  {s.pct}%
                </span>
                <div>
                  <p className="text-[22px] font-semibold text-white">{s.label}</p>
                  <p className="mt-1 text-[16px] leading-snug text-white/60">{s.body}</p>
                </div>
              </Rise>
            ))}
          </div>

          {/* Map */}
          <Rise d={1.2} className="relative flex-1">
            <svg viewBox={`-20 -20 ${NG.W + 40} ${NG.H + 40}`} className="h-[400px] w-full">
              <motion.path
                d={NG.d}
                fill="rgb(31 63 148 / .25)"
                stroke="rgb(179 228 238 / .5)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.2, ease: EASE }}
              />
              {cityList.map((c, i) => {
                const [x, y] = NG.cities[c.name as keyof typeof NG.cities];
                return (
                  <g key={c.name}>
                    <motion.circle cx={x} cy={y} r="26" fill="rgb(94 196 220 / .2)" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ delay: 2 + i * 0.3, duration: 1 }} style={{ transformOrigin: `${x}px ${y}px` }} />
                    <motion.circle cx={x} cy={y} r="8" fill="var(--color-cyan)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 + i * 0.3 }} style={{ transformOrigin: `${x}px ${y}px` }} />
                    <motion.text
                      x={x + (c.name === "Lagos" ? -14 : 18)}
                      y={y + (c.name === "Port Harcourt" ? 4 : -16)}
                      fill="#fff"
                      fontSize="24"
                      fontWeight="700"
                      textAnchor={c.name === "Lagos" ? "start" : "start"}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.2 + i * 0.3 }}
                    >
                      {c.name}
                    </motion.text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {cityList.map((c) => (
                <div key={c.name} className="border-t border-white/15 pt-3">
                  <p className="flex items-center gap-2 text-[17px] font-semibold text-white">
                    <Icon name="pin" size={16} className="text-cyan" /> {c.name}
                  </p>
                  <p className="mt-1 text-[14px] leading-snug text-white/55">{c.body}</p>
                </div>
              ))}
            </div>
          </Rise>
        </div>

        <Rise d={2.2} className="absolute bottom-[104px] left-[120px] right-[120px] flex items-center gap-4 rounded-[16px] border border-gold/30 bg-gold/[.07] px-6 py-4 text-[16px]">
          <StatusTag s="proposed" />
          <span className="text-white/75">Planning assumption. To validate:</span>
          <span className="text-white">{DEPLOYMENT.validate.join(" · ")}</span>
        </Rise>
      </SceneFrame>
    </div>
  );
}
