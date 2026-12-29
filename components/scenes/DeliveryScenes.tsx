"use client";
/**
 * Follow-up scenes 12 (past work) and 13 (team).
 *
 * Past work is data-driven: add a project to PROJECTS in content/copy.ts, then add its id to
 * DELIVERY.featured (large tiles) or DELIVERY.more.items (small row). Each group pages itself
 * (4 large tiles or 5 small cards per page), so the layout never needs redesigning.
 */
import { useState } from "react";
import { BeazynLogo, Headline, Rise } from "@/components/ui";
import { DELIVERY, PROJECTS, TEAM, TEAM_SCENE, type Project, type TeamMember } from "@/content/copy";
import { numOf } from "@/content/deck";
import { CaseDetail } from "./AgencyScene";

type Item = { id: string; why?: string };
type Resolved = { p: Project; why?: string };

/** Look up the ids; unknown ids are skipped (and warned about in development) instead of crashing the deck. */
function resolve(items: Item[]): Resolved[] {
  return items.flatMap((it) => {
    const p = PROJECTS.find((x) => x.id === it.id);
    if (!p && process.env.NODE_ENV !== "production") console.warn(`DELIVERY: no project with id "${it.id}"`);
    return p ? [{ p, why: it.why }] : [];
  });
}

/** Credit labels, applied the same way to every project. */
function Labels({ p, small = false }: { p: Project; small?: boolean }) {
  const cls = `rounded-full px-3 py-[3px] font-semibold ${small ? "text-[13px]" : "text-[15px]"}`;
  return (
    <span className="flex flex-wrap gap-2">
      {p.concept && <span className={`${cls} bg-gold/25 text-ink`}>Concept</span>}
      {p.credit && <span className={`${cls} bg-ink/8 text-ink/70`}>Team · {p.credit.split(" · ")[0]}</span>}
      {p.partner && <span className={`${cls} bg-ink/8 text-ink/70`}>with {p.partner}</span>}
    </span>
  );
}

function chunk<T>(xs: T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < xs.length; i += n) out.push(xs.slice(i, i + n));
  return out.length ? out : [[]];
}

/** Page dots and arrows, shown only when a group has more than one page. */
function Pager({ page, pages, setPage }: { page: number; pages: number; setPage: (n: number) => void }) {
  if (pages < 2) return null;
  const btn = "grid h-9 w-9 place-items-center rounded-full border border-ink/20 text-ink/60 hover:bg-ink hover:text-paper disabled:opacity-30";
  return (
    <span className="flex items-center gap-3">
      <button type="button" className={btn} onClick={() => setPage(page - 1)} disabled={page === 0} aria-label="Previous projects">
        ←
      </button>
      {Array.from({ length: pages }, (_, i) => (
        <button type="button" key={i} onClick={() => setPage(i)} aria-label={`Page ${i + 1}`} className={`h-2 rounded-full transition-all ${i === page ? "w-6 bg-ink" : "w-2 bg-ink/25"}`} />
      ))}
      <button type="button" className={btn} onClick={() => setPage(page + 1)} disabled={page === pages - 1} aria-label="More projects">
        →
      </button>
    </span>
  );
}

const FEATURED_PER_PAGE = 4;
const MORE_PER_PAGE = 5;

