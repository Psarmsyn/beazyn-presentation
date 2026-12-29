"use client";
import { useEffect, useState } from "react";
import { SCENES, MAIN, MAIN_SECONDS } from "@/content/deck";
import { Notes } from "./Notes";
import { useSync, type SyncMsg } from "@/lib/sync";

const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Presenter mode: notes, timers and controls on the laptop; the audience window shows only the scene. */
export function PresenterView() {
  const [state, setState] = useState<{ index: number; startedAt: number; sceneStartedAt: number } | null>(null);
  const [now, setNow] = useState(Date.now());
  const [size, setSize] = useState(24);

  const post = useSync((m: SyncMsg) => {
    if (m.type === "state") setState({ index: m.index, startedAt: m.startedAt, sceneStartedAt: m.sceneStartedAt });
  });

  useEffect(() => {
    post({ type: "hello" });
    const t = setInterval(() => setNow(Date.now()), 500);
    const retry = setInterval(() => !state && post({ type: "hello" }), 1500);
    return () => {
      clearInterval(t);
      clearInterval(retry);
    };
  }, [post, state]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!state) return;
      if (["ArrowRight", "PageDown", " ", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        post({ type: "goto", index: Math.min(SCENES.length - 1, state.index + 1) });
      } else if (["ArrowLeft", "PageUp", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        post({ type: "goto", index: Math.max(0, state.index - 1) });
      } else if (e.key === "+" || e.key === "=") setSize((s) => Math.min(36, s + 2));
      else if (e.key === "-") setSize((s) => Math.max(16, s - 2));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, post]);

  if (!state) {
    return (
      <div className="grid h-screen place-items-center bg-ink p-10 text-center text-white">
        <div>
          <p className="kicker mb-4 text-cyan">Presenter view</p>
          <p className="text-2xl text-white/70">Waiting for the presentation window…</p>
          <p className="mt-3 text-white/40">Open the main presentation in another window of this browser, or press P there.</p>
        </div>
      </div>
    );
  }

  const scene = SCENES[state.index];
  const nextScene = SCENES[state.index + 1];
  const mainPos = MAIN.findIndex((s) => s.id === scene.id);
  const elapsed = now - state.startedAt;
  const sceneElapsed = now - state.sceneStartedAt;
  // Where we should be by now: sum of target times for scenes before this one.
  const budgetToHere = MAIN.slice(0, Math.max(0, mainPos)).reduce((t, s) => t + s.seconds, 0) * 1000;
  const drift = mainPos >= 0 ? elapsed - budgetToHere : 0;
  const over = scene.seconds > 0 && sceneElapsed > scene.seconds * 1000;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-ink text-white">
      <header className="flex items-center gap-8 border-b border-white/10 px-8 py-4">
        <span className="kicker text-cyan">Presenter</span>
        <span className="text-white/50">
          {mainPos >= 0 ? `Scene ${mainPos + 1} of ${MAIN.length}` : scene.group === "supporting" ? "Supporting" : "Appendix"} · {scene.num}
        </span>
        <div className="ml-auto flex items-center gap-8 tabular-nums">
          <div>
            <span className="mr-2 text-[13px] uppercase tracking-widest text-white/40">Scene</span>
            <span className={`text-2xl font-semibold ${over ? "text-coral" : ""}`}>{fmt(sceneElapsed)}</span>
            {scene.seconds > 0 && <span className="text-white/40"> / {fmt(scene.seconds * 1000)}</span>}
          </div>
          <div>
            <span className="mr-2 text-[13px] uppercase tracking-widest text-white/40">Total</span>
            <span className="text-2xl font-semibold">{fmt(elapsed)}</span>
            <span className="text-white/40"> / {fmt(MAIN_SECONDS * 1000)}</span>
          </div>
          {mainPos >= 0 && (
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${drift > 30000 ? "bg-coral/20 text-coral" : "bg-cyan/15 text-cyan"}`}>
              {drift > 0 ? `+${fmt(drift)} behind` : `${fmt(-drift)} ahead`}
            </span>
          )}
          <span className="text-white/40">{new Date(now).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </header>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px]">
        <main className="no-scrollbar min-h-0 overflow-y-auto p-10">
          <p className="kicker mb-3 text-white/40">{scene.kicker}</p>
          <h1 className="display mb-8 text-5xl leading-tight">{scene.headline}</h1>
          <Notes scene={scene} size={size} />
        </main>
        <aside className="flex min-h-0 flex-col border-l border-white/10">
          <div className="border-b border-white/10 p-6">
            <p className="mb-2 text-[13px] uppercase tracking-widest text-white/40">Up next</p>
            {nextScene ? (
              <p className="text-xl font-medium">
                <span className="mr-2 text-cyan">{nextScene.num}</span>
                {nextScene.headline}
              </p>
            ) : (
              <p className="text-white/50">End of deck</p>
            )}
            <div className="mt-5 flex gap-3">
              <button className="flex-1 rounded-xl border border-white/15 py-3 hover:bg-white/10" onClick={() => post({ type: "goto", index: Math.max(0, state.index - 1) })}>
                ← Back
              </button>
              <button className="flex-1 rounded-xl bg-cyan py-3 font-semibold text-ink hover:brightness-110" onClick={() => post({ type: "goto", index: Math.min(SCENES.length - 1, state.index + 1) })}>
                Next →
              </button>
            </div>
          </div>
          <ol className="no-scrollbar min-h-0 flex-1 overflow-y-auto p-3">
            {SCENES.map((s, i) => (
              <li key={s.id}>
                <button
                  onClick={() => post({ type: "goto", index: i })}
                  className={`flex w-full gap-3 rounded-lg px-3 py-2 text-left text-[15px] ${i === state.index ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5"}`}
                >
                  <span className="w-9 shrink-0 tabular-nums text-white/35">{s.num}</span>
                  <span className="flex-1 truncate">{s.headline}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="flex items-center justify-between border-t border-white/10 p-4 text-[13px] text-white/40">
            <span>Text size: − / +</span>
            <button onClick={() => window.confirm("Reset the presentation and timer?") && post({ type: "reset" })} className="text-coral hover:underline">
              Reset
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
