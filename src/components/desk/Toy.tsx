"use client";

import { useRef, useState } from "react";
import styles from "./desk.module.css";

/** Something on the desk that reacts to a click or to Enter and Space. */
export function Toy({ label, pressed, onUse, children }: {
  label: string;
  pressed?: boolean;
  onUse: (event: React.MouseEvent<SVGGElement> | React.KeyboardEvent<SVGGElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      className={styles.spot}
      // Keeps the focus ring for keyboards only.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onUse}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        if (!e.repeat) onUse(e);
      }}
    >
      {children}
    </g>
  );
}

/** Paper on the wall that can be picked up and stuck somewhere else. */
export function Movable({ label, x, y, box, children }: {
  label: string;
  x: number;
  y: number;
  /** Left, top, right and bottom limits for the paper's corner. */
  box: [number, number, number, number];
  children: React.ReactNode;
}) {
  const [at, setAt] = useState({ x, y });
  const grab = useRef<{ x: number; y: number; scale: number } | null>(null);
  const [held, setHeld] = useState(false);

  function moveTo(nx: number, ny: number) {
    setAt({ x: Math.min(box[2], Math.max(box[0], nx)), y: Math.min(box[3], Math.max(box[1], ny)) });
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${label} Use the arrow keys to move it.`}
      className={styles.movable}
      onMouseDown={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        const step = ({ ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] } as Record<string, number[]>)[e.key];
        if (!step) return;
        e.preventDefault();
        moveTo(at.x + step[0], at.y + step[1]);
      }}
      data-held={held || undefined}
      transform={`translate(${at.x} ${at.y})`}
      onPointerDown={(e) => {
        const scale = e.currentTarget.ownerSVGElement?.getScreenCTM()?.a ?? 1;
        grab.current = { x: e.clientX / scale - at.x, y: e.clientY / scale - at.y, scale };
        e.currentTarget.setPointerCapture(e.pointerId);
        setHeld(true);
      }}
      onPointerMove={(e) => {
        const g = grab.current;
        if (!g) return;
        moveTo(e.clientX / g.scale - g.x, e.clientY / g.scale - g.y);
      }}
      onLostPointerCapture={() => {
        grab.current = null;
        setHeld(false);
      }}
    >
      <g className={styles.lift}>{children}</g>
    </g>
  );
}
