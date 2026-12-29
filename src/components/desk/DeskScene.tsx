"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import Ball, { COMPACT_COURT, WIDE_COURT } from "./Ball";
import BlockYard from "./BlockYard";
import styles from "./desk.module.css";
import Flyer from "./Flyer";
import { useCatAndDrone, useWatching } from "./LiveCat";
import { zoomInto } from "./motion";
import {
  Album, Cat, Drone, Envelope, Guitar, Keyboard, Lamp, LampLight, LandingPad, Monitor, Mug,
  Notebook, PencilCup, Pennant, PhotoFrame, Radio, Resume, SeattleWindow, StickyNote, TravelMap,
} from "./objects";
import { useSeattle } from "./seattle";
import { type SongId, SONGS } from "./songs";
import { sound, soundStore } from "./sound";
import { Movable, Toy } from "./Toy";

function Place({ x, y, s = 1, r = 0, children }: {
  x: number; y: number; s?: number; r?: number; children: React.ReactNode;
}) {
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;
}

/** A desk object that opens a page: the camera moves into it first. */
function Spot({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      aria-label={label}
      className={styles.spot}
      onClick={(e) => {
        // Leave new-tab clicks to the browser.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        zoomInto(e.currentTarget, () => router.push(href));
      }}
    >
      {children}
    </Link>
  );
}

function LampSwitch() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Toy label={theme === "dark" ? "Turn the lamp off (day)" : "Turn the lamp on (night)"} onUse={toggleTheme}>
      <Lamp />
    </Toy>
  );
}

function PettableCat({ mood, onPet }: { mood: React.ComponentProps<typeof Cat>["mood"]; onPet: () => void }) {
  const cat = useWatching();
  return (
    <g ref={cat}>
      <Toy label="Pet the cat" onUse={onPet}><Cat mood={mood} /></Toy>
    </g>
  );
}

/** Restarts a short CSS animation each time `play` is called. */
function useShake(ms: number) {
  const [shaking, setShaking] = useState(false);
  useEffect(() => {
    if (!shaking) return;
    const timer = setTimeout(() => setShaking(false), ms);
    return () => clearTimeout(timer);
  }, [shaking, ms]);
  return [shaking || undefined, () => setShaking(true)] as const;
}

function PlayGuitar() {
  const [shaking, shake] = useShake(700);
  return (
    <g className={styles.shaker} data-on={shaking}>
      <Toy label="Strum the guitar" onUse={() => { sound.strum(); shake(); }}><Guitar /></Toy>
    </g>
  );
}

function PlaySticks() {
  const [shaking, shake] = useShake(600);
  return (
    <g className={styles.shaker} data-on={shaking}>
      <Toy label="Tap the drumsticks" onUse={() => { sound.drums(); shake(); }}><PencilCup /></Toy>
    </g>
  );
}

function PlayKeyboard() {
  const [down, setDown] = useState(-1);
  const [next, setNext] = useState(0);
  useEffect(() => {
    if (down < 0) return;
    const timer = setTimeout(() => setDown(-1), 260);
    return () => clearTimeout(timer);
  }, [down]);

  return (
    <Toy
      label="Play the keyboard"
      onUse={(e) => {
        let key = next;
        if ("clientX" in e && e.detail > 0) {
          // A click plays the key under the pointer; Enter walks up the scale.
          const box = e.currentTarget.getBoundingClientRect();
          key = Math.floor((((e.clientX - box.left) / box.width) * 200 - 14) / 14.3);
          key = Math.min(11, Math.max(0, key));
        }
        setNext((key + 1) % 12);
        setDown(key);
        sound.key(key);
      }}
    >
      <Keyboard down={down} />
    </Toy>
  );
}

/** The radio is the volume knob for everything on the desk. */
function SoundSwitch({ size = 22, y = 126 }: { size?: number; y?: number }) {
  const on = useSyncExternalStore(soundStore.subscribe, soundStore.get, () => true);
  return (
    <Toy label="Desk sounds" pressed={on} onUse={soundStore.toggle}>
      <Radio on={on} />
      <text x="80" y={y} textAnchor="middle" fontFamily="var(--font-hand)" fontSize={size} fill="var(--desk-note)">sound {on ? "on" : "off"}</text>
    </Toy>
  );
}

