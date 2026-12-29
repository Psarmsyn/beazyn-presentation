"use client";
import { motion, type HTMLMotionProps } from "motion/react";
import type { Status } from "@/content/copy";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise reveal. `d` is the delay in seconds. */
export function Rise({ d = 0, y = 28, children, className, ...rest }: { d?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: d, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Headline that reveals word by word from behind a mask. */
export function Headline({
  text,
  d = 0,
  className = "",
  stagger = 0.06,
  as: Tag = "h1",
}: {
  text: string;
  d?: number;
  className?: string;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const lines = text.split("\n");
  let w = 0;
  return (
    <Tag className={className} aria-label={text.replace(/\n/g, " ").replace(/\*/g, "")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(" ").map((raw, wi) => {
            const i = w++;
            // *word* renders in the editorial serif italic accent.
            const em = /^\*(.+)\*([.,!?]?)$/.exec(raw);
            const word = em ? em[1] + em[2] : raw;
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-top" style={{ marginRight: "0.22em" }}>
                <motion.span
                  className={`inline-block ${em ? "serif font-normal tracking-[-0.01em]" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: d + i * stagger, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function Kicker({ num, children, className = "", d = 0 }: { num?: string; children: React.ReactNode; className?: string; d?: number }) {
  return (
    <Rise d={d} y={12} className={`kicker flex items-center gap-4 text-cyan ${className}`}>
      {num && <span className="tabular-nums text-white/45">{num}</span>}
      {num && <span className="h-px w-10 bg-current opacity-60" />}
      <span>{children}</span>
    </Rise>
  );
}

const STATUS: Record<Status, { label: string; cls: string }> = {
  brief: { label: "In Keystone brief", cls: "border-cyan/40 text-cyan" },
  design: { label: "Seen in KeyMobile design", cls: "border-ice/40 text-ice" },
  proposed: { label: "Beazyn proposal", cls: "border-gold/50 text-gold" },
  confirm: { label: "To confirm with Keystone", cls: "border-coral/50 text-coral" },
};
export function StatusTag({ s, className = "" }: { s: Status; className?: string }) {
  const v = STATUS[s];
  return <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-[3px] text-[12px] font-semibold uppercase tracking-[0.12em] ${v.cls} ${className}`}>{v.label}</span>;
}

/** Background photo with focal point and optional gradient wash. */
export function Photo({
  src,
  pos = "50% 50%",
  className = "",
  ken = false,
  children,
  alt = "",
}: {
  src: string;
  pos?: string;
  className?: string;
  ken?: boolean;
  children?: React.ReactNode;
  alt?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined}>
      <div className={`absolute inset-0 bg-cover ${ken ? "kenburns" : ""}`} style={{ backgroundImage: `url(${src})`, backgroundPosition: pos }} />
      {children}
    </div>
  );
}

/** A phone bezel around a real KeyMobile screen (screens already include the status bar and rounded corners). */
export function Phone({ src, width = 300, className = "", tilt = 0, children }: { src: string; width?: number; className?: string; tilt?: number; children?: React.ReactNode }) {
  return (
    <div
      className={`relative shrink-0 rounded-[44px] bg-[#0b0f1d] p-[9px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.6),0_0_0_1.5px_rgba(255,255,255,.12)_inset] ${className}`}
      style={{ width, transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <div className="relative overflow-hidden rounded-[36px] bg-white" style={{ aspectRatio: "721 / 1568" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="KeyMobile app screen" className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
        {children}
      </div>
    </div>
  );
}

export function KeystoneLogo({ className = "", height = 44 }: { className?: string; height?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/keystone-logo-white.png" alt="Keystone Bank" style={{ height }} className={className} draggable={false} />;
}

export function KeyMark({ className = "", height = 40 }: { className?: string; height?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/keystone-mark.png" alt="" style={{ height }} className={className} draggable={false} />;
}

/** KeyMobile wordmark, built from the Keystone cube mark as on the app's splash screen. */
export function KeyMobileLogo({ size = 40, className = "", tagline = false }: { size?: number; className?: string; tagline?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[0.28em] text-white ${className}`} style={{ fontSize: size }}>
      <KeyMark height={size * 1.05} />
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[-0.02em]">KeyMobile</span>
        {tagline && <span className="mt-[0.18em] text-[0.36em] font-semibold tracking-[0.12em] text-white/85">GO BRANCHLESS</span>}
      </span>
    </span>
  );
}

export function BeazynLogo({ height = 40, className = "", variant = "white" }: { height?: number; className?: string; variant?: "white" | "color" | "on-dark" }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/brand/beazyn-logo-${variant}.svg`} alt="Beazyn" style={{ height }} className={className} draggable={false} />;
}

/** Small icon set (stroke icons, 24px grid). */
export function Icon({ name, size = 28, className = "" }: { name: string; size?: number; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    eye: (
      <>
        <path {...p} d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        <circle {...p} cx="12" cy="12" r="3" />
      </>
    ),
    shield: (
      <>
        <path {...p} d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
        <path {...p} d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
    download: (
      <>
        <path {...p} d="M12 3v12m0 0l-5-5m5 5l5-5" />
        <path {...p} d="M4 17v3h16v-3" />
      </>
    ),
    repeat: (
      <>
        <path {...p} d="M17 2l4 4-4 4" />
        <path {...p} d="M3 11V9a3 3 0 013-3h15" />
        <path {...p} d="M7 22l-4-4 4-4" />
        <path {...p} d="M21 13v2a3 3 0 01-3 3H3" />
      </>
    ),
    key: (
      <>
        <circle {...p} cx="7.5" cy="12" r="4.5" />
        <path {...p} d="M12 12h10m-3 0v3m-3-3v2" />
      </>
    ),
    lock: (
      <>
        <rect {...p} x="4" y="10" width="16" height="11" rx="2.5" />
        <path {...p} d="M8 10V7a4 4 0 018 0v3" />
      </>
    ),
    play: <path d="M8 5v14l11-7z" fill="currentColor" />,
    pause: (
      <>
        <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
        <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
      </>
    ),
    check: <path {...p} d="M5 12.5l4.5 4.5L19 7.5" />,
    arrow: <path {...p} d="M5 12h14m-6-6l6 6-6 6" />,
    pin: (
      <>
        <path {...p} d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z" />
        <circle {...p} cx="12" cy="9.5" r="2.5" />
      </>
    ),
    radio: (
      <>
        <rect {...p} x="3" y="8" width="18" height="13" rx="2" />
        <path {...p} d="M7 8l10-5" />
        <circle {...p} cx="15.5" cy="14.5" r="3" />
        <path {...p} d="M6.5 12.5h4m-4 3h4" />
      </>
    ),
    chat: <path {...p} d="M4 19.5l1.3-3.9A8 8 0 1112 20a8 8 0 01-3.9-1L4 19.5z" />,
    plus: <path {...p} d="M12 5v14M5 12h14" />,
    qr: (
      <>
        <rect {...p} x="3" y="3" width="7" height="7" rx="1" />
        <rect {...p} x="14" y="3" width="7" height="7" rx="1" />
        <rect {...p} x="3" y="14" width="7" height="7" rx="1" />
        <path {...p} d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}

/** Store badges drawn as simple, legible lockups (official badge artwork to be supplied for production). */
export function StoreBadges({ className = "", scale = 1 }: { className?: string; scale?: number }) {
  const b = "flex items-center gap-2 rounded-[10px] border border-white/30 bg-black px-3 py-[6px] text-white";
  return (
    <div className={`flex gap-2 ${className}`} style={{ fontSize: 13 * scale }}>
      <span className={b}>
        <svg viewBox="0 0 24 24" width={18 * scale} height={18 * scale} fill="currentColor" aria-hidden>
          <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.6-1.9-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.2-.9-1.7 0-3.2 1-4.1 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.8zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z" />
        </svg>
        <span className="leading-none">
          <span className="block text-[0.62em] opacity-80">Download on the</span>
          <span className="block font-semibold">App Store</span>
        </span>
      </span>
      <span className={b}>
        <svg viewBox="0 0 24 24" width={17 * scale} height={17 * scale} aria-hidden>
          <path d="M4 2.8l10 9.2-10 9.2c-.4-.2-.6-.6-.6-1.1V3.9c0-.5.2-.9.6-1.1z" fill="#34a853" />
          <path d="M17.3 15L14 12l3.3-3 3.6 2c.9.5.9 1.6 0 2.1l-3.6 1.9z" fill="#fbbc04" />
          <path d="M14 12L4 21.2c.3.2.8.2 1.2 0l12.1-6.2L14 12z" fill="#ea4335" />
          <path d="M14 12L4 2.8c.3-.2.8-.2 1.2 0L17.3 9 14 12z" fill="#4285f4" />
        </svg>
        <span className="leading-none">
          <span className="block text-[0.62em] opacity-80">Get it on</span>
          <span className="block font-semibold">Google Play</span>
        </span>
      </span>
    </div>
  );
}

/** Standard scene frame: padding, kicker + headline, consistent with the stage grid. */
export function SceneFrame({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute inset-0 px-[120px] pb-[110px] pt-[96px] ${className}`} style={style}>
      {children}
    </div>
  );
}
