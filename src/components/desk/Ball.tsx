"use client";

import { useEffect, useRef, useState } from "react";
import { Basketball, PaperHoop } from "./objects";
import { prefersStill } from "./motion";
import { sound } from "./sound";
import { Toy } from "./Toy";
import styles from "./desk.module.css";

type Point = [x: number, y: number, size: number];
type Hop = { to: Point; high: number; ms: number; sound?: () => void };

type Court = { home: Point; hoop: string; made: Hop[]; missed: Hop[] };

const land = (volume: number) => () => sound.bounce(volume);

/** Bouncing home across the desk, away from the viewer to close by. */
const WIDE_ROLL: Hop[] = [
  { to: [1010, 800, 0.78], high: 150, ms: 520, sound: land(0.5) },
  { to: [560, 806, 0.9], high: 105, ms: 460, sound: land(0.35) },
  { to: [210, 796, 0.98], high: 55, ms: 340, sound: land(0.2) },
  { to: [60, 788, 1], high: 16, ms: 260 },
];

export const WIDE_COURT: Court = {
  home: [60, 788, 1],
  hoop: "translate(1482 60) rotate(2)",
  made: [
    { to: [1536, 122, 0.5], high: 340, ms: 1150, sound: sound.swish },
    { to: [1534, 235, 0.5], high: 0, ms: 230 },
    { to: [1420, 640, 0.62], high: 30, ms: 420, sound: land(0.6) },
    ...WIDE_ROLL,
  ],
  missed: [
    { to: [1502, 108, 0.5], high: 330, ms: 1150, sound: sound.rim },
    { to: [1340, 640, 0.62], high: 130, ms: 640, sound: land(0.6) },
    ...WIDE_ROLL,
  ],
};

const COMPACT_ROLL: Hop[] = [
  { to: [560, 940, 0.72], high: 90, ms: 420, sound: land(0.4) },
  { to: [480, 1040, 0.82], high: 50, ms: 340, sound: land(0.2) },
  { to: [440, 1066, 0.85], high: 14, ms: 240 },
];

export const COMPACT_COURT: Court = {
  home: [440, 1066, 0.85],
  hoop: "translate(650 436) rotate(2) scale(0.85)",
  made: [
    { to: [695, 488, 0.42], high: 420, ms: 1100, sound: sound.swish },
    { to: [694, 575, 0.42], high: 0, ms: 200 },
    { to: [640, 800, 0.6], high: 25, ms: 340, sound: land(0.6) },
    ...COMPACT_ROLL,
  ],
  missed: [
    { to: [668, 476, 0.42], high: 410, ms: 1100, sound: sound.rim },
    { to: [600, 800, 0.6], high: 110, ms: 560, sound: land(0.6) },
    ...COMPACT_ROLL,
  ],
};

/** Click the ball for a high arc across the room. Most shots go in. */
export default function Ball({ court }: { court: Court }) {
  const { home } = court;
  const ball = useRef<SVGGElement>(null);
  const frame = useRef(0);
  const misses = useRef(0);
  const [flying, setFlying] = useState(false);
  const [made, setMade] = useState(0);
  const [cheer, setCheer] = useState(false);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => {
    if (!cheer) return;
    const timer = setTimeout(() => setCheer(false), 1400);
    return () => clearTimeout(timer);
  }, [cheer]);

  function score() {
    setMade((n) => n + 1);
    setCheer(true);
  }

  function shoot() {
    if (flying) return;
    sound.aim();
    if (prefersStill()) {
      sound.swish();
      score();
      return;
    }
    // Never two misses in a row.
    const good = misses.current > 0 || Math.random() < 0.7;
    misses.current = good ? 0 : misses.current + 1;
    const hops = good ? court.made : court.missed;
    let index = 0;
    let start = home;
    let began = performance.now();
    setFlying(true);
    sound.bounce(0.3);

    const step = (now: number) => {
      let hop = hops[index];
      let t = (now - began) / hop.ms;
      while (t >= 1) {
        hop.sound?.();
        if (good && index === 0) score();
        began += hop.ms;
        start = hop.to;
        index += 1;
        if (index === hops.length) {
          ball.current?.setAttribute("transform", place(home, home));
          setFlying(false);
          return;
        }
        hop = hops[index];
        t = (now - began) / hop.ms;
      }
      const mix = (i: 0 | 1 | 2) => start[i] + (hop.to[i] - start[i]) * t;
      ball.current?.setAttribute("transform", place([mix(0), mix(1) - 4 * hop.high * t * (1 - t), mix(2)], home));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  return (
    <>
      <g transform={court.hoop} className={styles.hoop} data-cheer={cheer || undefined}>
        <PaperHoop />
        {made > 0 && (
          <text x="53" y="50" textAnchor="middle" fontFamily="var(--font-cut)" fontSize="27" fill="var(--ink)">{made}</text>
        )}
        {cheer && (
          <text x="50" y="-14" textAnchor="middle" className={styles.pop} fontFamily="var(--font-hand)" fontSize="28" fill="var(--cream)">swish!</text>
        )}
      </g>
      <g ref={ball} transform={place(home, home)}>
        <Toy label={made ? `Shoot the basketball again, ${made} made` : "Shoot the basketball"} onUse={shoot}><Basketball shadow={!flying} /></Toy>
      </g>
    </>
  );
}

function place([x, y, size]: Point, home: Point) {
  return `translate(${x} ${y}) rotate(${Math.round((x - home[0]) * 0.9)}) scale(${size}) translate(-46 -46)`;
}
