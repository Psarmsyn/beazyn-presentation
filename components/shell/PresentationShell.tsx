"use client";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCENES, MAIN } from "@/content/deck";
import { SCENE_COMPONENTS } from "@/components/scenes";
import { Stage, type StageTone } from "./Stage";
import { COPYRIGHT } from "@/content/copy";

/** Slides with a light background, so the copyright strip under them continues the slide. */
const LIGHT_SLIDES: Record<string, StageTone> = { edonposters: "paper", delivery: "paper", team: "paper", "next-step": "cyan" };
import { ProgressIndicator } from "./ProgressIndicator";
import { SceneMenu } from "./SceneMenu";
import { NotesPanel } from "./NotesPanel";
import { HelpOverlay } from "./HelpOverlay";
import { MobileNav } from "./MobileNav";
import { ScrollHint } from "./ScrollHint";
import { useSync, STORAGE_KEY } from "@/lib/sync";

const hashIndex = () => {
  if (typeof window === "undefined") return 0;
  const id = window.location.hash.replace(/^#\/?/, "");
  const i = SCENES.findIndex((s) => s.id === id);
  return i < 0 ? 0 : i;
};

export function PresentationShell() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [menu, setMenu] = useState(false);
  const [notes, setNotes] = useState(false);
  const [help, setHelp] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [ready, setReady] = useState(false);
  const startedAt = useRef<number>(0);
  const sceneStartedAt = useRef<number>(0);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const jumpBuffer = useRef("");
  const [moved, setMoved] = useState(false); // the viewer has changed slide at least once (hides the hints)
  const firstIndex = useRef<number | null>(null);

  const post = useSync((m) => {
    if (m.type === "goto") go(m.index);
    if (m.type === "hello") broadcast(index);
    if (m.type === "reset") reset(false);
  });

  const broadcast = useCallback(
    (i: number) => post({ type: "state", index: i, startedAt: startedAt.current, sceneStartedAt: sceneStartedAt.current }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Initial state: hash first, then the saved session (so a refresh keeps your place).
  useEffect(() => {
    let i = hashIndex();
    let t0 = Date.now();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved?.startedAt) t0 = saved.startedAt;
      if (!window.location.hash && typeof saved?.index === "number") i = saved.index;
    } catch {}
    startedAt.current = t0;
    sceneStartedAt.current = Date.now();
    setIndex(i);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = SCENES[index].id;
    if (window.location.hash !== `#/${id}`) history.replaceState(null, "", `#/${id}`);
    sceneStartedAt.current = Date.now();
    if (firstIndex.current === null) firstIndex.current = index;
    else if (index !== firstIndex.current) setMoved(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ index, startedAt: startedAt.current }));
    } catch {}
    broadcast(index);
  }, [index, ready, broadcast]);

  const go = useCallback((i: number) => {
    setIndex((cur) => {
      const next = Math.max(0, Math.min(SCENES.length - 1, i));
      setDir(next >= cur ? 1 : -1);
      return next;
    });
    setMenu(false);
  }, []);
  const next = useCallback(() => setIndex((c) => (setDir(1), Math.min(SCENES.length - 1, c + 1))), []);
  const prev = useCallback(() => setIndex((c) => (setDir(-1), Math.max(0, c - 1))), []);

  const reset = useCallback(
    (announce = true) => {
      startedAt.current = Date.now();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      setMenu(false);
      setNotes(false);
      setHelp(false);
      setDir(-1);
      setIndex(0);
      if (announce) post({ type: "reset" });
    },
    [post],
  );

  // Keyboard: arrows, space, PageUp/Down (presentation clickers), Home/End, digits+Enter to jump.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "ArrowDown") {
        e.preventDefault();
        next();
      } else if (k === "ArrowLeft" || k === "PageUp" || k === "ArrowUp") {
        e.preventDefault();
        prev();
      } else if (k === "Home") go(0);
      else if (k === "End") go(MAIN.length - 1);
      else if (k === "m" || k === "M") setMenu((v) => !v);
      else if (k === "n" || k === "N") setNotes((v) => !v);
      else if (k === "?" || k === "h" || k === "H") setHelp((v) => !v);
      else if (k === "p" || k === "P") window.open("/presenter/", "keymobile-presenter", "width=1280,height=800");
      else if (k === "f" || k === "F") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.();
      } else if (k === "r" || k === "R") {
        if (window.confirm("Reset the presentation to the opening scene and restart the timer?")) reset();
      } else if (k === "Escape") {
        setMenu(false);
        setNotes(false);
        setHelp(false);
      } else if (/^[0-9]$/.test(k)) {
        jumpBuffer.current = (jumpBuffer.current + k).slice(-2);
      } else if (k === "Enter" && jumpBuffer.current) {
        const n = jumpBuffer.current.padStart(2, "0");
        const i = SCENES.findIndex((s) => s.num === n);
        if (i >= 0) go(i);
        jumpBuffer.current = "";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, reset]);

  // Mouse wheel and trackpad: one slide per gesture. Trackpad momentum keeps firing small events,
  // so the wheel re-arms only after a short quiet gap.
  const overlayOpen = menu || notes || help;
  useEffect(() => {
    let locked = false;
    let acc = 0;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || overlayOpen) return; // ctrl+wheel is pinch zoom
      if ((e.target as HTMLElement)?.closest?.('[role="dialog"]')) return;
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        locked = false;
        acc = 0;
      }, 220);
      if (locked) return;
      acc += d;
      if (acc > 50) next();
      else if (acc < -50) prev();
      else return;
      locked = true;
      acc = 0;
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      clearTimeout(quiet);
    };
  }, [next, prev, overlayOpen]);

  // Touch: swipe left/up for the next slide, right/down for the previous one.
  useEffect(() => {
    let x0 = 0;
    let y0 = 0;
    let t0 = 0;
    let active = false;
    const onStart = (e: TouchEvent) => {
      const t = e.target as HTMLElement;
      active = e.touches.length === 1 && !overlayOpen && !t?.closest?.('[role="dialog"], nav, input, select');
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
      t0 = Date.now();
    };
    const onEnd = (e: TouchEvent) => {
      if (!active) return;
      active = false;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Date.now() - t0 > 800) return;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      const dist = horizontal ? dx : dy;
      if (Math.abs(dist) < 45) return;
      if (dist < 0) next();
      else prev();
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [next, prev, overlayOpen]);

  // Hide the chrome when the mouse is still, so the audience sees only the scene.
  useEffect(() => {
    const wake = () => {
      setChrome(true);
      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(() => setChrome(false), 2600);
    };
    wake();
    window.addEventListener("mousemove", wake);
    return () => window.removeEventListener("mousemove", wake);
  }, []);

  useEffect(() => {
    const onHash = () => go(hashIndex());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [go]);

  const scene = SCENES[index];
  const Scene = SCENE_COMPONENTS[scene.id];

  return (
    <MotionConfig reducedMotion="user">
      <Stage footer={COPYRIGHT} tone={LIGHT_SLIDES[scene.id] ?? "dark"}>
        {ready && (
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.section
              key={scene.id}
              className="absolute inset-0"
              custom={dir}
              initial={{ opacity: 0, filter: "blur(10px)", scale: 1.015 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(8px)", scale: 0.99 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              aria-roledescription="slide"
              aria-label={`${scene.num}: ${scene.headline}`}
            >
              {Scene ? <Scene /> : null}
            </motion.section>
          </AnimatePresence>
        )}
        <ProgressIndicator index={index} visible={chrome || menu} onMenu={() => setMenu(true)} onPrev={prev} onNext={next} />
        <SceneMenu open={menu} index={index} onClose={() => setMenu(false)} onGo={go} onReset={() => reset()} />
        <NotesPanel open={notes} index={index} onClose={() => setNotes(false)} />
        <HelpOverlay open={help} onClose={() => setHelp(false)} />
        <ScrollHint show={ready && !moved && !overlayOpen && index < SCENES.length - 1} />
      </Stage>
      {ready && <MobileNav index={index} moved={moved} onPrev={prev} onNext={next} onGo={go} />}
    </MotionConfig>
  );
}
