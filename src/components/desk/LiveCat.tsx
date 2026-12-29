"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersStill } from "./motion";
import { sound } from "./sound";

export type CatMood = "awake" | "asleep" | "happy" | "swipe";
export type DroneState = "hover" | "visit" | "dodge" | "landed";

const NAP_AFTER = 15_000;

/** The cat naps when nothing moves, and wakes the moment the pointer does. */
export function useCatAndDrone() {
  const [mood, setMood] = useState<CatMood>("awake");
  const [drone, setDrone] = useState<DroneState>("hover");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    let nap: ReturnType<typeof setTimeout>;
    const wake = () => {
      clearTimeout(nap);
      nap = setTimeout(() => setMood((m) => (m === "awake" ? "asleep" : m)), NAP_AFTER);
      setMood((m) => (m === "asleep" ? "awake" : m));
    };
    wake();
    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    const pending = timers.current;
    return () => {
      clearTimeout(nap);
      pending.forEach(clearTimeout);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, []);

  /** Purr; then the drone gets too curious, dodges a paw, and lands safely on its marker. */
  const pet = useCallback(() => {
    sound.purr();
    if (busy.current) return;
    busy.current = true;
    setMood("happy");
    const at = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
    if (prefersStill()) {
      at(1700, () => { setMood("awake"); busy.current = false; });
      return;
    }
    at(1500, () => { setMood("awake"); setDrone("visit"); sound.whoosh(); });
    at(2750, () => { setMood("swipe"); setDrone("dodge"); });
    at(3250, () => { setMood("awake"); setDrone("landed"); });
    at(9000, () => { setDrone("hover"); busy.current = false; timers.current.length = 0; });
  }, []);

  return { mood, drone, pet };
}

/** Moves the cat's eyes toward the pointer. */
export function useWatching() {
  const cat = useRef<SVGGElement>(null);
  useEffect(() => {
    let frame = 0;
    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = cat.current?.getBoundingClientRect();
        if (!cat.current || !box?.width) return;
        // The head is in the left third of the drawing.
        const dx = e.clientX - (box.left + box.width * 0.25);
        const dy = e.clientY - (box.top + box.height * 0.35);
        const reach = Math.min(1, Math.hypot(dx, dy) / 160);
        const angle = Math.atan2(dy, dx);
        cat.current.style.setProperty("--look-x", `${(Math.cos(angle) * reach * 4).toFixed(1)}px`);
        cat.current.style.setProperty("--look-y", `${(Math.sin(angle) * reach * 3.5).toFixed(1)}px`);
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
    };
  }, []);
  return cat;
}
