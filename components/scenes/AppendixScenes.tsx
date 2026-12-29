"use client";
import { useState } from "react";
import { BeazynLogo, KeyMobileLogo, Rise, StatusTag } from "@/components/ui";
import { AGENCY, DELIVERY_ROLES, EXECUTIONS, FILM, OPERATING_RHYTHM, PROJECTS, TEAM, type Project } from "@/content/copy";
import * as A from "@/content/appendix";
import { Avatar, CaseDetail } from "./AgencyScene";

/** Shared layout for reference pages: readable, scrollable, consistent. */
function Page({ num, title, lead, children, light = false }: { num: string; title: string; lead?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`absolute inset-0 ${light ? "bg-paper text-ink" : "bg-ink text-white"}`}>
      <div className="no-scrollbar absolute inset-0 overflow-y-auto px-[120px] pb-[130px] pt-[80px]">
        <Rise d={0} y={10} className={`kicker flex items-center gap-4 text-[14px] ${light ? "text-bz-magenta" : "text-cyan"}`}>
          <span className={light ? "text-ink/40" : "text-white/40"}>Appendix {num}</span>
          <span className="h-px w-10 bg-current opacity-60" />
          Reference
        </Rise>
        <Rise d={0.05} className="display mt-5 text-[64px]">
          {title}
        </Rise>
        {lead && (
          <Rise d={0.1} className={`mt-4 max-w-[1100px] text-[21px] leading-snug ${light ? "text-ink/65" : "text-white/65"}`}>
            {lead}
          </Rise>
        )}
        <Rise d={0.15} className="mt-10">
          {children}
        </Rise>
      </div>
    </div>
  );
}

const card = "rounded-[18px] border border-white/10 bg-white/[.03] p-6";
const th = "text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45";

