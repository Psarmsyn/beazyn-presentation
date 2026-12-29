"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, Headline, Icon, KeyMark, Kicker, Phone, Rise, SceneFrame, StoreBadges } from "@/components/ui";
import { APP, GROWTH, IMG } from "@/content/copy";
import { numOf } from "@/content/deck";

const WIDTHS = [100, 95, 90, 85, 80];

/** A customer moving from an ad, to the store, to first use, to coming back. */
function Journey() {
  const steps = ["See the ad", "Get the app", "First use", "Come back"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % steps.length), 2600);
    return () => clearInterval(id);
  }, [steps.length]);
  return (
    <div className="flex h-full flex-col items-center">
      <div className="relative h-[490px] w-[226px]">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5, ease: EASE }}>
            {i === 0 && (
              <div className="relative h-full overflow-hidden rounded-[38px] bg-black p-[8px] ring-1 ring-white/15">
                <div className="relative h-full overflow-hidden rounded-[31px]">
                  <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${IMG.shopping})`, backgroundPosition: "55% 35%" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgb(5 10 28 / .95))" }} />
                  <p className="display absolute inset-x-4 bottom-[70px] text-[28px] leading-[.95] text-white">Life doesn’t pause for payments.</p>
                  <div className="absolute inset-x-4 bottom-5 rounded-md bg-cyan py-2 text-center text-[12px] font-semibold text-ink">Discover KeyMobile ›</div>
                </div>
              </div>
            )}
            {i === 1 && (
              <div className="flex h-full flex-col items-center justify-center gap-5 rounded-[38px] bg-white p-6 text-ink ring-1 ring-white/15">
                <span className="grid h-[86px] w-[86px] place-items-center rounded-[22px] bg-navy shadow-lg">
                  <KeyMark height={50} />
                </span>
                <p className="text-[22px] font-bold">KeyMobile</p>
                <p className="-mt-4 text-[13px] text-ink/60">Keystone Bank Limited</p>
                <span className="rounded-full bg-blue px-8 py-2 text-[14px] font-semibold text-white">Get · Update</span>
                <div className="flex items-center gap-2 text-[12px] text-ink/50">
                  <Icon name="qr" size={16} /> via QR code or deep link
                </div>
              </div>
            )}
            {i === 2 && <Phone src={APP.home} width={226} />}
            {i === 3 && <Phone src={APP.lifestyle} width={226} />}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex gap-2">
        {steps.map((s, k) => (
          <span key={s} className={`rounded-full px-3 py-1 text-[14px] font-semibold transition-colors ${k === i ? "bg-cyan text-ink" : "bg-white/8 text-white/50"}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export function GrowthScene() {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(900px 700px at 80% 50%, rgb(47 111 224 / .22), transparent 70%)" }} />
      <SceneFrame>
        <Kicker num={numOf("growth")}>Digital growth engine</Kicker>
        <Headline text="From discovery to *daily* habit." d={0.1} className="display mt-6 text-[76px] text-white" />

        <div className="mt-10 flex gap-16">
          {/* Funnel */}
          <div className="flex w-[1000px] flex-col gap-3">
            {GROWTH.funnel.map((f, i) => (
              <motion.div
                key={f.stage}
                className="relative flex h-[78px] items-center gap-6 overflow-hidden rounded-[16px] px-7"
                style={{ background: `linear-gradient(90deg, rgb(47 111 224 / ${0.5 - i * 0.06}), rgb(94 196 220 / ${0.12 + i * 0.05}))` }}
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: `${WIDTHS[i]}%`, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 + i * 0.2, ease: EASE }}
              >
                <span className="text-[15px] font-semibold tabular-nums text-white/50">{f.n}</span>
                <span className="display w-[230px] shrink-0 text-[32px] text-white">{f.stage}</span>
                <span className="text-[17px] leading-tight text-white/80">{f.channels}</span>
              </motion.div>
            ))}
            <Rise d={1.7} className="mt-3 flex items-center gap-3 rounded-[16px] border border-gold/40 bg-gold/10 px-6 py-4 text-[20px] font-medium text-gold">
              <Icon name="key" size={22} /> {GROWTH.principle}
            </Rise>
          </div>
          {/* The customer's journey */}
          <Rise d={0.8} className="flex-1">
            <Journey />
          </Rise>
        </div>

        <div className="absolute bottom-[104px] left-[120px] right-[120px] grid grid-cols-7 gap-4">
          {GROWTH.channels.map((c, i) => (
            <Rise key={c.name} d={1.9 + i * 0.07} y={12} className="border-t border-white/15 pt-3">
              <p className="text-[18px] font-semibold text-white">{c.name}</p>
              <p className="mt-1 text-[14px] leading-snug text-white/55">{c.role}</p>
            </Rise>
          ))}
          <Rise d={2.4} y={12} className="border-t border-cyan/50 pt-3">
            <p className="text-[18px] font-semibold text-cyan">Direct</p>
            <p className="mt-1 text-[14px] leading-snug text-white/55">{GROWTH.direct}</p>
          </Rise>
        </div>
        <StoreBadges className="absolute right-[120px] top-[110px]" scale={1.2} />
      </SceneFrame>
    </div>
  );
}
