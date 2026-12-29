"use client";
import { motion } from "motion/react";
import { EASE, Headline, Icon, Kicker, Phone, Rise, SceneFrame, StatusTag } from "@/components/ui";
import { WORLD } from "@/content/copy";
import { numOf } from "@/content/deck";

/** Illustrative overlay for the security territory: the approved authentication flow is still to be confirmed. */
export function AuthSheet() {
  return (
    <div className="absolute inset-0 flex items-end bg-ink/45">
      <div className="w-full rounded-t-[18px] bg-white px-4 pb-6 pt-4 text-center text-navy">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-navy/20" />
        <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-full bg-navy text-cyan">
          <Icon name="lock" size={22} />
        </div>
        <p className="text-[12px] font-bold">Confirm it’s you</p>
        <p className="mt-1 text-[9px] leading-tight text-navy/60">Enhanced authentication protects every transfer.</p>
        <div className="mt-3 rounded-lg bg-navy py-[6px] text-[10px] font-semibold text-white">Authenticate</div>
      </div>
    </div>
  );
}

export function CampaignWorldScene() {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1200px 700px at 50% 120%, rgb(31 63 148 / .45), transparent 70%)" }} />
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("campaign-world")}>The Key Moment · our creative system</Kicker>
            <Headline text={"One idea. Multiple ways\nto make it *matter.*"} d={0.1} className="display mt-6 text-[72px] text-white" />
          </div>
          <Rise d={0.7} className="mb-2 w-[520px] text-[21px] leading-snug text-white/60">
            Every execution, the same four beats.
          </Rise>
        </div>

        {/* Four stages with the key travelling through them */}
        <div className="relative mt-12">
          <div className="absolute left-0 right-0 top-[19px] h-px bg-white/15" />
          <motion.div
            className="absolute top-[3px] z-10 grid h-[34px] w-[34px] place-items-center rounded-full bg-cyan text-ink shadow-[0_0_30px_rgba(94,196,220,.7)]"
            initial={{ left: "0%" }}
            animate={{ left: ["0%", "25%", "50%", "75%", "calc(100% - 34px)"] }}
            transition={{ duration: 4, delay: 0.9, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
          >
            <Icon name="key" size={20} />
          </motion.div>
          <div className="grid grid-cols-4 gap-8 pt-14">
            {WORLD.stages.map((s, i) => (
              <Rise key={s.n} d={0.9 + i * 0.9} y={16}>
                <p className="text-[15px] font-semibold tabular-nums text-cyan">{s.n}</p>
                <p className="display mt-1 text-[38px] text-white">{s.title}</p>
                <p className="mt-1 text-[18px] text-white/60">{s.body}</p>
              </Rise>
            ))}
          </div>
        </div>

        {/* Four product territories with real KeyMobile screens */}
        <div className="absolute bottom-[104px] left-[120px] right-[120px] grid grid-cols-4 gap-6">
          {WORLD.territories.map((t, i) => (
            <motion.div
              key={t.title}
              className="relative h-[440px] overflow-hidden rounded-[26px] border border-white/10 bg-night"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6 + i * 0.15, ease: EASE }}
            >
              <div className="absolute inset-0 bg-cover opacity-40" style={{ backgroundImage: `url(${t.img})`, backgroundPosition: "50% 30%", filter: "saturate(.6)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgb(10 18 48 / .2), rgb(10 18 48 / .95) 62%)" }} />
              <div className="absolute left-1/2 top-5 -translate-x-1/2">
                <Phone src={t.screen} width={116}>
                  {"overlay" in t && t.overlay === "auth" ? <AuthSheet /> : null}
                </Phone>
              </div>
              <div className="absolute inset-x-7 bottom-7">
                <StatusTag s={t.status} className="mb-3" />
                <p className="display text-[29px] leading-[1.02] text-white">{t.title}</p>
                <p className="mt-2 text-[16px] leading-snug text-white/65">{t.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SceneFrame>
    </div>
  );
}
