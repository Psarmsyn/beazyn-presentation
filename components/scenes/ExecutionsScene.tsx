"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE, Headline, Icon, KeyMark, KeyMobileLogo, Kicker, Phone, Rise, SceneFrame } from "@/components/ui";
import { APP, EXECUTIONS, IMG } from "@/content/copy";
import { quadTransform } from "@/lib/quad";
import { numOf } from "@/content/deck";

const TABS = ["Social", "Outdoor", "Radio & direct"] as const;
type Tab = (typeof TABS)[number];

// ---------------------------------------------------------------- Social
function Handset({ children, w = 300 }: { children: React.ReactNode; w?: number }) {
  return (
    <div className="relative shrink-0 rounded-[40px] bg-[#0b0f1d] p-[8px] shadow-[0_30px_70px_-20px_rgba(0,0,0,.7),0_0_0_1.5px_rgba(255,255,255,.12)_inset]" style={{ width: w }}>
      <div className="relative overflow-hidden rounded-[33px] bg-black" style={{ aspectRatio: "9 / 19.2" }}>
        {children}
        <div className="absolute left-1/2 top-[8px] h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function ReelPost({ e }: { e: (typeof EXECUTIONS.social)[number] }) {
  return (
    <Handset>
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${e.img})`, backgroundPosition: e.pos }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgb(0 0 0 / .35), transparent 30%, transparent 45%, rgb(5 10 28 / .92))" }} />
      <p className="absolute left-4 top-10 text-[12px] font-semibold text-white">Reels</p>
      <div className="absolute left-4 right-12 top-[30%]">
        <p className="display text-[31px] leading-[.95] text-white drop-shadow-[0_2px_12px_rgb(0_0_0/.6)]">{e.head}</p>
      </div>
      <div className="absolute right-3 top-[52%] flex flex-col items-center gap-4 text-white">
        {["♥", "💬", "↗"].map((s) => (
          <span key={s} className="text-[18px]">
            {s}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-navy">
            <KeyMark height={16} />
          </span>
          <span className="text-[12px] font-semibold text-white">keystonebankng · Sponsored</span>
        </div>
        <p className="text-[11px] leading-snug text-white/85">{e.copy}</p>
        <div className="mt-3 flex items-center justify-between rounded-md bg-cyan px-3 py-2 text-[12px] font-semibold text-ink">
          {e.cta} <span>›</span>
        </div>
      </div>
    </Handset>
  );
}

function CarouselPost({ e }: { e: (typeof EXECUTIONS.social)[number] }) {
  return (
    <Handset>
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-x-0 top-9 flex items-center gap-2 px-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-navy">
          <KeyMark height={16} />
        </span>
        <span className="text-[12px] font-semibold text-ink">keystonebankng</span>
        <span className="ml-auto text-ink">···</span>
      </div>
      <div className="absolute inset-x-0 top-[72px] aspect-square">
        <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${e.img})`, backgroundPosition: e.pos }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgb(20 33 66 / .92), transparent 60%)" }} />
        <p className="display absolute inset-x-4 bottom-10 text-[32px] leading-[.95] text-white">{e.head}</p>
        <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-[1px] text-[10px] text-white">1/4</span>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-[5px] w-[5px] rounded-full ${i === 0 ? "bg-white" : "bg-white/40"}`} />
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 px-3" style={{ top: "calc(72px + 284px + 8px)" }}>
        <div className="flex items-center justify-between rounded-md bg-navy px-3 py-2 text-[12px] font-semibold text-white">
          {e.cta} <span>›</span>
        </div>
        <p className="mt-3 text-[11px] leading-snug text-ink">
          <b>keystonebankng</b> {e.copy}
        </p>
        <p className="mt-2 text-[10px] text-ink/50">#KeyMobile #TheKeyToMore</p>
      </div>
    </Handset>
  );
}

