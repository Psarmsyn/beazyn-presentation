"use client";
import { useEffect, useRef } from "react";

/** Audience window <-> presenter window. Same machine, same origin; no server needed. */
export type SyncMsg =
  | { type: "state"; index: number; startedAt: number; sceneStartedAt: number }
  | { type: "goto"; index: number }
  | { type: "hello" }
  | { type: "reset" };

const CHANNEL = "keymobile-pitch";

export function useSync(onMessage: (m: SyncMsg) => void) {
  const ref = useRef<BroadcastChannel | null>(null);
  const handler = useRef(onMessage);
  handler.current = onMessage;
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel(CHANNEL);
    ref.current = ch;
    ch.onmessage = (e) => handler.current(e.data as SyncMsg);
    return () => ch.close();
  }, []);
  return (m: SyncMsg) => ref.current?.postMessage(m);
}

export const STORAGE_KEY = "keymobile-pitch:v2";
