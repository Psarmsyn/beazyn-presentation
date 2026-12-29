"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Key3D } from "@/components/key/Key3D";
import { EASE, Headline, Kicker, Rise } from "@/components/ui";
import { BIG_IDEA, LINE } from "@/content/copy";
import { Atmosphere, KeyholeMoments } from "./OpeningScene";
import { numOf } from "@/content/deck";

/** The unveiling: the key alone, then the keyhole opens on what it unlocks, then the platform lands. */
export function BigIdeaScene() {
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0">
      <Atmosphere tone="deep" />

      <AnimatePresence>
        {intro && (
          <motion.div
            className="absolute inset-0 z-20 grid place-items-center"
            exit={{ opacity: 0, scale: 1.25, filter: "blur(12px)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="absolute inset-0 bg-ink" />
            <div className="absolute inset-[22%] rounded-full bg-royal/40 blur-[120px]" />
            <Key3D className="absolute inset-0" zoom={1.55} yaw={-0.25} pitch={0.15} roll={-0.08} spin={0.4} />
            <motion.p
              className="kicker absolute bottom-[150px] text-ice"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              05 · The big idea
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {!intro && (
        <>
          {/* Right: what the key unlocks */}
          <KeyholeMoments
            moments={BIG_IDEA.keyTo.map((k) => ({ img: k.img, label: k.line, pos: k.pos }))}
            className="left-[1250px] top-[120px] h-[730px] w-[456px]"
            delay={0.1}
            interval={3000}
          />
          <div className="pointer-events-none absolute left-[880px] top-[480px] h-[460px] w-[560px]">
            <Key3D className="absolute inset-0" zoom={0.95} yaw={-0.7} pitch={0.25} roll={-0.5} assemble={false} />
          </div>

          {/* Left: the platform */}
          <div className="absolute left-[120px] top-[96px] w-[1080px]">
            <Kicker num={numOf("big-idea")}>The big idea</Kicker>
            <Headline text={"The key to\nevery *moment*\nthat matters."} d={0.2} stagger={0.07} className="display mt-7 text-[118px] text-white" />
            <Rise d={1.1} className="mt-7 text-[32px] font-semibold text-cyan">
              {LINE}
            </Rise>
            <Rise d={1.3} className="mt-4 w-[760px] text-[21px] leading-[1.45] text-white/70">
              {BIG_IDEA.support}
            </Rise>
          </div>

          {/* Why KEY / why it works */}
          <div className="absolute bottom-[110px] left-[120px] flex w-[1080px] gap-14">
            <Rise d={1.6} className="w-[300px] shrink-0">
              <p className="kicker mb-4 text-[13px] text-white/50">A key means</p>
              <div className="flex flex-wrap gap-2">
                {BIG_IDEA.meanings.map((m) => (
                  <span key={m} className="rounded-full border border-cyan/40 px-3 py-1 text-[16px] font-medium text-ice">
                    {m}
                  </span>
                ))}
              </div>
            </Rise>
            <Rise d={1.8} className="flex-1">
              <p className="kicker mb-4 text-[13px] text-white/50">Why it works</p>
              <ol className="grid grid-cols-2 gap-x-8 gap-y-2 text-[18px] text-white/85">
                {BIG_IDEA.why.map((w, i) => (
                  <li key={w} className="flex gap-3">
                    <span className="tabular-nums text-cyan">0{i + 1}</span>
                    {w}
                  </li>
                ))}
              </ol>
            </Rise>
          </div>
        </>
      )}
    </div>
  );
}
