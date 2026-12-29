"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BeazynLogo, EASE, Headline, Rise } from "@/components/ui";
import { AGENCY, PROJECTS, TEAM, type Project, type TeamMember } from "@/content/copy";
import { numOf } from "@/content/deck";

const FEATURED = ["africred", "providus", "qube", "univacity-web", "univacity-app", "purplepay", "kiosks"];

export function CaseDetail({ p, onClose }: { p: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="absolute inset-0 z-30 flex bg-ink/60 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="m-auto flex h-[860px] w-[1640px] overflow-hidden rounded-[30px] bg-paper text-ink"
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-[860px] shrink-0 bg-sand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col px-12 py-11">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-bz-magenta">{p.category}</p>
              <p className="mt-3 text-[20px] font-semibold text-ink/60">{p.client}</p>
              {p.credit && <p className="mt-1 text-[15px] text-ink/50">Led by {p.credit}, now on the KeyMobile team</p>}
              <h3 className="display mt-2 text-[40px] leading-[1.02]">{p.title}</h3>
              <dl className="mt-7 grid grid-cols-[150px_1fr] gap-x-6 gap-y-3 text-[17px] leading-snug">
                <dt className="font-semibold uppercase tracking-[0.1em] text-ink/45">Challenge</dt>
                <dd>{p.challenge}</dd>
                <dt className="font-semibold uppercase tracking-[0.1em] text-ink/45">Approach</dt>
                <dd>{p.approach}</dd>
                <dt className="font-semibold uppercase tracking-[0.1em] text-ink/45">Delivered</dt>
                <dd>{p.delivered}</dd>
                <dt className="font-semibold uppercase tracking-[0.1em] text-ink/45">Results</dt>
                <dd className={p.result ? "" : "italic text-ink/40"}>{p.result ?? "Verified outcomes to be supplied by Beazyn."}</dd>
                {p.relevance && (
                  <>
                    <dt className="font-semibold uppercase tracking-[0.1em] text-bz-magenta">For KeyMobile</dt>
                    <dd className="font-medium">{p.relevance}</dd>
                  </>
                )}
              </dl>
              {p.source && <p className="mt-6 text-[13px] text-ink/40">Source: {p.source}</p>}
              <button onClick={onClose} className="mt-auto self-start text-[16px] text-ink/50 hover:text-ink">
                Close ✕
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AgencyScene() {
  const [open, setOpen] = useState<Project | null>(null);
  const work = FEATURED.map((id) => PROJECTS.find((p) => p.id === id)!);

  return (
    <div className="absolute inset-0 bg-paper text-ink">
      <div className="beazyn-gradient absolute left-0 top-0 h-[6px] w-full" />
      <div className="absolute inset-0 px-[120px] pb-[110px] pt-[90px]">
        <div className="flex h-full gap-16">
          {/* Left: who we are */}
          <div className="flex w-[600px] shrink-0 flex-col">
            <Rise d={0.1} className="flex items-center gap-5">
              <BeazynLogo variant="color" height={58} />
              <span className="kicker text-[13px] text-ink/45">{numOf("agency")} · Why Beazyn</span>
            </Rise>
            <Headline text={"Strategy. Creativity.\nTechnology. *Execution.*"} d={0.2} className="display mt-9 text-[62px] text-ink" />
            <Rise d={0.8} className="mt-6 text-[20px] leading-[1.45] text-ink/70">
              <span className="serif mr-2 text-[26px] text-bz-magenta">{AGENCY.tagline}</span>
              {AGENCY.intro}
            </Rise>
            <div className="mt-auto grid grid-cols-2 gap-x-8 gap-y-5">
              {AGENCY.capabilities.map((c, i) => (
                <Rise key={c.name} d={1 + i * 0.07} y={12} className="border-t border-ink/15 pt-3">
                  <p className="text-[17px] font-semibold">{c.name}</p>
                  <p className="mt-1 text-[14px] leading-snug text-ink/60">{c.body}</p>
                </Rise>
              ))}
            </div>
          </div>

          {/* Right: work + team */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-baseline justify-between">
              <Rise d={0.3} className="kicker text-[13px] text-ink/50">
                Selected work · banking & fintech first
              </Rise>
              <Rise d={0.3} className="text-[14px] text-ink/40">
                Click a project for the case · more in appendix A2
              </Rise>
            </div>
            <div className="mt-4 grid h-[560px] grid-cols-4 grid-rows-3 gap-3">
              {work.map((p, i) => (
                <motion.button
                  key={p.id}
                  onClick={() => setOpen(p)}
                  className={`group relative overflow-hidden rounded-[18px] bg-sand text-left ${i === 0 ? "col-span-2 row-span-3" : ""}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.08, ease: EASE }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: i === 0 ? "linear-gradient(to top, rgb(5 10 28 / .95) 8%, rgb(5 10 28 / .6) 38%, transparent 62%)" : "linear-gradient(to top, rgb(5 10 28 / .85), transparent 55%)" }} />
                  {p.credit && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-[10px] py-[3px] text-[11px] font-semibold text-ink">Team · {p.credit.split(" · ")[0]}</span>
                  )}
                  <div className={`absolute text-white ${i === 0 ? "inset-x-6 bottom-5" : "inset-x-4 bottom-3"}`}>
                    {i === 0 && <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/65">{p.category}</p>}
                    <p className={`font-semibold leading-tight ${i === 0 ? "mt-1 text-[24px]" : "text-[16px]"}`}>{p.client}</p>
                    {i === 0 && p.result && <p className="mt-2 max-w-[420px] text-[15px] leading-snug text-white/85">{p.result}</p>}
                  </div>
                </motion.button>
              ))}
            </div>

            <Rise d={1.0} className="mt-7 flex items-baseline justify-between">
              <p className="kicker text-[13px] text-ink/50">The KeyMobile team</p>
              <p className="text-[13px] text-ink/45">Credentials and roles · appendix A11</p>
            </Rise>
            <div className="mt-3 grid grid-cols-5 gap-4">
              {TEAM.map((t, i) => (
                <Rise key={t.name} d={1.1 + i * 0.07} y={10} className="flex flex-col">
                  <Avatar t={t} size={60} />
                  <p className="mt-3 text-[15px] font-semibold leading-tight">{t.name}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-ink/60">{t.account}</p>
                  {t.highlight ? (
                    <p className="mt-2 border-t border-ink/10 pt-2 text-[12.5px] font-medium leading-snug text-[#b0306a]">{t.highlight}</p>
                  ) : (
                    <p className="mt-2 border-t border-ink/10 pt-2 text-[12.5px] italic leading-snug text-ink/45">Credentials to follow</p>
                  )}
                </Rise>
              ))}
            </div>
          </div>
        </div>
      </div>
      <CaseDetail p={open} onClose={() => setOpen(null)} />
    </div>
  );
}

export function Avatar({ t, size, dark = false }: { t: TeamMember; size: number; dark?: boolean }) {
  if (t.photo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={t.photo} alt={t.name} style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />;
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.34 }}
      className={`grid shrink-0 place-items-center rounded-full font-semibold tracking-wide ${dark ? "bg-white/10 text-white/70" : "bg-ink/10 text-ink/60"}`}
      aria-label={t.name}
    >
      {t.initials}
    </span>
  );
}
