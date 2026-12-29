import type { SceneMeta } from "@/content/deck";

export function Notes({ scene, size = 22 }: { scene: SceneMeta; size?: number }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[14px] uppercase tracking-[0.14em] text-white/40">Purpose — {scene.purpose}</p>
      {scene.notes.map((n, i) =>
        n.startsWith("▸") ? (
          <p key={i} className="rounded-lg border-l-2 border-gold bg-gold/10 px-4 py-2 font-medium text-gold" style={{ fontSize: size * 0.8 }}>
            {n.replace(/^▸\s*/, "")}
          </p>
        ) : (
          <p key={i} className="leading-[1.45] text-white/90" style={{ fontSize: size }}>
            {n}
          </p>
        ),
      )}
      {scene.transition && <p className="mt-2 text-[14px] text-white/40">Motion: {scene.transition}</p>}
    </div>
  );
}
