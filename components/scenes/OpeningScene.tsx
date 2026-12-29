"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Key3D } from "@/components/key/Key3D";
import { BeazynLogo, EASE, Headline, KeystoneLogo, Rise } from "@/components/ui";
import { LINE, OPENING } from "@/content/copy";

/** A keyhole window that cycles through human moments. Reused by the opening and the closing. */
export function KeyholeMoments({
  moments,
  interval = 2800,
  className = "",
  delay = 1.6,
  showCaption = true,
}: {
  moments: { img: string; label: string; pos?: string }[];
  interval?: number;
  className?: string;
  delay?: number;
  showCaption?: boolean;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => setI((v) => (v + 1) % moments.length), interval);
    }, delay * 1000);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [moments.length, interval, delay]);
  const m = moments[i];
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.6, filter: "blur(20px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.6, delay, ease: EASE }}
    >
      <div className="keyhole-mask absolute inset-0 bg-night">
        <AnimatePresence initial={false}>
          <motion.div
            key={m.img}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <div className="kenburns absolute inset-0 bg-cover" style={{ backgroundImage: `url(${m.img})`, backgroundPosition: m.pos }} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgb(5 10 28 / .55), transparent 45%)" }} />
      </div>
      {/* Hairline outline of the keyhole */}
      <svg viewBox="0 0 200 320" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path d="M100 0a92 92 0 0 1 46 171.7L178 320H22l32-148.3A92 92 0 0 1 100 0z" fill="none" stroke="rgb(179 228 238 / .45)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {showCaption && (
        <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-ice/40" />
          <AnimatePresence mode="wait">
            <motion.span
              key={m.label}
              className="serif text-[30px] text-ice"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
            >
              {m.label}
            </motion.span>
          </AnimatePresence>
          <span className="h-px w-8 bg-ice/40" />
        </div>
      )}
    </motion.div>
  );
}

export function Atmosphere({ tone = "night" }: { tone?: "night" | "deep" }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            tone === "night"
              ? "radial-gradient(1200px 800px at 70% 45%, rgb(31 63 148 / .45), transparent 60%), radial-gradient(900px 700px at 15% 90%, rgb(94 196 220 / .12), transparent 60%), var(--color-ink)"
              : "radial-gradient(1400px 900px at 50% 40%, rgb(31 63 148 / .6), transparent 65%), var(--color-ink)",
        }}
      />
      {/* faint isometric grid echoing the cube mark */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(30deg, #fff 1px, transparent 1px), linear-gradient(150deg, #fff 1px, transparent 1px)",
          backgroundSize: "120px 69px",
          maskImage: "radial-gradient(900px 600px at 60% 45%, #000, transparent 75%)",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}

export function OpeningScene() {
  return (
    <div className="absolute inset-0">
      <Atmosphere />

      {/* Top bar: client and agency */}
      <Rise d={0.3} y={-10} className="absolute left-[120px] top-[72px] flex items-center gap-6">
        <KeystoneLogo height={50} />
      </Rise>
      <Rise d={0.5} y={-10} className="absolute right-[120px] top-[78px] flex items-center gap-4 text-[15px] tracking-[0.18em] text-white/55 uppercase">
        A campaign proposal by
        <BeazynLogo height={40} />
      </Rise>

      {/* The keyhole of moments */}
      <KeyholeMoments moments={OPENING.moments} className="left-[1235px] top-[190px] h-[720px] w-[450px]" delay={2.0} />

      {/* The key, pointing into the keyhole */}
      <div className="pointer-events-none absolute left-[470px] top-[40px] h-[640px] w-[900px]">
        <div className="absolute inset-[18%] rounded-full bg-royal/30 blur-[90px]" />
        <Key3D className="absolute inset-0" yaw={-0.42} pitch={0.22} roll={-0.18} zoom={1.05} />
      </div>

      {/* Title block */}
      <div className="absolute bottom-[150px] left-[120px] w-[1120px]">
        <Rise d={2.4} y={14} className="kicker mb-8 flex items-center gap-4 text-cyan">
          <span>KeyMobile</span>
          <span className="h-px w-10 bg-cyan/60" />
          <span className="text-white/60">Campaign platform</span>
        </Rise>
        <Headline
          text={"The key to every\n*moment* that matters."}
          d={2.6}
          stagger={0.08}
          className="display text-[124px] text-white"
        />
        <Rise d={3.9} className="mt-10 flex items-center gap-6 text-[30px] font-medium text-white/75">
          <span>{LINE.replace("KeyMobile. ", "")}</span>
        </Rise>
      </div>
    </div>
  );
}
