"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Block, BLOCK_KINDS, type BlockKind } from "./objects";
import { sound } from "./sound";
import { Toy } from "./Toy";
import styles from "./desk.module.css";

/** Each block is four characters: column, row, height and kind. This is the little tree. */
const START = "000g 100g 010g 200g 110g 210g 001w 201s 002w 003l 103l 013l 004l";
/** The highest level a block can sit on. */
const TOP = 5;
/** This many blocks in one column make every block jump. */
const TALL = 5;
const KEY = "desk-blocks";
const CHANGED = "deskblocks";

const NAMES: Record<BlockKind, string> = { g: "grass", w: "wood", s: "stone", l: "leaves" };

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved && saved.split(" ").every((b) => /^[0-3][0-2][0-5][gwsl]$/.test(b)) ? saved : START;
  } catch {
    return START;
  }
}

function save(blocks: string) {
  try {
    if (blocks === START) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, blocks);
  } catch {
    // Storage is blocked: nothing to keep.
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const COLUMNS = [[0, 0], [1, 0], [0, 1], [2, 0], [1, 1], [2, 1]];

/** Visitors can stack more blocks. What they build stays in their own browser. */
export default function BlockYard() {
  const saved = useSyncExternalStore(subscribe, read, () => START);
  const [kind, setKind] = useState<BlockKind>("w");
  const [party, setParty] = useState(false);

  useEffect(() => {
    if (!party) return;
    const timer = setTimeout(() => setParty(false), 1500);
    return () => clearTimeout(timer);
  }, [party]);

  // Back to front, so nearer blocks cover farther ones.
  const blocks = useMemo(
    () =>
      saved
        .split(" ")
        .map((b) => ({ id: b, i: +b[0], j: +b[1], k: +b[2], kind: b[3] as BlockKind }))
        .sort((a, b) => a.i + a.j + a.k - (b.i + b.j + b.k) || a.k - b.k),
    [saved],
  );

  const taken = new Set(blocks.map((b) => b.id.slice(0, 3)));
  const free = (i: number, j: number, k: number) => i <= 3 && j <= 2 && i + j <= 3 && k <= TOP && !taken.has(`${i}${j}${k}`);

  function put(i: number, j: number, k: number) {
    sound.block();
    save(`${saved} ${i}${j}${k}${kind}`);
    if (blocks.filter((b) => b.i === i && b.j === j).length + 1 >= TALL) {
      sound.cheer();
      setParty(true);
    }
  }

  /** First free place in a column from height `k` up, or anywhere in it once the top is reached. */
  function stack(i: number, j: number, k: number) {
    for (let h = k; h <= TOP; h++) if (free(i, j, h)) return put(i, j, h);
    for (let h = 0; h < k; h++) if (free(i, j, h)) return put(i, j, h);
  }

  /** A block goes against the face that was clicked, even with nothing under it. */
  function build(b: { i: number; j: number; k: number }, face?: string) {
    if (face === "left" && free(b.i, b.j + 1, b.k)) return put(b.i, b.j + 1, b.k);
    if (face === "right" && free(b.i + 1, b.j, b.k)) return put(b.i + 1, b.j, b.k);
    stack(b.i, b.j, b.k + 1);
  }

  /** From the keyboard: on top of whatever the column already holds. */
  function pile(i: number, j: number) {
    stack(i, j, Math.max(-1, ...blocks.filter((b) => b.i === i && b.j === j).map((b) => b.k)) + 1);
  }

  return (
    <g>
      <path d="M-4 152 L52 126 H112 L150 156 L84 190 H58 Z" fill="var(--shadow)" />
      {blocks.map((b) => (
        <g
          key={b.id}
          transform={`translate(${28 + (b.i - b.j) * 28} ${96 + (b.i + b.j) * 13 - b.k * 32})`}
          className={styles.block}
          onClick={(e) => build(b, (e.target as SVGElement).dataset.face)}
        >
          <g className={party ? styles.jump : undefined} style={{ animationDelay: `${(b.i + b.j) * 0.08 + b.k * 0.05}s` }}>
            <Block kind={b.kind} />
          </g>
        </g>
      ))}
      {/* The same six columns for keyboards and screen readers. */}
      {COLUMNS.map(([i, j]) => (
        <g key={`${i}${j}`} className={styles.column} transform={`translate(${28 + (i - j) * 28} ${96 + (i + j) * 13})`}>
          <Toy label={`Stack a ${NAMES[kind]} block on column ${i + 1}, row ${j + 1}`} onUse={() => pile(i, j)}>
            <path d="M0 13 L28 0 L56 13 L28 26 Z" />
          </Toy>
        </g>
      ))}

      <g transform="translate(172 78)">
        {BLOCK_KINDS.map((k, n) => (
          <g key={k} transform={`translate(${(n % 2) * 40} ${Math.floor(n / 2) * 42}) scale(0.58)`}>
            <Toy label={`Use ${NAMES[k]}`} pressed={k === kind} onUse={() => setKind(k)}>
              <circle cx="28" cy="29" r="35" fill={k === kind ? "var(--yolk)" : "transparent"} />
              <Block kind={k} />
            </Toy>
          </g>
        ))}
        {saved !== START && (
          <Toy label="Put the blocks back" onUse={() => { sound.block(); save(START); }}>
            <path d="M-8 82 H84 V110 H-8 Z" fill="transparent" />
            <text x="38" y="103" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="23" fill="var(--desk-note)">start over</text>
          </Toy>
        )}
      </g>
    </g>
  );
}
