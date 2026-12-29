"use client";
import { Key3D } from "@/components/key/Key3D";
import { BeazynLogo, Headline, KeyMobileLogo, KeystoneLogo, Rise, StoreBadges } from "@/components/ui";
import { IMG, LINE, SIGNOFF } from "@/content/copy";
import { Atmosphere, KeyholeMoments } from "./OpeningScene";

const MOMENTS = [
  { img: IMG.embrace, label: "Family", pos: "50% 35%" },
  { img: IMG.orders, label: "Business", pos: "50% 30%" },
  { img: IMG.couple, label: "Plans", pos: "50% 40%" },
  { img: IMG.studentLagos, label: "Ambition", pos: "50% 25%" },
  { img: IMG.father, label: "Love", pos: "55% 30%" },
];

/** The key returns and becomes the signature. */
export function ClosingScene() {
  return (
    <div className="absolute inset-0">
      <Atmosphere />
      <KeyholeMoments moments={MOMENTS} className="left-[1290px] top-[150px] h-[640px] w-[400px]" delay={0.6} interval={2400} showCaption={false} />
      <div className="pointer-events-none absolute left-[560px] top-[40px] h-[600px] w-[860px]">
        <div className="absolute inset-[20%] rounded-full bg-royal/30 blur-[90px]" />
        <Key3D className="absolute inset-0" yaw={-0.42} pitch={0.22} roll={-0.18} />
      </div>

      <div className="absolute bottom-[150px] left-[120px] w-[1120px]">
        <Rise d={1.6} className="mb-8">
          <KeyMobileLogo size={46} />
        </Rise>
        <Headline text={"The key to every\n*moment* that matters."} d={1.8} stagger={0.08} className="display text-[112px] text-white" />
        <Rise d={3} className="mt-8 text-[30px] font-semibold text-cyan">
          {LINE}
        </Rise>
        <Rise d={3.3} className="mt-3 text-[22px] text-white/60">
          {SIGNOFF}
        </Rise>
      </div>

      <Rise d={3.6} className="absolute bottom-[96px] right-[120px] flex flex-col items-end gap-5">
        <StoreBadges scale={1.15} />
        <div className="flex items-center gap-6">
          <KeystoneLogo height={40} />
          <span className="h-8 w-px bg-white/20" />
          <BeazynLogo height={38} />
        </div>
        <p className="serif text-[34px] text-ice">Thank you.</p>
      </Rise>
    </div>
  );
}