export function ProfileAppendix() {
  return (
    <Page num="A1" title="Agency profile" light>
      <div className="grid grid-cols-[1.2fr_1fr] gap-16">
        <div>
          <BeazynLogo variant="color" height={64} />
          {A.PROFILE.intro.map((p) => (
            <p key={p} className="mt-6 text-[22px] leading-[1.5] text-ink/80">
              {p}
            </p>
          ))}
          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <p className="kicker text-[13px] text-bz-magenta">Vision</p>
              <p className="mt-2 text-[18px] leading-snug">{A.PROFILE.vision}</p>
            </div>
            <div>
              <p className="kicker text-[13px] text-bz-magenta">Mission</p>
              <p className="mt-2 text-[18px] leading-snug">{A.PROFILE.mission}</p>
            </div>
          </div>
        </div>
        <div>
          <p className="kicker text-[13px] text-ink/50">Values</p>
          {A.PROFILE.values.map(([t, b]) => (
            <div key={t} className="mt-4 border-t border-ink/15 pt-3">
              <p className="text-[19px] font-semibold">{t}</p>
              <p className="text-[16px] text-ink/60">{b}</p>
            </div>
          ))}
          <p className="kicker mt-10 text-[13px] text-ink/50">How we deliver</p>
          <div className="mt-2 grid grid-cols-2 gap-x-6">
            {A.PROFILE.process.map(([t, b]) => (
              <div key={t} className="mt-3 border-t border-ink/15 pt-2">
                <p className="text-[16px] font-semibold">{t}</p>
                <p className="text-[14px] leading-snug text-ink/60">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-6 gap-4">
        {AGENCY.capabilities.map((c) => (
          <div key={c.name} className="rounded-[14px] bg-sand/60 p-4">
            <p className="text-[16px] font-semibold">{c.name}</p>
            <p className="mt-1 text-[13px] leading-snug text-ink/60">{c.body}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}

export function PortfolioAppendix() {
  const [open, setOpen] = useState<Project | null>(null);
  const cats = [...new Set(PROJECTS.map((p) => p.category))];
  return (
    <>
      <Page num="A2" title="Detailed portfolio" lead="Genuine Beazyn projects, plus product work led by members of the KeyMobile team (credited by name). Click any project for challenge, approach, delivery and results." light>
        {cats.map((c) => (
          <div key={c} className="mb-10">
            <p className="kicker mb-4 text-[13px] text-bz-magenta">{c}</p>
            <div className="grid grid-cols-4 gap-5">
              {PROJECTS.filter((p) => p.category === c).map((p) => (
                <button key={p.id} onClick={() => setOpen(p)} className="group overflow-hidden rounded-[18px] bg-white text-left shadow-sm">
                  <div className="relative h-[200px] bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <p className="text-[14px] font-semibold text-ink/50">{p.client}</p>
                    <p className="mt-1 text-[18px] font-semibold leading-tight">{p.title}</p>
                    {p.partner && <p className="mt-2 text-[12px] text-ink/40">With {p.partner}</p>}
                    {p.credit && <p className="mt-2 text-[12px] text-ink/40">Led by {p.credit.split(" · ")[0]}</p>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </Page>
      <CaseDetail p={open} onClose={() => setOpen(null)} />
    </>
  );
}

export function AudienceAppendix() {
  return (
    <Page num="A3" title="Full audience segmentation" lead="Audiences follow section 4 of the Keystone brief. Motivations and barriers shape the message and the channel.">
      <div className="overflow-hidden rounded-[18px] border border-white/10">
        <div className="grid grid-cols-[130px_1.2fr_1.3fr_1.2fr_1.5fr] gap-6 bg-white/[.05] px-6 py-4">
          {["Tier", "Audience", "Motivation", "Barrier", "Message"].map((h) => (
            <span key={h} className={th}>
              {h}
            </span>
          ))}
        </div>
        {A.AUDIENCE_FULL.map((r) => (
          <div key={r.who} className="grid grid-cols-[130px_1.2fr_1.3fr_1.2fr_1.5fr] gap-6 border-t border-white/8 px-6 py-4 text-[17px]">
            <span className={r.tier === "Primary" ? "text-cyan" : r.tier === "Secondary" ? "text-ice" : "text-gold"}>{r.tier}</span>
            <span className="font-semibold">{r.who}</span>
            <span className="text-white/70">{r.motivation}</span>
            <span className="text-white/70">{r.barrier}</span>
            <span className="serif text-[19px] text-ice">{r.message}</span>
          </div>
        ))}
      </div>
    </Page>
  );
}

export function ConceptsAppendix() {
  return (
    <Page num="A4" title="Additional creative concepts">
      <p className="kicker mb-5 text-[13px] text-white/50">Distinct creative per segment (as agreed in the 21 Dec team review)</p>
      <div className="grid grid-cols-4 gap-4">
        {A.SEGMENT_CREATIVE.map((s) => (
          <div key={s.seg} className={card}>
            <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-cyan">{s.seg}</p>
            <p className="display mt-3 text-[28px] leading-[1.02]">{s.head}</p>
            <p className="mt-3 text-[16px] text-white/60">{s.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 rounded-[22px] border border-gold/30 bg-gold/[.06] p-8">
        <div className="flex items-center gap-4">
          <p className="kicker text-[13px] text-gold">Alternative route considered</p>
          <StatusTag s="proposed" />
        </div>
        <p className="display mt-4 text-[44px] leading-[1.02]">{A.ALT_ROUTE.name}</p>
        <p className="mt-2 text-[22px] text-ice">{A.ALT_ROUTE.line}</p>
        <div className="mt-6 grid grid-cols-3 gap-8 text-[17px] text-white/75">
          <p>
            <b className="text-white">Mechanic:</b> {A.ALT_ROUTE.mechanic}
          </p>
          <p>
            <b className="text-white">Activation:</b> {A.ALT_ROUTE.activation}
          </p>
          <p>
            <b className="text-white">Our recommendation:</b> {A.ALT_ROUTE.recommendation}
          </p>
        </div>
      </div>
    </Page>
  );
}

export function RadioAppendix() {
  return (
    <Page num="A5" title="Radio scripts · 2 × 45 seconds" lead="Scripts, product claims and app-store references are subject to Keystone approval before recording.">
      <div className="grid grid-cols-2 gap-8">
        {A.RADIO_FULL.map((r) => (
          <div key={r.name} className={card}>
            <p className="display text-[34px]">{r.name}</p>
            <p className="mt-1 text-[15px] uppercase tracking-[0.12em] text-cyan">{r.style}</p>
            <div className="mt-6 flex flex-col gap-3">
              {r.lines.map(([who, line], i) => (
                <div key={i} className="grid grid-cols-[175px_1fr] gap-4 text-[18px] leading-snug">
                  <span className={`font-semibold ${who === "SFX" ? "text-white/40" : who === "VO" ? "text-cyan" : "text-white/80"}`}>{who}</span>
                  <span className={who === "SFX" ? "italic text-white/50" : "text-white/90"}>{line}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[15px] text-white/45">Sign-off uses Keystone’s own tagline from the official logo (“We grow together”). The source draft used “Your bank, your way”, which we could not verify as a Keystone line.</p>
    </Page>
  );
}

export function StoryboardAppendix() {
  return (
    <Page num="A6" title="Full 30-second storyboard" lead="“The Moments That Matter”. 30″ TV and digital, with 15″ and 6″ cut-downs. On-screen CTA: Download or upgrade KeyMobile today. Available on Google Play and the Apple App Store.">
      <div className="grid grid-cols-7 gap-4">
        {FILM.frames.map((f, i) => (
          <div key={i} className="overflow-hidden rounded-[16px] border border-white/10 bg-night">
            <div className="relative h-[150px] bg-deep">
              {"img" in f && f.img && <div className="absolute inset-0 bg-cover" style={{ backgroundImage: `url(${f.img})`, backgroundPosition: f.pos }} />}
              {"app" in f && f.app && <div className="absolute inset-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${f.app[0]})` }} />}
              {"end" in f && f.end && <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-royal to-navy"><KeyMobileLogo size={26} /><span className="serif text-[13px] italic text-ice">The key to every moment that matters.</span></div>}
              <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-[1px] text-[12px] font-semibold tabular-nums">
                {f.t[0]}–{f.t[1]}s
              </span>
            </div>
            <div className="p-4 text-[14px] leading-snug">
              <p className="font-semibold text-white">{f.scene}</p>
              <p className="mt-2 text-white/55">
                <b className="text-white/75">Camera:</b> {f.camera}
              </p>
              <p className="serif mt-2 text-[16px] text-ice">“{f.vo}”</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[15px] text-white/45">Creative rules from the brief: begin with life moments; security as protection, never friction; warm, optimistic tone; a clear CTA.</p>
    </Page>
  );
}

export function OutdoorAppendix() {
  return (
    <Page num="A7" title="Billboard & outdoor strategy">
      <div className="grid grid-cols-3 gap-5">
        {EXECUTIONS.outdoor.map((o, i) => (
          <div key={o.name} className={card}>
            <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-cyan">
              Execution 0{i + 1} · {o.name}
            </p>
            <p className="display mt-3 text-[34px] leading-[1]">{o.head}</p>
            <p className="mt-3 text-[17px] text-white/65">{o.sub}</p>
            <p className="mt-3 text-[15px] font-semibold text-ice">CTA: {o.cta}</p>
            <p className="mt-1 text-[14px] text-white/45">{o.where}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-[1fr_1.4fr] gap-10">
        <div>
          <p className="kicker text-[13px] text-white/50">Design rules</p>
          {A.OUTDOOR_FULL.rules.map((r) => (
            <p key={r} className="mt-3 border-t border-white/10 pt-3 text-[18px]">
              {r}
            </p>
          ))}
        </div>
        <div>
          <p className="kicker text-[13px] text-white/50">Formats & placement (proposed)</p>
          {A.OUTDOOR_FULL.formats.map(([f, w]) => (
            <div key={f} className="mt-3 grid grid-cols-[280px_1fr] gap-4 border-t border-white/10 pt-3 text-[17px]">
              <span className="font-semibold">{f}</span>
              <span className="text-white/65">{w}</span>
            </div>
          ))}
          <p className="mt-6 rounded-[14px] border border-coral/40 bg-coral/[.08] px-5 py-3 text-[16px] text-coral">{A.OUTDOOR_FULL.risk}</p>
        </div>
      </div>
    </Page>
  );
}

export function DigitalAppendix() {
  return (
    <Page num="A8" title="Detailed digital acquisition plan" lead="App-install campaigns are optimised towards activation (registration and first transaction) where measurement integration allows, not towards downloads alone.">
      <div className="grid grid-cols-2 gap-10">
        <div>
          <p className="kicker text-[13px] text-white/50">Paid media</p>
          {A.DIGITAL_FULL.paid.map(([n, d]) => (
            <div key={n} className="mt-3 grid grid-cols-[150px_1fr] gap-4 border-t border-white/10 pt-3 text-[17px]">
              <span className="font-semibold text-cyan">{n}</span>
              <span className="text-white/75">{d}</span>
            </div>
          ))}
          <p className="kicker mt-10 text-[13px] text-white/50">Creators</p>
          {A.DIGITAL_FULL.creators.map(([n, d]) => (
            <div key={n} className="mt-3 grid grid-cols-[260px_1fr] gap-4 border-t border-white/10 pt-3 text-[17px]">
              <span className="font-semibold">{n}</span>
              <span className="text-white/75">{d}</span>
            </div>
          ))}
          <p className="mt-4 text-[15px] text-white/55">{A.DIGITAL_FULL.rules.join(" · ")}</p>
        </div>
        <div>
          <p className="kicker text-[13px] text-white/50">High-intent search themes</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {A.DIGITAL_FULL.search.map((s) => (
              <span key={s} className="rounded-full border border-cyan/30 px-4 py-[6px] text-[16px] text-ice">
                {s}
              </span>
            ))}
          </div>
          <p className="kicker mt-10 text-[13px] text-white/50">A/B testing programme</p>
          <div className="mt-2 grid grid-cols-2 gap-x-6">
            {A.DIGITAL_FULL.tests.map((t) => (
              <p key={t} className="mt-3 border-t border-white/10 pt-3 text-[17px]">
                {t}
              </p>
            ))}
          </div>
          <p className="mt-6 text-[16px] text-gold">Budget moves towards campaigns producing activated and retained users.</p>
        </div>
      </div>
      <p className="kicker mt-14 text-[13px] text-white/50">Two growth journeys: the message, CTA and onboarding route follow the customer’s relationship with Keystone</p>
      <div className="mt-5 grid grid-cols-2 gap-6">
        {A.JOURNEYS.map((j) => (
          <div key={j.name} className={card}>
            <p className="text-[20px] font-semibold">{j.name}</p>
            <ol className="mt-4 flex flex-col gap-3">
              {j.steps.map((st, i) => (
                <li key={st} className="flex gap-4 text-[17px] leading-snug text-white/80">
                  <span className="w-6 shrink-0 font-semibold tabular-nums text-cyan">{i + 1}</span>
                  {st}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[15px] text-white/50">Both journeys depend on confirmed product availability, customer eligibility, approved data access and compliant communications.</p>
    </Page>
  );
}

export function RolloutAppendix() {
  return (
    <Page num="A9" title="Full rollout plan" lead="Final dates follow Keystone’s confirmed public release of the upgraded app (February 2027 anticipated).">
      <div className="grid grid-cols-4 gap-5">
        {A.ROLLOUT_FULL.map((p) => (
          <div key={p.phase} className={card}>
            <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-cyan">{p.weeks}</p>
            <p className="display mt-2 text-[30px] leading-[1.02]">{p.phase}</p>
            <ul className="mt-5 flex flex-col gap-3">
              {p.items.map((i) => (
                <li key={i} className="flex gap-3 text-[17px] leading-snug text-white/80">
                  <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-cyan" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Page>
  );
}

export function MeasurementAppendix() {
  return (
    <Page num="A10" title="Measurement framework & stack">
      <div className="grid grid-cols-2 gap-12">
        <div>
          <p className="kicker text-[13px] text-white/50">Priority KPIs</p>
          {A.KPI_DEFS.map(([k, d]) => (
            <div key={k} className="mt-3 grid grid-cols-[260px_1fr] gap-4 border-t border-white/10 pt-3 text-[17px]">
              <span className="font-semibold text-cyan">{k}</span>
              <span className="text-white/75">{d}</span>
            </div>
          ))}
          <p className="mt-6 text-[15px] text-white/50">Targets are set once Keystone shares current download, MAU and transaction baselines. None are assumed here.</p>
        </div>
        <div>
          <p className="kicker text-[13px] text-white/50">Measurement technology (subject to the bank’s existing stack)</p>
          {A.STACK.map((s) => (
            <p key={s} className="mt-3 border-t border-white/10 pt-3 text-[17px]">
              {s}
            </p>
          ))}
        </div>
      </div>
      <p className="kicker mt-14 text-[13px] text-white/50">Optimisation and governance: test, learn, reallocate, protect the customer experience</p>
      <div className="mt-5 grid grid-cols-3 gap-6">
        {A.OPTIMISE.map((o) => (
          <div key={o.step} className={card}>
            <p className="display text-[30px] text-cyan">{o.step}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {o.items.map((i) => (
                <li key={i} className="flex gap-3 text-[17px] leading-snug text-white/80">
                  <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-cyan" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[16px] text-white/60"><span className="font-semibold text-gold">Governance controls: </span>{A.GOVERNANCE.join(" · ")}.</p>
    </Page>
  );
}

export function TeamAppendix() {
  return (
    <Page num="A11" title="Proposed account team" lead="The people who will work on the Keystone Bank business, the role each will own, and the experience they bring to it.">
      <div className="grid grid-cols-5 gap-5">
        {TEAM.map((t) => (
          <div key={t.name} className={`${card} flex flex-col`}>
            <Avatar t={t} size={128} dark />
            <p className="mt-5 text-[21px] font-semibold leading-tight">{t.name}</p>
            {t.title && <p className="mt-1 text-[14px] text-white/50">{t.title}</p>}
            <p className="mt-3 text-[15px] font-semibold leading-snug text-cyan">{t.account}</p>
            {t.credential ? (
              <p className="mt-3 border-t border-white/10 pt-3 text-[15px] leading-relaxed text-white/75">{t.credential}</p>
            ) : (
              <p className="mt-3 border-t border-white/10 pt-3 text-[15px] italic text-white/45">Role and credentials to follow.</p>
            )}
            {t.source && <p className="mt-auto pt-4 text-[12px] text-white/35">Source: {t.source}</p>}
          </div>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-[1fr_380px] gap-10">
        <div>
          <p className="kicker text-[13px] text-white/50">Delivery structure</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {DELIVERY_ROLES.map((r) => (
              <div key={r.role} className="rounded-[14px] border border-white/10 px-5 py-3">
                <p className="text-[16px]">{r.role}</p>
                <p className={`mt-1 text-[13px] ${r.owner ? "text-cyan" : "font-semibold uppercase tracking-[0.1em] text-coral/80"}`}>{r.owner ?? "Owner TBC"}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="kicker text-[13px] text-white/50">Operating rhythm</p>
          <ul className="mt-4 space-y-3 text-[17px] text-white/80">
            {OPERATING_RHYTHM.map((o) => (
              <li key={o} className="flex items-center gap-3"><span className="h-[6px] w-[6px] rounded-full bg-cyan" />{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </Page>
  );
}

export function SourcesAppendix() {
  const col = (title: string, items: string[], cls: string) => (
    <div className={card}>
      <p className={`kicker text-[13px] ${cls}`}>{title}</p>
      {items.map((i) => (
        <p key={i} className="mt-3 text-[16px] leading-snug text-white/80">
          {i}
        </p>
      ))}
    </div>
  );
  return (
    <Page num="A12" title="Sources, verification & credits">
      <div className="overflow-hidden rounded-[18px] border border-white/10">
        {A.SOURCES.map((s) => (
          <div key={s.name} className="grid grid-cols-[1.3fr_170px_2fr] gap-6 border-b border-white/8 px-6 py-3 text-[16px]">
            <span className="font-semibold">{s.name}</span>
            <span className={s.status === "Reviewed" ? "text-cyan" : "text-coral"}>{s.status}</span>
            <span className="text-white/65">{s.note}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-4 gap-5">
        {col("Verified · in the brief", A.VERIFY.verified, "text-cyan")}
        {col("Seen in the app design", A.VERIFY.design, "text-ice")}
        {col("To confirm with Keystone", A.VERIFY.confirm, "text-coral")}
        {col("Integrity", A.VERIFY.never, "text-gold")}
      </div>
      <p className="mt-6 text-[14px] text-white/45">Photography: Pexels (free licence), photo IDs listed in assets-src/photos/PEXELS_IDS.txt. Portfolio and team images: Beazyn. Keystone logo: Wikimedia Commons. App screens: KeyMobile design PDF supplied by the team.</p>
    </Page>
  );
}
