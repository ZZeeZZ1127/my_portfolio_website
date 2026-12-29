"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersStill } from "./motion";
import { sound } from "./sound";

export type CatMood = "awake" | "asleep" | "happy" | "swipe";
export type DroneState = "hover" | "visit" | "dodge" | "landed" | "roam";

/** How long the drone flies around the page before it lands. */
export const ROAM_MS = 6500;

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

  // The rotor is heard for as long as the drone is on a trip.
  useEffect(() => {
    if (drone === "visit" || drone === "roam") void sound.startRotor();
    else if (drone === "dodge") sound.revRotor();
    else sound.stopRotor();
  }, [drone]);
  useEffect(() => () => sound.stopRotor(0.2), []);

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
    sound.readyRotor();
    at(1500, () => { setMood("awake"); setDrone("visit"); });
    at(2750, () => { setMood("swipe"); setDrone("dodge"); });
    at(3250, () => { setMood("awake"); setDrone("landed"); });
    at(9000, () => { setDrone("hover"); busy.current = false; timers.current.length = 0; });
  }, []);

  /** The marker sends the drone around the page and back down onto it. */
  const roam = useCallback(() => {
    // Not in the middle of another trip; from the marker it can take off again.
    if (busy.current && drone !== "landed") return;
    timers.current.forEach(clearTimeout);
    timers.current.length = 0;
    busy.current = true;
    const at = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
    const still = prefersStill();
    const landing = still ? 0 : ROAM_MS;
    if (!still) {
      sound.readyRotor();
      setDrone("roam");
    }
    at(landing, () => setDrone("landed"));
    at(landing + 5500, () => { setDrone("hover"); busy.current = false; timers.current.length = 0; });
  }, [drone]);

  return { mood, drone, pet, roam };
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