function ShortsPost({ e }: { e: (typeof EXECUTIONS.social)[number] }) {
  return (
    <Handset>
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${e.img})`, backgroundPosition: e.pos }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 35%, rgb(5 10 28 / .95))" }} />
      <div className="absolute right-3 top-[22%] rotate-[6deg]">
        <Phone src={APP.lifestyle} width={110} />
      </div>
      <div className="absolute inset-x-4 bottom-5">
        <p className="display text-[32px] leading-[.95] text-white">{e.head}</p>
        <p className="mt-2 text-[11px] leading-snug text-white/80">{e.copy}</p>
        <div className="mt-3 flex items-center justify-between rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-ink">
          {e.cta} <span>›</span>
        </div>
      </div>
      <p className="absolute left-4 top-10 text-[12px] font-semibold text-white">Shorts</p>
    </Handset>
  );
}

function Social() {
  const posts = [ReelPost, CarouselPost, ShortsPost];
  return (
    <div className="flex h-full items-start justify-between gap-10">
      {EXECUTIONS.social.map((e, i) => {
        const P = posts[i];
        return (
          <motion.div key={e.name} className="flex flex-1 gap-7" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}>
            <P e={e} />
            <div className="pt-4">
              <p className="text-[14px] font-semibold tabular-nums text-cyan">Execution 0{i + 1}</p>
              <p className="display mt-2 text-[30px] leading-[1.02] text-white">{e.name}</p>
              <p className="serif mt-3 text-[24px] leading-tight text-ice">“{e.head}”</p>
              <p className="mt-4 text-[15px] uppercase tracking-[0.12em] text-white/45">{e.format}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- Outdoor
function WrapArt({ o }: { o: (typeof EXECUTIONS.outdoor)[number] }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: "linear-gradient(170deg, #1f3f94, #142142 60%, #0a1230)" }}>
      <div className="absolute inset-x-0 top-0 h-[48%] bg-cover" style={{ backgroundImage: `url(${IMG.embrace})`, backgroundPosition: "50% 30%" }} />
      <div className="absolute inset-x-0 top-[30%] h-[20%]" style={{ background: "linear-gradient(to bottom, transparent, #142142)" }} />
      <div className="absolute inset-x-[7%] top-[52%]">
        <p className="display text-[64px] leading-[.92] text-white">Your life has many moments.</p>
        <p className="display mt-3 text-[64px] leading-[.92] text-cyan">There’s one key.</p>
      </div>
      <div className="absolute inset-x-[7%] bottom-[5%] flex items-center justify-between">
        <KeyMobileLogo size={34} />
        <span className="rounded-full bg-cyan px-5 py-2 text-[20px] font-bold text-ink">{o.cta}</span>
      </div>
    </div>
  );
}

/** The brand-awareness execution placed on a real Lagos building wrap (Bookshop House) in perspective. */
function BuildingWrap() {
  const W = 420;
  const H = 630; // displayed photo size (2:3)
  const pt = (x: number, y: number): [number, number] => [(x / 100) * W, (y / 100) * H];
  const AW = 500;
  const AH = 860;
  const m = quadTransform(AW, AH, [pt(49.9, 10.8), pt(86.2, 24.4), pt(94.8, 63.7), pt(49.9, 56.9)]);
  return (
    <div className="relative overflow-hidden rounded-[20px]" style={{ width: W, height: H }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.billboard} alt="Building wrap in Lagos" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "saturate(.75) contrast(1.05)" }} />
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: AW, height: AH, transform: m }}>
        <WrapArt o={EXECUTIONS.outdoor[0]} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgb(0 0 0 / .18), transparent 40%, rgb(255 255 255 / .06))" }} />
      </div>
    </div>
  );
}

function RoadsideSheet() {
  const o = EXECUTIONS.outdoor[1];
  return (
    <div className="relative h-[630px] w-[560px] overflow-hidden rounded-[20px]">
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${IMG.skyline})`, backgroundPosition: "50% 70%", filter: "saturate(.8)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgb(120 160 200 / .25), transparent 50%)" }} />
      {/* structure */}
      <div className="absolute left-1/2 top-[300px] h-[330px] w-[18px] -translate-x-1/2 bg-gradient-to-r from-[#3a4250] via-[#6b7585] to-[#3a4250]" />
      <div className="absolute left-[30px] right-[30px] top-[70px] rounded-[4px] bg-[#232a36] p-[8px] shadow-[0_30px_50px_rgba(0,0,0,.45)]" style={{ transform: "perspective(900px) rotateY(-12deg)" }}>
        <div className="relative flex h-[225px] overflow-hidden" style={{ background: "#142142" }}>
          <div className="w-[44%] bg-cover" style={{ backgroundImage: `url(${IMG.family})`, backgroundPosition: "30% 35%" }} />
          <div className="flex flex-1 flex-col justify-between p-5">
            <p className="display text-[46px] leading-[.9] text-white">
              School fees?
              <br />
              <span className="text-cyan">Handled.</span>
            </p>
            <p className="text-[12px] leading-tight text-white/80">{o.sub}</p>
            <div className="flex items-center justify-between">
              <KeyMobileLogo size={18} />
              <span className="rounded-full bg-cyan px-3 py-1 text-[12px] font-bold text-ink">{o.cta}</span>
            </div>
          </div>
        </div>
        {/* lamps */}
        <div className="absolute -bottom-[10px] left-[15%] right-[15%] flex justify-between">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[10px] w-[34px] rounded-b bg-[#3a4250]" />
          ))}
        </div>
      </div>
    </div>
  );
}

