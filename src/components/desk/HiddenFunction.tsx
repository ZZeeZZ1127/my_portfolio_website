"use client";

import { useState } from "react";
import { Cut } from "./objects";
import styles from "./pages.module.css";

const NODES: { id: string; x: number; y: number; hidden?: boolean }[] = [
  { id: "a", x: 210, y: 12 },
  { id: "b", x: 118, y: 92 },
  { id: "c", x: 330, y: 132 },
  { id: "e", x: 118, y: 182, hidden: true },
  { id: "f", x: 48, y: 262, hidden: true },
  { id: "g", x: 188, y: 262, hidden: true },
  { id: "h", x: 118, y: 342, hidden: true },
  { id: "d", x: 226, y: 430 },
];

const EDGES: [string, string][] = [
  ["a", "b"], ["a", "c"], ["b", "e"], ["e", "f"], ["e", "g"],
  ["f", "h"], ["g", "h"], ["h", "d"], ["c", "d"],
];

const at = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function HiddenFunction() {
  const [found, setFound] = useState(false);

  return (
    <figure className={styles.demo}>
      <svg
        viewBox="0 0 460 490"
        role="img"
        aria-label={
          found
            ? "A control flow graph with four connected blocks highlighted as one hidden function"
            : "A control flow graph of eight connected blocks"
        }
      >
        <defs>
          {(["sheet-ink", "ink"] as const).map((c) => (
            <marker key={c} id={`flow-${c}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill={`var(--${c})`} />
            </marker>
          ))}
        </defs>
        {found && (
          <path d="M96 164 L226 160 L306 250 L300 316 L212 402 L98 400 L22 318 L20 246 Z" fill="var(--yolk)" stroke="var(--edge-dark)" strokeWidth="2" strokeDasharray="7 7" />
        )}
        {EDGES.map(([from, to]) => {
          const p = at[from];
          const q = at[to];
          const color = found && p.hidden && q.hidden ? "ink" : "sheet-ink";
          return (
            <path
              key={from + to}
              d={`M${p.x + 45} ${p.y + 40} L${q.x + 45} ${q.y - 5}`}
              stroke={`var(--${color})`}
              strokeWidth="3"
              markerEnd={`url(#flow-${color})`}
            />
          );
        })}
        {NODES.map((n, i) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y}) rotate(${i % 2 ? 1.5 : -1.5} 45 20)`}>
            <Cut d="M0 2 L90 0 L91 38 L2 41 Z" fill={found && n.hidden ? "var(--orange)" : "var(--rain-blue)"} lift={4} />
            <path d="M14 14 H62 M14 26 H46" stroke="var(--cream)" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
        {found && (
          <g fontFamily="var(--font-hand)" fontSize="22" fill="var(--sheet-ink)">
            <text x="2" y="156">one way in</text>
            <text x="78" y="432">one way out</text>
          </g>
        )}
      </svg>
      <figcaption>
        <button type="button" aria-pressed={found} onClick={() => setFound(!found)} className={styles.button}>
          {found ? "Hide it again" : "Find the hidden function"}
        </button>
        <span>
          {found
            ? "These four blocks used to be a separate function."
            : "One small function was copied into this one. Can you spot it?"}{" "}
          A drawing, not real output.
        </span>
      </figcaption>
    </figure>
  );
}
