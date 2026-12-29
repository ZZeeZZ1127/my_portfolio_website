"use client";

import { useEffect, useState } from "react";
import { Cut, MarkerFace } from "./objects";
import styles from "./pages.module.css";

type Reading = { x: number; y: number };

const WINDOW = 10;
const JITTER = 46;

/** Repeatable noise, so the server and the browser draw the same first frame. */
function noise(i: number) {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
}

const reading = (i: number): Reading => ({
  x: noise(i) * JITTER,
  y: noise(i + 5000) * JITTER,
});

const mean = (list: Reading[]): Reading => ({
  x: list.reduce((sum, r) => sum + r.x, 0) / list.length,
  y: list.reduce((sum, r) => sum + r.y, 0) / list.length,
});

export default function MarkerDemo() {
  const [averaging, setAveraging] = useState(false);
  const [tick, setTick] = useState(WINDOW);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setTick((t) => t + 1);
    }, 140);
    return () => clearInterval(timer);
  }, []);

  const recent = Array.from({ length: WINDOW }, (_, i) => reading(tick - i));
  const aim = averaging ? mean(recent) : recent[0];

  return (
    <figure className={styles.demo}>
      <svg viewBox="0 0 480 400" role="img" aria-label="Drone camera view: a crosshair aiming at an ArUco marker">
        <Cut d="M6 8 L472 2 L476 390 L2 394 Z" fill="var(--ink-soft)" lift={9} />
        <path d="M22 22 H458 V376 H22 Z" fill="var(--wood)" />
        <g transform="translate(130 89) scale(1)">
          <MarkerFace />
        </g>
        {averaging &&
          recent.map((r, i) => (
            <circle key={i} cx={(240 + r.x).toFixed(1)} cy={(199 + r.y).toFixed(1)} r="6" fill="var(--rain-blue)" opacity="0.85" />
          ))}
        <g transform={`translate(${(240 + aim.x).toFixed(1)} ${(199 + aim.y).toFixed(1)})`} fill="none" strokeLinecap="round">
          <g stroke="var(--ink)" strokeWidth="11">
            <circle r="34" />
            <path d="M-56 0 H-20 M20 0 H56 M0 -56 V-20 M0 20 V56" />
          </g>
          <g stroke="var(--yolk)" strokeWidth="6">
            <circle r="34" />
            <path d="M-56 0 H-20 M20 0 H56 M0 -56 V-20 M0 20 V56" />
          </g>
          <circle r="5" fill="var(--yolk)" />
        </g>
      </svg>
      <figcaption>
        <button type="button" aria-pressed={averaging} onClick={() => setAveraging(!averaging)} className={styles.button}>
          Frame averaging: {averaging ? "on" : "off"}
        </button>
        <span>
          {averaging
            ? "The crosshair follows the average of the last 10 readings, shown as blue dots."
            : "The crosshair jumps with every new reading."}{" "}
          Simulated readings, for illustration.
        </span>
      </figcaption>
    </figure>
  );
}