type Spread = { x: number; y: number; step: number; tag: string };

/** The records in a pile, or side by side at `spread`. The first song is on top. */
function sleeve(index: number, spread: Spread | null) {
  const turn = (spread ? [-3, 1, 3] : [-6, 1, 6])[index];
  const [x, y] = spread ? [spread.x + index * spread.step, spread.y + [16, 8, 6][index]] : [index * 17, [12, 6, 2][index]];
  return `translate(${x}px, ${y}px) rotate(${turn}deg)`;
}

/** A click spreads the pile out; then pull a record to see where to listen. 晴天 means "sunny day", so it stops the rain. */
function RecordRack({ playing, onPlay, spread }: {
  playing: SongId | null;
  onPlay: (id: SongId | null) => void;
  /** Where the records go when they are spread out, and the "Listen on Spotify" slip across them. */
  spread: Spread;
}) {
  const [open, setOpen] = useState(false);
  const song = SONGS.find((s) => s.id === playing);
  return (
    <g>
      <Toy
        label="Spread out the records"
        pressed={open}
        onUse={() => {
          sound.block();
          if (open) onPlay(null);
          setOpen(!open);
        }}
      >
        {open && (
          <text x="70" y="112" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="26" fill="var(--desk-note)">put back</text>
        )}
        <path d="M-12 -44 H156 V128 H-12 Z" fill="transparent" />
      </Toy>
      {SONGS.map((s, i) => (
        <g
          key={s.id}
          style={{ transform: sleeve(i, open ? spread : null) }}
          className={styles.record}
          data-pile={!open || undefined}
          data-out={s.id === playing || undefined}
        >
          {open ? (
            <Toy
              label={`${s.title} by ${s.artist}`}
              pressed={s.id === playing}
              onUse={() => {
                if (s.id !== playing) sound.needle();
                onPlay(s.id === playing ? null : s.id);
              }}
            >
              <Album song={s.id} />
            </Toy>
          ) : (
            <Album song={s.id} />
          )}
        </g>
      )).reverse()}
      {song && (
        <g transform={spread.tag}>
          <a href={song.href} target="_blank" rel="noopener noreferrer" className={styles.tag} aria-label={`Listen to ${song.title} on Spotify`}>
            <path d="M3 5 H341 V47 H3 Z" fill="var(--shadow)" />
            <path d="M0 0 H338 V42 H0 Z" fill="var(--cream)" />
            <text x="14" y="28" fontSize="20" fill="var(--ink)" fontFamily="var(--font-body), sans-serif">
              {song.title}
              <tspan x="324" textAnchor="end" textDecoration="underline">Listen on Spotify</tspan>
            </text>
          </a>
        </g>
      )}
    </g>
  );
}

/** A handwritten hint with an arrow to the marker on its left. */
function TapToFly({ x, y, size = 26 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className={styles.startHere} fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round">
      <text x="0" y="0" fontFamily="var(--font-hand)" fontSize={size} fill="var(--ink)" stroke="none">tap to fly</text>
      <path d="M-8 -8 C-20 -4 -32 -5 -44 -12 M-33 -18 L-45 -12 L-36 -2" />
    </g>
  );
}

function MarkerPad({ onUse }: { onUse: () => void }) {
  return <Toy label="Tap the landing marker: the drone flies around the page and lands on it" onUse={onUse}><LandingPad /></Toy>;
}

/** Drawn wider than the scene, for windows that are wider than it. */
function DeskTop({ w, back, front, h }: { w: number; back: number; front: number; h: number }) {
  return (
    <>
      <path d={`M${-w} ${back - 12} H${w * 2} V${back + 3} H${-w} Z`} fill="var(--shadow)" />
      <path d={`M${-w} ${back + 3} H0 L${w * 0.4} ${back - 2} L${w} ${back + 2} H${w * 2} V${front} H${-w} Z`} fill="var(--wood)" />
      <path
        d={`M${-w} ${back + 62} L0 ${back + 50} C${w * 0.3} ${back + 40} ${w * 0.5} ${back + 66} ${w} ${back + 48} L${w * 2} ${back + 36} M${-w} ${front - 30} L0 ${front - 44} C${w * 0.25} ${front - 60} ${w * 0.7} ${front - 30} ${w} ${front - 52} L${w * 2} ${front - 70}`}
        stroke="var(--wood-line)" strokeWidth="3" fill="none"
      />
      <path d={`M${-w} ${front} H${w * 2} V${h} H${-w} Z`} fill="var(--wood-deep)" />
      <path d={`M${-w} ${front} H${w * 2} V${front + 7} H${-w} Z`} fill="var(--shadow)" />
    </>
  );
}

