"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Block, BLOCK_KINDS, type BlockKind } from "./objects";
import { sound } from "./sound";
import { Toy } from "./Toy";
import styles from "./desk.module.css";

/** Each block is four characters: column, row, height and kind. This is the little tree. */
const START = "000g 100g 010g 200g 110g 210g 001w 201s 002w 003l 103l 013l 004l";
const TOP = 4;
const KEY = "desk-blocks";
const CHANGED = "deskblocks";

const NAMES: Record<BlockKind, string> = { g: "grass", w: "wood", s: "stone", l: "leaves" };

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved && saved.split(" ").every((b) => /^[0-2][01][0-4][gwsl]$/.test(b)) ? saved : START;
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

  function add(i: number, j: number) {
    const taken = new Set(blocks.filter((b) => b.i === i && b.j === j).map((b) => b.k));
    let k = 0;
    while (taken.has(k)) k += 1;
    if (k <= TOP) {
      sound.block();
      save(`${saved} ${i}${j}${k}${kind}`);
    }
    // A column five high makes every block jump.
    if (taken.size >= TOP) {
      sound.cheer();
      setParty(true);
    }
  }

  return (
    <g>
      <path d="M-4 152 L52 126 H112 L150 156 L84 190 H58 Z" fill="var(--shadow)" />
      {blocks.map((b) => (
        <g
          key={b.id}
          transform={`translate(${28 + (b.i - b.j) * 28} ${96 + (b.i + b.j) * 13 - b.k * 32})`}
          className={styles.block}
          onClick={() => add(b.i, b.j)}
        >
          <g className={party ? styles.jump : undefined} style={{ animationDelay: `${(b.i + b.j) * 0.08 + b.k * 0.05}s` }}>
            <Block kind={b.kind} />
          </g>
        </g>
      ))}
      {/* The same six columns for keyboards and screen readers. */}
      {COLUMNS.map(([i, j]) => (
        <g key={`${i}${j}`} className={styles.column} transform={`translate(${28 + (i - j) * 28} ${96 + (i + j) * 13})`}>
          <Toy label={`Stack a ${NAMES[kind]} block on column ${i + 1}, row ${j + 1}`} onUse={() => add(i, j)}>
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
            <text x="38" y="103" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="23" fill="var(--ink)">start over</text>
          </Toy>
        )}
      </g>
    </g>
  );
}