function DigitalTotem() {
  const o = EXECUTIONS.outdoor[2];
  return (
    <div className="relative h-[630px] w-[420px] overflow-hidden rounded-[20px]">
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${IMG.expo})`, filter: "blur(6px) brightness(.55) saturate(.7)", transform: "scale(1.1)" }} />
      <div className="absolute left-1/2 top-[50px] w-[250px] -translate-x-1/2 rounded-[14px] bg-[#111622] p-[10px] shadow-[0_40px_60px_rgba(0,0,0,.6),0_0_80px_rgba(94,196,220,.25)]">
        <div className="relative h-[440px] overflow-hidden rounded-[6px]" style={{ background: "#142142" }}>
          <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${IMG.traveller})`, backgroundPosition: "60% 20%" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, rgb(20 33 66 / .96) 70%)" }} />
          <p className="display absolute inset-x-4 bottom-[86px] text-[34px] leading-[.92] text-white">
            Your next trip
            <br />
            <span className="text-cyan">has a key.</span>
          </p>
          <p className="absolute inset-x-4 bottom-[50px] text-[11px] leading-tight text-white/80">{o.sub}</p>
          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
            <KeyMobileLogo size={14} />
            <span className="rounded-full bg-cyan px-2 py-[2px] text-[10px] font-bold text-ink">{o.cta}</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 h-[90px] w-[60px] -translate-x-1/2 bg-gradient-to-r from-[#1a1f2b] via-[#2c3442] to-[#1a1f2b]" />
    </div>
  );
}