function StartHere({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className={styles.startHere} fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round">
      <text x="0" y="0" fontFamily="var(--font-hand)" fontSize="26" fill="var(--ink)" stroke="none">start here</text>
      <path d="M-8 -8 C-30 -10 -48 -22 -58 -44 M-62 -28 L-59 -46 L-43 -38" />
    </g>
  );
}

type Toys = {
  weather: ReturnType<typeof useSeattle> & { clear: boolean };
  pets: ReturnType<typeof useCatAndDrone>;
  playing: SongId | null;
  onPlay: (id: SongId | null) => void;
};

function WideScene({ weather, pets, playing, onPlay }: Toys) {
  return (
    <svg viewBox="0 20 1600 845" className={styles.wide} role="group" aria-label="Zeen's desk">
      <Place x={700} y={46} s={0.93}><SeattleWindow id="pane-wide" {...weather} /></Place>
      <Place x={1112} y={40}><Spot href="/experience" label="Experience: map of where I've been"><TravelMap /></Spot></Place>
      <Movable label="Pennant, number 30." x={1118} y={306} box={[20, 20, 1420, 470]}><Place x={0} y={0} r={-3}><Pennant /></Place></Movable>
      <Movable label="Sticky note: 2022, watched my first live NBA game on TV. Warriors won the championship. I peaked early as a fan." x={1286} y={296} box={[20, 20, 1420, 470]}><Place x={0} y={0} r={3}><StickyNote /></Place></Movable>
      <Place x={1462} y={250} r={3} s={0.8}><PlayGuitar /></Place>

      <DeskTop w={1600} back={628} front={858} h={865} />

      {/* Left: things to play with */}
      <g className={`${styles.aside} ${styles.farther}`}>
        <Place x={36} y={534} s={0.84}><BlockYard /></Place>
        <Place x={230} y={706}><MarkerPad onUse={pets.roam} /></Place>
        <g className={styles.beam} data-state={pets.drone}><LampLight d="M342 622 H372 L466 842 H236 Z" /></g>
        <ellipse cx="360" cy="716" rx="60" ry="6" fill="var(--shadow)" className={styles.hoverShadow} data-state={pets.drone} />
        <StartHere x={530} y={690} />
        <TapToFly x={522} y={800} />
      </g>

      {/* Middle: the computer, with work in front of it */}
      <Place x={520} y={486} r={-2}><Spot href="/about" label="About me"><PhotoFrame /></Spot></Place>
      <Place x={826} y={420}><Spot href="/projects" label="Projects"><Monitor /></Spot></Place>
      <Place x={836} y={317}><PettableCat mood={pets.mood} onPet={pets.pet} /></Place>
      <Place x={1112} y={606}><Mug /></Place>
      <Place x={772} y={686}><Spot href="/resume" label="Résumé"><Resume /></Spot></Place>
      <Place x={988} y={702}><Spot href="/blog" label="Blog"><Notebook /></Spot></Place>
      <Place x={1226} y={752} r={-3}><Spot href="/contact" label="Contact: say hi"><Envelope /></Spot></Place>
      <LampLight d="M1112 482 L1166 524 L1330 850 L960 850 Z" />
      <Place x={1092} y={430}><LampSwitch /></Place>

      {/* Right: music */}
      <Place x={1312} y={592}><PlaySticks /></Place>
      <Place x={1386} y={604}><PlayKeyboard /></Place>
      <Place x={1414} y={724}><SoundSwitch /></Place>
      <Place x={676} y={552} s={0.94}>
        <RecordRack playing={playing} onPlay={onPlay} spread={{ x: -204, y: 188, step: 98, tag: "translate(-220 264) scale(0.96)" }} />
      </Place>

      {/* These two fly over everything else, the drone on top. It visits the cat, up and to the right. */}
      <Ball court={WIDE_COURT} />
      <g className={`${styles.aside} ${styles.farther}`}>
        <Flyer state={pets.drone} x={242} y={550} s={0.86} visit={[366, -196]} land={[-8, 112]}>
          <Spot href="/experience/skydrop" label="SkyDrop: the drone and its landing marker"><Drone /></Spot>
        </Flyer>
      </g>
    </svg>
  );
}

