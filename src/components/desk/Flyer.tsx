"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./desk.module.css";
import { type DroneState, ROAM_MS } from "./LiveCat";

type XY = [number, number];

/** Moves by the offsets its scene gives it; see `.flyer`. `x`, `y` and `s` place the drone where it hovers. */
export default function Flyer({ state, x, y, s, visit, land, children }: {
  state: DroneState; x: number; y: number; s: number; visit: XY; land: XY; children: React.ReactNode;
}) {
  const drone = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const g = drone.current;
    if (state !== "roam" || !g?.getClientRects().length) return;
    const tour = g.animate(flight(g, [x + 135 * s, y + 62 * s], [150 * s, 64 * s]), { duration: ROAM_MS });
    return () => tour.cancel();
  }, [state, x, y, s]);

  const offsets = { "--visit-x": `${visit[0]}px`, "--visit-y": `${visit[1]}px`, "--land-x": `${land[0]}px`, "--land-y": `${land[1]}px` };
  return (
    <g ref={drone} className={styles.flyer} data-state={state} style={offsets as React.CSSProperties}>
      <g className={styles.bob}>
        <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
      </g>
    </g>
  );
}

/** A loop through every part of the page on screen, from wherever the drone is back to its hover. */
function flight(g: SVGGElement, middle: XY, half: XY): Keyframe[] {
  const now = new DOMMatrix(getComputedStyle(g).transform);
  // The wide desk moves the drone's group aside, so measure from the group.
  const toScene = (g.parentElement as unknown as SVGGraphicsElement).getScreenCTM()!.inverse();
  const page = g.closest("main")!.getBoundingClientRect();
  const a = new DOMPoint(Math.max(0, page.left), Math.max(0, page.top)).matrixTransform(toScene);
  const b = new DOMPoint(Math.min(innerWidth, page.right), Math.min(innerHeight, page.bottom)).matrixTransform(toScene);

  const areas = [[0.08, 0.1], [0.5, 0.25], [0.92, 0.1], [0.9, 0.85], [0.5, 0.75], [0.1, 0.6]];
  // Around the page one way or the other, starting anywhere.
  const first = Math.floor(Math.random() * areas.length);
  const way = Math.random() < 0.5 ? 1 : 5;
  const within = (lo: number, hi: number, pad: number, at: number) => lo + pad + Math.max(0, hi - lo - 2 * pad) * at;
  const wobble = (at: number) => Math.min(1, Math.max(0, at + (Math.random() - 0.5) * 0.2));
  const stops: XY[] = [
    [now.e, now.f],
    ...areas.map((_, i): XY => {
      const [fx, fy] = areas[(first + i * way) % areas.length];
      return [within(a.x, b.x, half[0], wobble(fx)) - middle[0], within(a.y, b.y, half[1], wobble(fy)) - middle[1]];
    }),
    [0, 0],
  ];

  // Wide turns stay on the page too.
  const keep = (axis: 0 | 1, lo: number, hi: number, v: number) =>
    Math.max(Math.min(lo + half[axis] - middle[axis], stops[0][axis], 0), Math.min(Math.max(hi - half[axis] - middle[axis], stops[0][axis], 0), v));

  // A smooth line through the stops, then points along it at an even speed.
  const line: XY[] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const [p, q, r, t] = [stops[i - 1] ?? stops[i], stops[i], stops[i + 1], stops[i + 2] ?? stops[i + 1]];
    for (let k = 0; k < 24; k++) {
      line.push([
        keep(0, a.x, b.x, curve(p[0], q[0], r[0], t[0], k / 24)),
        keep(1, a.y, b.y, curve(p[1], q[1], r[1], t[1], k / 24)),
      ]);
    }
  }
  line.push([0, 0]);
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = far[far.length - 1];

  const FRAMES = 130;
  let seg = 0;
  const path = Array.from({ length: FRAMES + 1 }, (_, i): XY => {
    const d = total * easeEnds(i / FRAMES);
    while (seg < line.length - 2 && far[seg + 1] < d) seg++;
    const part = Math.min(1, (d - far[seg]) / (far[seg + 1] - far[seg] || 1));
    return [line[seg][0] + (line[seg + 1][0] - line[seg][0]) * part, line[seg][1] + (line[seg + 1][1] - line[seg][1]) * part];
  });

  return path.map(([px, py], i) => {
    // Leans the way it is going.
    const across = (path[Math.min(FRAMES, i + 3)][0] - path[Math.max(0, i - 3)][0]) / (b.x - a.x);
    const lean = Math.max(-16, Math.min(16, across * 95));
    return {
      transform: `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(${middle[0]}px, ${middle[1]}px) rotate(${lean.toFixed(1)}deg) translate(${-middle[0]}px, ${-middle[1]}px)`,
    };
  });
}

/** Catmull-Rom from q to r. */
function curve(p: number, q: number, r: number, t: number, k: number) {
  return 0.5 * (2 * q + (r - p) * k + (2 * p - 5 * q + 4 * r - t) * k * k + (3 * q - p - 3 * r + t) * k * k * k);
}

/** Speeds up, holds, slows down. */
function easeEnds(t: number) {
  const a = 0.14;
  if (t < a) return (t * t) / (2 * a * (1 - a));
  if (t > 1 - a) return 1 - (1 - t) ** 2 / (2 * a * (1 - a));
  return (t - a / 2) / (1 - a);
}