function Outdoor() {
  const items = [<BuildingWrap key="a" />, <RoadsideSheet key="b" />, <DigitalTotem key="c" />];
  return (
    <div className="flex h-full items-start justify-between gap-8">
      {EXECUTIONS.outdoor.map((o, i) => (
        <motion.div key={o.name} className="flex flex-col" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}>
          {items[i]}
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-[14px] font-semibold text-cyan">0{i + 1}</span>
            <span className="text-[19px] font-semibold text-white">{o.name}</span>
            <span className="text-[15px] text-white/45">· {o.where}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- Radio & direct
function Wave({ seed }: { seed: number }) {
  return (
    <div className="flex h-[70px] items-center gap-[3px]">
      {Array.from({ length: 64 }, (_, i) => {
        const h = 12 + Math.abs(Math.sin(i * 0.55 + seed) * Math.cos(i * 0.17 + seed * 2)) * 58;
        return (
          <motion.span
            key={i}
            className="w-[4px] rounded-full bg-cyan/70"
            initial={{ height: 4 }}
            animate={{ height: [h * 0.5, h, h * 0.7] }}
            transition={{ duration: 1.6, delay: i * 0.015, repeat: Infinity, repeatType: "mirror" }}
          />
        );
      })}
    </div>
  );
}

function RadioDirect() {
  return (
    <div className="flex h-full gap-8">
      {EXECUTIONS.radio.map((r, i) => (
        <motion.div
          key={r.name}
          className="flex w-[560px] flex-col rounded-[24px] border border-white/10 p-8"
          style={{ background: "linear-gradient(160deg, rgb(31 63 148 / .45), rgb(10 18 48 / .8))" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3 text-[15px] font-semibold uppercase tracking-[0.14em] text-cyan">
              <Icon name="radio" size={22} /> Radio 0{i + 1} · {r.len}
            </span>
            <span className="text-[14px] text-white/45">{r.style}</span>
          </div>
          <p className="display mt-5 text-[48px] text-white">{r.name}</p>
          <div className="mt-4">
            <Wave seed={i * 3 + 1} />
          </div>
          <div className="mt-5 flex flex-col gap-2 border-l border-cyan/30 pl-5">
            {r.lines.map((l) => (
              <p key={l} className={`text-[18px] leading-snug ${l.startsWith("SFX") ? "italic text-white/45" : "text-white/85"}`}>
                {l}
              </p>
            ))}
          </div>
          <p className="mt-auto pt-4 text-[15px] text-white/45">Full script: appendix A5.</p>
        </motion.div>
      ))}
      <motion.div className="flex flex-1 items-start gap-6" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.24, ease: EASE }}>
        <Handset w={280}>
          <div className="absolute inset-0 bg-[#e9e3da]" />
          <div className="absolute inset-x-0 top-0 flex items-center gap-2 bg-[#075e54] px-3 pb-2 pt-9 text-white">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-navy">
              <KeyMark height={15} />
            </span>
            <span className="text-[12px] font-semibold">Keystone Bank ✓</span>
          </div>
          <div className="absolute inset-x-3 top-[86px] flex flex-col gap-2 text-[10.5px] leading-snug text-ink">
            <div className="rounded-lg rounded-tl-none bg-white p-2 shadow-sm">
              <div className="mb-2 h-[90px] rounded bg-cover" style={{ backgroundImage: `url(${APP.home})`, backgroundPosition: "50% 12%" }} />
              <b>KeyMobile has been upgraded.</b> Transfers, bills, flights, hotels and more, in one app. Update now from the official app store.
              <div className="mt-2 rounded bg-[#f0f6ff] py-1 text-center font-semibold text-[#1a73e8]">Update KeyMobile</div>
              <div className="mt-1 rounded bg-[#f0f6ff] py-1 text-center font-semibold text-[#1a73e8]">See what’s new</div>
            </div>
            <div className="rounded-lg rounded-tl-none bg-white p-2 shadow-sm">🔒 Keystone Bank will never ask for your PIN, password or OTP.</div>
          </div>
        </Handset>
        <div className="pt-4">
          <p className="text-[14px] font-semibold text-cyan">Direct</p>
          <p className="display mt-2 text-[30px] leading-[1.02] text-white">WhatsApp & CRM</p>
          <p className="mt-3 text-[17px] leading-snug text-white/65">Consent-based updates, demos and security tips.</p>
        </div>
      </motion.div>
    </div>
  );
}

export function ExecutionsScene() {
  const [tab, setTab] = useState<Tab>("Social");
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0" style={{ background: "radial-gradient(1200px 600px at 50% 110%, rgb(31 63 148 / .4), transparent 70%)" }} />
      <SceneFrame>
        <div className="flex items-end justify-between">
          <div>
            <Kicker num={numOf("executions")}>Campaign executions</Kicker>
            <Headline text="One campaign. Many *conversations.*" d={0.1} className="display mt-6 text-[70px] text-white" />
          </div>
          <Rise d={0.4} className="mb-2 flex gap-2 rounded-full border border-white/12 bg-white/[.04] p-[6px]">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-6 py-3 text-[18px] font-semibold transition-colors ${tab === t ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
              >
                {t}
              </button>
            ))}
          </Rise>
        </div>
        <div className="absolute left-[120px] right-[120px] top-[262px] h-[640px]">
          <AnimatePresence mode="wait">
            <motion.div key={tab} className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              {tab === "Social" ? <Social /> : tab === "Outdoor" ? <Outdoor /> : <RadioDirect />}
            </motion.div>
          </AnimatePresence>
        </div>
        <Rise d={0.9} className="absolute bottom-[100px] left-[120px] right-[120px] flex items-center gap-3 text-[15px]">
          <span className="mr-2 font-semibold uppercase tracking-[0.14em] text-white/45">Creative variants for</span>
          {EXECUTIONS.variants.map((v) => (
            <span key={v} className="rounded-full border border-white/15 px-3 py-1 text-white/75">
              {v}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-2 text-gold">
            <Icon name="repeat" size={18} /> A/B tested and iterated on performance
          </span>
        </Rise>
      </SceneFrame>
    </div>
  );
}