export function DeliveryScene() {
  const [open, setOpen] = useState<Project | null>(null);
  const featured = chunk(resolve(DELIVERY.featured), FEATURED_PER_PAGE);
  const more = chunk(resolve(DELIVERY.more.items), MORE_PER_PAGE);
  const [fp, setFp] = useState(0);
  const [mp, setMp] = useState(0);

  return (
    <div className="absolute inset-0 bg-paper text-ink">
      <div className="beazyn-gradient absolute left-0 top-0 h-[6px] w-full" />
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[84px]">
        <div className="flex items-end justify-between">
          <div>
            <Rise d={0.05} className="flex items-center gap-5">
              <BeazynLogo variant="color" height={50} />
              <span className="kicker text-[13px] text-ink/45">{numOf("delivery")} · Past work</span>
            </Rise>
            <Headline text={DELIVERY.headline} d={0.1} className="display mt-6 text-[72px]" />
          </div>
          <Rise d={0.6} className="flex items-center gap-6 pb-2 text-[16px] text-ink/50">
            Click a project for the case
            <Pager page={fp} pages={featured.length} setPage={setFp} />
          </Rise>
        </div>

        {/* Large tiles: physical work first */}
        <div key={`f${fp}`} className="mt-10 grid grid-cols-4 gap-6">
          {featured[fp].map(({ p, why }, i) => (
            <Rise key={p.id} d={0.3 + i * 0.1}>
              <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left">
                <span className="block h-[330px] overflow-hidden rounded-[22px] bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" draggable={false} />
                </span>
                <span className="mt-5 block text-[24px] font-semibold leading-tight">{p.client}</span>
                {why && <span className="mt-2 block text-[19px] leading-snug text-ink/65">{why}</span>}
                <span className="mt-3 block">
                  <Labels p={p} />
                </span>
              </button>
            </Rise>
          ))}
        </div>

        {/* Small row: banking and digital */}
        <Rise d={0.9} className="mt-auto">
          <div className="flex items-center justify-between border-t border-ink/15 pt-5">
            <span className="kicker text-[13px] text-ink/50">{DELIVERY.more.label}</span>
            <Pager page={mp} pages={more.length} setPage={setMp} />
          </div>
          <div key={`m${mp}`} className="mt-4 grid grid-cols-5 gap-5">
            {more[mp].map(({ p, why }) => (
              <button type="button" key={p.id} onClick={() => setOpen(p)} className="group flex items-center gap-4 rounded-[16px] bg-sand/60 p-3 text-left hover:bg-sand">
                <span className="h-[84px] w-[118px] shrink-0 overflow-hidden rounded-[10px] bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} className="h-full w-full object-cover" draggable={false} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[18px] font-semibold leading-tight">{p.client}</span>
                  {why && <span className="mt-1 block text-[15px] leading-snug text-ink/60">{why}</span>}
                  <span className="mt-2 block">
                    <Labels p={p} small />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </Rise>
      </div>
      <CaseDetail p={open} onClose={() => setOpen(null)} />
    </div>
  );
}

// ---------------------------------------------------------------- 13 team

/** Large black-and-white portrait, all the same shape. Soft photos show initials until a sharper one arrives. */
function Portrait({ t }: { t: TeamMember }) {
  if (t.photo && !t.photoSoft)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={t.photo} alt={t.name} className="aspect-[4/5] w-full rounded-[22px] object-cover object-top grayscale" draggable={false} />;
  return (
    <span className="grid aspect-[4/5] w-full place-items-center rounded-[22px] bg-ink/[0.07] text-[84px] font-semibold tracking-wide text-ink/45" aria-label={t.name}>
      {t.initials}
    </span>
  );
}

export function TeamScene() {
  const people = TEAM_SCENE.order.map((n) => TEAM.find((t) => t.name === n)).filter((t): t is TeamMember => !!t);
  return (
    <div className="absolute inset-0 bg-paper text-ink">
      <div className="beazyn-gradient absolute left-0 top-0 h-[6px] w-full" />
      <div className="absolute inset-0 flex flex-col px-[120px] pb-[80px] pt-[84px]">
        <Rise d={0.05} className="flex items-center gap-5">
          <BeazynLogo variant="color" height={50} />
          <span className="kicker text-[13px] text-ink/45">{numOf("team")} · The team</span>
        </Rise>
        <Headline text={TEAM_SCENE.headline} d={0.1} className="display mt-6 text-[64px]" />
        <div className="mt-auto grid grid-cols-2 gap-x-[72px] gap-y-[40px]">
          {people.map((t, i) => (
            <Rise key={t.name} d={0.4 + i * 0.1} className="flex gap-7">
              <div className="w-[150px] shrink-0">
                <Portrait t={t} />
              </div>
              <div className="min-w-0">
                <p className="text-[24px] font-semibold leading-tight">{t.name}</p>
                {t.role && <p className="mt-1 text-[18px] font-medium text-bz-magenta">{t.role}</p>}
                {t.bio && <p className="mt-2 text-[17px] leading-[1.45] text-ink/75">{t.bio}</p>}
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </div>
  );
}
