"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE, Headline, Icon, Kicker, Rise, SceneFrame } from "@/components/ui";
import { EXPERIENTIAL } from "@/content/copy";
import { KitArt } from "./KitArt";
import { numOf } from "@/content/deck";

export function ExperientialScene() {
  const [open, setOpen] = useState<number | null>(null);
  const a = open === null ? null : EXPERIENTIAL.activations[open];

  return (
    <div className="absolute inset-0 bg-ink">
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("experiential")}>Experiential · {EXPERIENTIAL.title}</Kicker>
            <Headline text="Bring KeyMobile closer to the *people.*" d={0.1} className="display mt-6 whitespace-nowrap text-[64px] text-white" />
          </div>
          <Rise d={0.6} className="mb-2 flex w-[560px] items-center gap-3 rounded-[16px] border border-coral/50 bg-coral/10 px-5 py-3 text-[16px] font-semibold leading-snug text-coral">
            <Icon name="shield" size={20} /> {EXPERIENTIAL.rule}
          </Rise>
        </div>

        <div className="absolute bottom-[170px] left-[120px] right-[120px] top-[262px] grid grid-cols-3 grid-rows-2 gap-5">
          {EXPERIENTIAL.activations.map((x, i) => (
            <motion.button
              key={x.n}
              onClick={() => setOpen(i)}
              className="group relative overflow-hidden rounded-[24px] text-left outline-none ring-cyan/60 focus-visible:ring-2"
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.1, ease: EASE }}
            >
              <div className="absolute inset-0 bg-cover transition-transform duration-[1.2s] group-hover:scale-105" style={{ backgroundImage: `url(${x.img})`, backgroundPosition: x.pos, filter: "saturate(.75)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgb(5 10 28 / .92) 25%, rgb(5 10 28 / .35) 70%, rgb(5 10 28 / .2))" }} />
              <KitArt kind={x.kit} className="absolute bottom-4 right-4 w-[230px] drop-shadow-[0_20px_30px_rgba(0,0,0,.6)]" />
              <div className="absolute left-7 top-6 w-[290px]">
                <p className="text-[15px] font-semibold tabular-nums text-cyan">{x.n}</p>
                <p className="display mt-1 text-[30px] leading-[1.02] text-white">{x.name}</p>
                <p className="mt-2 text-[16px] leading-snug text-white/65">{x.where}</p>
              </div>
              <span className="absolute bottom-6 left-7 flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.12em] text-white/60 group-hover:text-cyan">
                Open plan <Icon name="arrow" size={16} />
              </span>
            </motion.button>
          ))}
        </div>

        <Rise d={1.3} className="absolute bottom-[104px] left-[120px] right-[120px] flex items-center gap-3 text-[15px]">
          <span className="mr-2 font-semibold uppercase tracking-[0.14em] text-white/45">Plus</span>
          {EXPERIENTIAL.extras.map((e) => (
            <span key={e} className="whitespace-nowrap rounded-full border border-white/15 px-3 py-1 text-[14px] text-white/75">
              {e}
            </span>
          ))}
          
        </Rise>
      </SceneFrame>

      <AnimatePresence>
        {a && (
          <motion.div className="absolute inset-0 z-30 flex bg-ink/70 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              className="m-auto flex h-[760px] w-[1560px] overflow-hidden rounded-[30px] border border-white/10 bg-night"
              initial={{ y: 40, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-[860px] shrink-0">
                <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${a.img})`, backgroundPosition: a.pos }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgb(10 18 48 / .9), transparent 55%)" }} />
                <KitArt kind={a.kit} className="absolute bottom-8 left-8 w-[460px] drop-shadow-[0_30px_40px_rgba(0,0,0,.6)]" />
                <span className="absolute bottom-8 right-8 rounded-full bg-black/50 px-3 py-1 text-[13px] text-white/70">Concept elevation · indicative</span>
              </div>
              <div className="flex flex-1 flex-col p-14">
                <p className="text-[16px] font-semibold text-cyan">Activation {a.n}</p>
                <h3 className="display mt-2 text-[52px] leading-[1] text-white">{a.name}</h3>
                <p className="mt-4 text-[21px] text-white/65">{a.where}</p>
                <ul className="mt-8 flex flex-col gap-3">
                  {a.items.map((it) => (
                    <li key={it} className="flex items-center gap-4 text-[22px] text-white">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan/15 text-cyan">
                        <Icon name="check" size={18} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto rounded-xl border border-coral/40 bg-coral/10 px-5 py-3 text-[17px] text-coral">{EXPERIENTIAL.rule}</p>
                <button onClick={() => setOpen(null)} className="mt-4 self-start text-[16px] text-white/50 hover:text-white">
                  Close ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