function CompactScene({ weather, pets, playing, onPlay }: Toys) {
  return (
    <svg viewBox="0 0 800 1470" className={styles.compact} role="group" aria-label="Zeen's desk">
      <Place x={44} y={36} s={0.9}><SeattleWindow big id="pane-compact" {...weather} /></Place>
      <Place x={452} y={44} s={0.96}><Spot href="/experience" label="Experience: map of where I've been"><TravelMap big /></Spot></Place>
      <Movable label="Pennant, number 30." x={48} y={378} box={[10, 10, 620, 560]}><Place x={0} y={0} r={-3}><Pennant /></Place></Movable>
      <Place x={756} y={288} r={82} s={0.7}><PlayGuitar /></Place>

      <DeskTop w={800} back={748} front={1424} h={1470} />

      <Place x={44} y={576} r={-2}><Spot href="/about" label="About me"><PhotoFrame /></Spot></Place>
      <Place x={236} y={528}><Spot href="/projects" label="Projects"><Monitor /></Spot></Place>
      <Place x={246} y={425}><PettableCat mood={pets.mood} onPet={pets.pet} /></Place>
      <Place x={520} y={704}><Mug /></Place>
      <Place x={232} y={786} s={0.95}><Spot href="/resume" label="Résumé"><Resume /></Spot></Place>
      <Place x={440} y={802} s={0.95}><Spot href="/blog" label="Blog"><Notebook /></Spot></Place>
      <LampLight d="M562 600 L618 644 L780 1030 L410 1030 Z" />
      <Place x={542} y={548}><LampSwitch /></Place>
      <Place x={432} y={992} r={-3} s={1.12}><Spot href="/contact" label="Contact: say hi"><Envelope /></Spot></Place>

      {/* Things to play with */}
      <Place x={60} y={1270}><MarkerPad onUse={pets.roam} /></Place>
      <g className={styles.beam} data-state={pets.drone}><LampLight d="M178 1206 H210 L298 1406 H66 Z" /></g>
      <ellipse cx="196" cy="1280" rx="62" ry="6" fill="var(--shadow)" className={styles.hoverShadow} data-state={pets.drone} />

      <TapToFly x={348} y={1292} size={32} />

      {/* Music */}
      <Place x={616} y={984}><SoundSwitch size={32} y={140} /></Place>
      <Place x={704} y={1206}><PlaySticks /></Place>
      <Place x={440} y={1310} s={1.6}><PlayKeyboard /></Place>
      <Place x={56} y={806}>
        <RecordRack playing={playing} onPlay={onPlay} spread={{ x: -20, y: 178, step: 106, tag: "translate(-32 244) scale(1.45)" }} />
      </Place>

      <Ball court={COMPACT_COURT} />
      <Flyer state={pets.drone} x={72} y={1130} s={0.92} visit={[-60, -664]} land={[-16, 92]}>
        <Spot href="/experience/skydrop" label="SkyDrop: the drone and its landing marker"><Drone /></Spot>
      </Flyer>
    </svg>
  );
}

export default function DeskScene() {
  const seattle = useSeattle();
  const pets = useCatAndDrone();
  const [playing, setPlaying] = useState<SongId | null>(null);
  const toys = { weather: { ...seattle, clear: playing === "sunny" }, pets, playing, onPlay: setPlaying };

  return (
    <>
      <svg width="0" height="0" className={styles.defs} aria-hidden="true">
        <defs>
          <linearGradient id="desk-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE08A" stopOpacity="0.75" />
            <stop offset="1" stopColor="#FFD56B" stopOpacity="0.18" />
          </linearGradient>
        </defs>
      </svg>
      <WideScene {...toys} />
      <CompactScene {...toys} />
    </>
  );
}
