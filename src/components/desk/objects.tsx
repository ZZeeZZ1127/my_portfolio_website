/**
 * Cut-paper objects for the desk scene.
 *
 * Each object draws itself from (0, 0) in its own coordinates, so a scene can
 * place it with a transform and later steps can animate it on its own. Colours
 * come from the CSS variables in desk.module.css, which switch at night.
 */

import styles from "./desk.module.css";
import { outline, PLACES, projection } from "./map";
import type { CatMood } from "./LiveCat";
import type { Sky } from "./seattle";
import type { SongId } from "./songs";

const HAND = "var(--font-hand)";
const CUT = "var(--font-cut)";
const HANZI = '"Kaiti SC", STKaiti, KaiTi, "Songti SC", serif';

/** Lettering that floats over other things. */
const OUTLINED = { stroke: "#26302b", strokeWidth: 5, strokeLinejoin: "round", paintOrder: "stroke" } as const;

/** One sheet of paper: a flat offset shadow, the shape, and a thin light edge. */
export function Cut({
  d,
  fill,
  lift = 5,
}: {
  d: string;
  fill: string;
  lift?: number;
}) {
  return (
    <>
      <path d={d} fill="var(--shadow)" transform={`translate(${lift * 0.6} ${lift})`} />
      <path d={d} fill={fill} stroke="var(--edge)" strokeWidth="1.2" />
    </>
  );
}

/* ── Wall ─────────────────────────────────────────────── */

const FIRS = [
  [18, 236, 1],
  [58, 246, 0.8],
  [262, 240, 0.9],
  [306, 232, 1.15],
] as const;

const RAIN = Array.from({ length: 34 }, (_, i) => ({
  x: 24 + ((i * 97) % 318),
  y: 26 + ((i * 61) % 226),
  l: 12 + ((i * 7) % 12),
}));

const STARS = [[40, 40], [92, 28], [138, 62], [210, 34], [248, 92], [316, 40], [334, 104], [66, 92], [176, 96], [296, 128]];

/** Rain is Seattle's default. `clear` parts the clouds. */
export function SeattleWindow({ id, big = false, sky = "day", across = 0.75, time = "", clear = false }: {
  id: string;
  /** Larger lettering, for phones. */
  big?: boolean;
  sky?: Sky; across?: number; time?: string; clear?: boolean;
}) {
  const x = 38 + across * 284;
  const y = 104 - Math.sin(across * Math.PI) * 58;
  return (
    <g>
      <Cut d="M-14 -12 L374 -16 L378 314 L-16 312 Z" fill="var(--cream)" lift={9} />
      <clipPath id={id}>
        <path d="M10 10 H350 V290 H10 Z" />
      </clipPath>
      <path d="M10 10 H350 V290 H10 Z" fill="var(--rain-deep)" />
      {/* Drawn once the visitor's browser knows the time, so night never starts out as day. */}
      {time && (
        <g clipPath={`url(#${id})`} className={styles.view} data-sky={sky} data-clear={clear || undefined}>
          <path d="M10 10 H350 V290 H10 Z" fill="var(--sky)" />
          <g className={styles.stars} fill="var(--moon)">
            {STARS.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="1.8" />)}
          </g>
          <g transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`}>
            <g className={styles.rays}>
              {Array.from({ length: 10 }, (_, i) => (
                <path key={i} d="M-5 -31 L0 -46 L5 -31 Z" fill="var(--moon)" transform={`rotate(${i * 36})`} />
              ))}
            </g>
            <circle r="24" fill="var(--moon)" />
          </g>
          <path
            className={styles.cloudLeft}
            d="M-10 74 C20 44 62 52 78 66 C104 36 152 48 160 78 C182 74 196 88 190 104 H-10 Z"
            fill="var(--cloud)"
          />
          <path className={styles.cloudRight} d="M196 60 C214 34 252 38 262 56 C292 48 320 62 318 82 H190 C182 74 186 64 196 60 Z" fill="var(--cloud)" />
          {/* Mount Rainier */}
          <path d="M60 236 L150 146 L172 128 L196 126 L218 144 L330 236 Z" fill="var(--mountain)" />
          <path
            d="M128 168 L150 146 L172 128 L196 126 L218 144 L246 167 L224 162 L212 176 L194 158 L178 178 L162 160 L146 174 Z"
            fill="var(--snow)"
          />
          <path d="M-10 214 C60 196 120 222 180 208 C240 196 300 214 370 202 V300 H-10 Z" fill="var(--hill)" />
          {/* Space Needle */}
          <g fill="var(--needle)">
            <path d="M96 254 L107 120 H113 L124 254 H117 L110 176 L103 254 Z" />
            <path d="M82 108 C91 97 129 97 138 108 L127 119 H93 Z" />
            <path d="M97 99 L104 89 H116 L123 99 Z" />
            <path d="M108.5 90 L110 50 L111.5 90 Z" />
            <path d="M102 176 H118 V182 H102 Z" />
          </g>
          <path d="M91 109 H129" stroke="var(--window-light)" strokeWidth="3" strokeDasharray="5 4" />
          {/* City blocks */}
          <g fill="var(--needle)">
            <path d="M150 222 H172 V260 H150 Z M178 206 H198 V260 H178 Z M204 228 H232 V260 H204 Z" />
          </g>
          <path
            d="M155 230 H167 M155 239 H167 M183 214 H193 M183 224 H193 M183 234 H193 M210 236 H226"
            stroke="var(--window-light)"
            strokeWidth="3"
            strokeDasharray="4 4"
          />
          <path d="M-10 250 C70 234 150 256 230 244 C280 238 330 246 370 240 V300 H-10 Z" fill="var(--fir-back)" />
          {FIRS.map(([x, y, s]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) scale(${s})`}
              d="M20 -76 L34 -46 H28 L42 -18 H34 L50 14 H24 V50 H16 V14 H-10 L6 -18 H-2 L12 -46 H6 Z"
              fill="var(--fir)"
            />
          ))}
          <g className={styles.rain} stroke="var(--rain)" strokeWidth="2" strokeLinecap="round">
            {/* drawn twice, one window apart, so the fall can loop */}
            {[0, -240].map((dy) =>
              RAIN.map((r, i) => <path key={`${dy}${i}`} d={`M${r.x - dy * 0.3} ${r.y + dy} l${-r.l * 0.3} ${r.l}`} />),
            )}
          </g>
        </g>
      )}
      <path d="M175 8 H186 V292 H175 Z M8 146 H352 V156 H8 Z" fill="var(--cream)" />
      <Cut d="M-34 306 L396 302 L400 328 L-36 332 Z" fill="var(--cream-deep)" lift={7} />
      {time && (
        <text x="-18" y={big ? 326 : 324} fontFamily={HAND} fontSize={big ? 26 : 20} fill="#26302b">
          Seattle, {time}
        </text>
      )}
    </g>
  );
}

const project = projection(20, 62, 5.15, 6.3);
const US_PATH = outline(project);
const SEATTLE = project(PLACES.seattle);
const PORTLAND = project(PLACES.portland);
const BOZEMAN = project(PLACES.bozeman);
const CAMBRIDGE = project(PLACES.cambridge);
const CHENEY = project(PLACES.cheney);
const HOUSTON = project(PLACES.houston);

function Pin({ at: [x, y] }: { at: number[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L3 -7" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="4" cy="-9" r="5" fill="var(--orange)" stroke="var(--edge)" />
    </g>
  );
}

/** Where each name sits: normal, then the larger lettering for phones. */
const PLACE_NAMES = [
  ["Seattle", [8, 56], [6, 57]],
  ["Cheney", [62, 56], [82, 57]],
  ["Houston", [184, 188], [186, 194]],
  ["Portland", [28, 121], [14, 128]],
  ["Bozeman", [106, 92], [106, 98]],
  ["MIT", [300, 128], [294, 134]],
] as const;

export function TravelMap({ big = false }: { big?: boolean }) {
  return (
    <g>
      <Cut d="M0 4 L336 0 L340 226 L3 231 Z" fill="var(--cream)" lift={7} />
      <path d="M112 3 L114 229 M225 2 L227 228" stroke="var(--cream-deep)" strokeWidth="2" />
      <path d={US_PATH} fill="var(--moss-light)" stroke="var(--cream)" strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke="var(--route)" strokeWidth="2.4" strokeLinecap="round">
        {/* Every trip starts from Seattle. */}
        <path d={`M${SEATTLE.join(" ")} Q150 40 ${CAMBRIDGE.join(" ")}`} />
        <path d={`M${SEATTLE.join(" ")} L${CHENEY.join(" ")}`} />
        <path d={`M${SEATTLE.join(" ")} Q62 94 ${BOZEMAN.join(" ")}`} />
        <path d={`M${SEATTLE.join(" ")} Q130 110 ${HOUSTON.join(" ")}`} />
        <path d={`M${SEATTLE.join(" ")} L${PORTLAND.join(" ")}`} />
      </g>
      {[SEATTLE, PORTLAND, BOZEMAN, CAMBRIDGE, CHENEY, HOUSTON].map((p, i) => (
        <Pin key={i} at={p} />
      ))}
      <g fontFamily={HAND} fontSize={big ? 24 : 17} fill="var(--ink)">
        {PLACE_NAMES.map(([name, small, large]) => {
          const [x, y] = big ? large : small;
          return <text key={name} x={x} y={y}>{name}</text>;
        })}
        <text x="16" y={big ? 31 : 30} fontSize={big ? 29 : 25}>where I&apos;ve been</text>
      </g>
      <Tape x={134} y={-14} r={-3} />
    </g>
  );
}

export function Tape({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <path
      d="M0 2 L4 0 H66 L70 3 L68 22 L64 25 H3 L1 20 Z"
      transform={`translate(${x} ${y}) rotate(${r})`}
      fill="var(--yolk)"
      opacity="0.82"
    />
  );
}

export function Pennant() {
  return (
    <g>
      <Cut d="M0 0 L172 44 L2 92 Z" fill="var(--yolk)" />
      <path d="M8 11 L150 44 L10 81 Z" fill="var(--rain-blue)" />
      <text x="20" y="62" fontFamily={CUT} fontSize="50" fill="var(--yolk)">30</text>
      <circle cx="7" cy="8" r="4" fill="var(--ink)" />
      <circle cx="8" cy="84" r="4" fill="var(--ink)" />
    </g>
  );
}

export function StickyNote() {
  const lines = ["2022: watched my", "first live NBA game", "on TV. Warriors won", "the championship.", "I peaked early as a fan."];
  return (
    <g>
      <Cut d="M0 0 H172 L174 104 L156 124 L2 126 Z" fill="var(--yolk-light)" />
      <path d="M174 104 L153 103 L156 124 Z" fill="var(--yolk)" />
      <g fontFamily={HAND} fontSize="17" fill="var(--ink)">
        {lines.map((l, i) => (
          <text key={l} x="10" y={25 + i * 21}>{l}</text>
        ))}
      </g>
    </g>
  );
}

export function PaperHoop() {
  return (
    <g>
      <Cut d="M0 0 L104 -3 L106 74 L2 76 Z" fill="var(--cream)" />
      <path d="M32 24 H74 V56 H32 Z" fill="none" stroke="var(--rain-blue)" strokeWidth="5" />
      <g className={styles.net}>
        <Cut d="M24 68 H82 L72 132 L62 124 L53 134 L44 124 L34 132 Z" fill="var(--cream-deep)" lift={4} />
        <path d="M36 74 L44 120 M50 74 L53 124 M66 74 L61 120 M29 90 H78 M32 106 H75" stroke="var(--edge-dark)" strokeWidth="2" fill="none" />
      </g>
      <path d="M18 62 H88 V73 H18 Z" fill="var(--orange)" />
    </g>
  );
}

/* ── Desk: the four things that matter most ───────────── */

export function Drone() {
  return (
    <g>
      <g stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M92 92 L80 122 M178 92 L190 122 M66 122 H98 M172 122 H204" />
      </g>
      <Cut d="M30 46 L112 56 V74 L32 62 Z" fill="var(--rain-deep)" lift={4} />
      <Cut d="M240 46 L158 56 V74 L238 62 Z" fill="var(--rain-deep)" lift={4} />
      <Cut d="M22 30 H46 L48 66 H20 Z M224 30 H248 L250 66 H222 Z" fill="var(--ink-soft)" lift={3} />
      <g fill="var(--yolk)" stroke="var(--edge)">
        <path className={styles.blade} d="M34 26 C12 14 -26 14 -34 22 C-24 32 12 32 34 26 C56 14 92 14 102 22 C90 32 56 32 34 26 Z" />
        <path className={styles.blade} d="M236 26 C214 14 178 14 168 22 C180 32 214 32 236 26 C258 14 296 14 304 22 C294 32 258 32 236 26 Z" />
      </g>
      <circle cx="34" cy="25" r="5" fill="var(--ink)" />
      <circle cx="236" cy="25" r="5" fill="var(--ink)" />
      <Cut d="M96 42 C102 28 168 28 174 42 L184 76 C180 98 90 98 86 76 Z" fill="var(--cream)" lift={6} />
      <path d="M99 43 C108 34 162 34 171 43 L173 50 H97 Z" fill="var(--rain-blue)" />
      <circle cx="135" cy="73" r="17" fill="var(--ink)" />
      <circle cx="135" cy="73" r="10" fill="var(--rain-blue)" />
      <circle cx="140" cy="68" r="4" fill="var(--white)" />
    </g>
  );
}

/** ArUco marker, dictionary 4x4, id 0. White cells are 1. */
const ARUCO = ["1011", "0101", "0011", "0010"];

/** The marker seen straight on, 220 units square. */
export function MarkerFace() {
  return (
    <>
      <Cut d="M0 0 H220 V220 H0 Z" fill="var(--white)" lift={9} />
      <path d="M26 26 H194 V194 H26 Z" fill="var(--ink)" />
      {ARUCO.flatMap((row, y) =>
        [...row].map((bit, x) =>
          bit === "1" ? (
            <path key={`${x}${y}`} d={`M${54 + x * 28} ${54 + y * 28} h28.8 v28.8 h-28.8 Z`} fill="var(--white)" />
          ) : null,
        ),
      )}
    </>
  );
}

export function LandingPad() {
  return (
    <g transform="matrix(1 0 -0.22 0.62 34 0)">
      <MarkerFace />
    </g>
  );
}

export function Monitor() {
  return (
    <g>
      <Cut d="M112 178 H160 L168 226 H104 Z" fill="var(--ink-soft)" />
      <Cut d="M70 222 H204 L212 238 H62 Z" fill="var(--ink-soft)" />
      <Cut d="M0 4 C0 0 4 0 6 0 L268 -2 C272 -2 274 2 274 6 L276 184 C276 188 272 190 268 190 L6 192 C2 192 0 188 0 184 Z" fill="var(--ink-soft)" lift={8} />
      <path d="M13 12 H262 V176 H13 Z" fill="var(--screen)" />
      <text x="28" y="50" fontFamily={CUT} fontSize="35" fill="var(--screen-text)">projects</text>
      <Cut d="M28 66 H140 V146 H28 Z" fill="var(--cream)" lift={4} />
      <path d="M28 66 H140 V80 H28 Z" fill="var(--rain-blue)" />
      <path d="M44 128 L66 108 L88 117 L122 92" stroke="var(--moss)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="122" cy="92" r="6" fill="var(--orange)" />
      <Cut d="M124 98 H246 V164 H124 Z" fill="var(--yolk-light)" lift={4} />
      <path d="M124 98 H246 V112 H124 Z" fill="var(--yolk)" />
      <path d="M140 126 H204 M140 138 H222 M140 150 H186" stroke="var(--edge-dark)" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 158 l6 4 l-6 4 M40 166 h10" stroke="var(--screen-text)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Three pieces, each jointed to the end of the last, so a wag runs down to the tip. */
function Tail({ stripes = false }: { stripes?: boolean }) {
  return (
    <g transform="translate(212 92)">
      <g className={styles.wag}>
        <path d="M0 0 C16 1 25.5 8.5 29.8 18.8" />
        <g transform="translate(29.8 18.8)">
          <g className={styles.wag}>
            <path d="M0 0 C4.2 10.2 3.2 23.2 -1.8 35.2" />
            <g transform="translate(-1.8 35.2)">
              <g className={styles.wag}><path d="M0 0 C-6 14 0 26 12 24" /></g>
            </g>
            {stripes && <path d="M-2.8 5.2 L12.2 8.2 M-8.8 27.2 L7.2 31.2" stroke="var(--cat-dark)" strokeWidth="6" strokeLinecap="butt" />}
          </g>
        </g>
      </g>
    </g>
  );
}

export function Cat({ mood = "awake" }: { mood?: CatMood }) {
  const shut = mood === "asleep" || mood === "happy";
  return (
    <g>
      {/* tail hangs over the edge of the screen */}
      <g className={styles.tail} data-mood={mood} strokeWidth="17" strokeLinecap="round" fill="none">
        <g transform="translate(4 5)" className={styles.tailShadow}><Tail /></g>
        <g stroke="var(--cat)"><Tail stripes /></g>
      </g>
      <Cut d="M52 104 C48 58 92 32 146 34 C204 36 234 66 226 104 Z" fill="var(--cat)" lift={4} />
      <path d="M128 35 C126 46 130 56 136 62 L143 35 Z M158 36 C157 48 162 58 169 63 L174 40 Z M190 47 C188 58 194 68 201 72 L205 56 Z" fill="var(--cat-dark)" />
      {mood === "swipe" ? (
        <path className={styles.paw} d="M66 98 C40 112 18 112 -4 96" stroke="var(--cat)" strokeWidth="19" strokeLinecap="round" fill="none" />
      ) : (
        <Cut d="M58 92 C58 84 92 84 94 94 C95 106 60 108 58 100 Z" fill="var(--cat-light)" lift={3} />
      )}
      {/* head */}
      <Cut
        d="M16 58 L14 14 C22 14 34 22 41 30 C50 26 64 26 73 30 C80 21 92 13 100 13 L99 58 C98 82 80 94 58 94 C34 94 17 82 16 58 Z"
        fill="var(--cat)"
        lift={4}
      />
      <path d="M21 24 L23 42 L34 32 Z M94 23 L92 42 L81 32 Z" fill="var(--cat-light)" />
      <path d="M52 28 L54 44 H60 L62 28 Z M38 31 L43 43 L48 40 L46 28 Z M76 31 L71 43 L66 40 L68 28 Z" fill="var(--cat-dark)" />
      <path d="M40 74 C40 64 52 64 57 68 C62 64 75 64 75 74 C75 87 40 87 40 74 Z" fill="var(--cat-light)" />
      {shut ? (
        <path
          d={mood === "happy" ? "M29 61 C32 53 42 53 45 61 M70 61 C73 53 83 53 86 61" : "M29 57 C32 64 42 64 45 57 M70 57 C73 64 83 64 86 57"}
          stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" fill="none"
        />
      ) : (
        <g className={styles.eyes}>
          <ellipse cx="37" cy="58" rx="6.5" ry="8" fill="var(--ink)" />
          <ellipse cx="78" cy="58" rx="6.5" ry="8" fill="var(--ink)" />
          <circle cx="35" cy="55" r="2.4" fill="var(--white)" />
          <circle cx="76" cy="55" r="2.4" fill="var(--white)" />
        </g>
      )}
      <path d="M53 66 H62 L57.5 71 Z" fill="var(--cat-dark)" />
      <path d="M57.5 71 C57 77 50 78 48 74 M57.5 71 C58 77 65 78 67 74" stroke="var(--ink)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M30 71 L6 67 M30 76 L8 80 M85 71 L109 67 M85 76 L107 80" stroke="var(--cream)" strokeWidth="1.8" strokeLinecap="round" />
      {mood === "asleep" && (
        <g className={styles.zzz} fontFamily={HAND} fill="#fbf1d9" {...OUTLINED}>
          <text x="4" y="4" fontSize="22">z</text>
          <text x="-10" y="-14" fontSize="28">z</text>
        </g>
      )}
      {mood === "happy" && <text x="-26" y="2" className={styles.pop} fontFamily={HAND} fontSize="30" fill="#fbf1d9" {...OUTLINED}>prrr</text>}
    </g>
  );
}

export function Resume() {
  return (
    <g>
      <Cut d="M22 0 L196 5 L178 158 L0 148 Z" fill="var(--white)" lift={7} />
      <text x="36" y="38" fontFamily={CUT} fontSize="33" fill="var(--ink)" transform="rotate(2 36 38)">résumé</text>
      <path d="M32 58 L170 62 M30 74 L150 78 M28 90 L160 94 M26 106 L112 109 M24 122 L98 125" stroke="var(--edge-dark)" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(116 104) rotate(-4)"><Seal /></g>
    </g>
  );
}

export function Seal() {
  return (
    <g>
      <path d="M1 3 L20 0 L48 2 L51 14 L49 40 L38 42 L4 41 L0 28 L2 18 Z" fill="var(--seal)" />
      <path d="M6 7 H45 V36 H6 Z" fill="none" stroke="var(--white)" strokeWidth="1.8" />
      <text x="25.5" y="27" textAnchor="middle" fontFamily={CUT} fontSize="17" fill="var(--white)">H &amp; Z</text>
    </g>
  );
}

export function Notebook() {
  return (
    <g>
      <Cut d="M20 6 L196 0 L186 140 L0 144 Z" fill="var(--cream)" lift={9} />
      <Cut d="M18 0 L194 -6 L184 132 L-2 136 Z" fill="var(--rain-blue)" lift={3} />
      <path d="M18 0 L42 -1 L24 135 L-2 136 Z" fill="var(--rain-deep)" />
      <path d="M150 -5 L164 -5 L156 133 L142 133 Z" fill="var(--yolk)" />
      <text x="54" y="80" fontFamily={CUT} fontSize="46" fill="var(--white)" transform="rotate(-2 54 80)">blog</text>
    </g>
  );
}

export function PhotoFrame() {
  return (
    <g>
      <path d="M96 150 L132 176 L112 176 L84 158 Z" fill="var(--wood-deep)" />
      <Cut d="M0 3 L132 0 L134 168 L2 170 Z" fill="var(--yolk)" lift={7} />
      <path d="M11 13 H122 V158 H11 Z" fill="var(--white)" />
      <image href="/images/zeen-small.jpg" x="16" y="18" width="101" height="135" preserveAspectRatio="xMidYMin slice" />
      <path d="M16 18 H117 V153 H16 Z" fill="var(--night-tint)" />
      <g transform="translate(34 142) rotate(-3)">
        <Cut d="M0 0 H88 L86 30 H2 Z" fill="var(--cream)" lift={3} />
        <text x="44" y="21" textAnchor="middle" fontFamily={HAND} fontSize="23" fill="var(--ink)">about me</text>
      </g>
    </g>
  );
}

export function Envelope() {
  return (
    <g>
      <Cut d="M10 0 L150 4 L142 90 L0 84 Z" fill="var(--cream)" lift={6} />
      <path d="M10 0 L150 4 L78 52 Z" fill="var(--cream-deep)" stroke="var(--edge)" />
      <circle cx="79" cy="48" r="11" fill="var(--moss-light)" />
      <text x="70" y="80" textAnchor="middle" fontFamily={HAND} fontSize="24" fill="var(--ink)">say hi</text>
    </g>
  );
}

/* ── Desk: smaller, quieter things ────────────────────── */

export function Lamp() {
  return (
    <g>
      <Cut d="M120 214 H196 L204 230 H112 Z" fill="var(--moss-deep)" />
      <path d="M158 216 L178 108 L98 38" fill="none" stroke="var(--shadow)" strokeWidth="9" strokeLinejoin="round" transform="translate(4 5)" />
      <path d="M158 216 L178 108 L98 38" fill="none" stroke="var(--moss-deep)" strokeWidth="9" strokeLinejoin="round" />
      <circle cx="178" cy="108" r="9" fill="var(--yolk)" />
      <ellipse cx="50" cy="82" rx="22" ry="11" transform="rotate(40 50 82)" fill="var(--bulb)" />
      <Cut d="M84 22 L112 46 L88 108 L16 48 Z" fill="var(--yolk)" lift={5} />
      <path d="M84 22 L112 46 L104 66 L68 33 Z" fill="var(--yolk-deep)" />
    </g>
  );
}

export function LampLight({ d }: { d: string }) {
  return <path d={d} fill="url(#desk-beam)" style={{ opacity: "var(--lit)", pointerEvents: "none" }} />;
}

export function Radio({ on = true }: { on?: boolean }) {
  return (
    <g>
      <path d="M122 8 L152 -42" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="152" cy="-42" r="5" fill="var(--yolk)" />
      <Cut d="M6 10 C6 2 12 2 16 2 L146 0 C154 0 156 6 156 12 L158 88 C158 94 154 96 148 96 L12 98 C6 98 3 94 4 88 Z" fill="var(--moss-light)" lift={6} />
      <circle cx="48" cy="52" r="32" fill="var(--cream)" />
      <circle cx="48" cy="52" r="23" fill="none" stroke="var(--edge-dark)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
      <circle cx="48" cy="52" r="11" fill="none" stroke="var(--edge-dark)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
      <path d="M92 20 H144 V48 H92 Z" fill="var(--yolk-light)" />
      <path d="M100 28 V36 M110 28 V40 M120 28 V36 M130 28 V40" stroke="var(--edge-dark)" strokeWidth="2.5" />
      <path d={on ? "M124 22 V46" : "M97 22 V46"} stroke="var(--orange)" strokeWidth="3" />
      <circle cx="105" cy="70" r="10" fill="var(--ink-soft)" />
      <circle cx="133" cy="70" r="10" fill="var(--ink-soft)" />
    </g>
  );
}

/** One record, 104 units wide, with the disc peeking out of the top. */
export function Album({ song }: { song: SongId }) {
  return (
    <g>
      <g className={styles.disc}>
        <circle cx="52" cy="6" r="44" fill="var(--vinyl)" />
        <path d="M20 -8 A35 35 0 0 1 40 -27 M28 -4 A26 26 0 0 1 43 -18" stroke="var(--edge)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {song === "sunny" && (
        <>
          <Cut d="M0 0 H104 V104 H0 Z" fill="var(--yolk)" />
          <path d="M58 60 C54 76 58 90 54 104" stroke="var(--moss)" strokeWidth="5" fill="none" />
          <g fill="var(--yolk-light)">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="58" cy="41" rx="8.5" ry="13" transform={`rotate(${a} 58 54)`} />
            ))}
          </g>
          <circle cx="58" cy="54" r="8" fill="var(--orange)" />
          <text x="8" y="26" fontFamily={HANZI} fontSize="24" fill="var(--ink)">晴天</text>
        </>
      )}
      {song === "story" && (
        <>
          <Cut d="M0 0 H104 V104 H0 Z" fill="var(--rain-blue)" />
          <path d="M52 60 C40 48 24 50 14 54 V88 C26 82 42 82 52 92 C62 82 78 82 90 88 V54 C80 50 64 48 52 60 Z" fill="var(--cream)" />
          <path d="M52 60 V92" stroke="var(--edge-dark)" strokeWidth="2.5" />
          <g fontFamily={HANZI} fontSize="17" fill="var(--white)">
            <text x="8" y="21">将故事</text>
            <text x="8" y="40">写成我们</text>
          </g>
        </>
      )}
      {song === "road" && (
        <>
          <Cut d="M0 0 H104 V104 H0 Z" fill="var(--moss)" />
          <path d="M44 104 L52 52 H56 L78 104 Z" fill="var(--cream)" />
          <path d="M0 58 C24 40 40 58 60 48 C80 40 92 52 104 44 V58 C80 62 30 54 0 70 Z" fill="var(--moss-light)" />
          <text x="8" y="22" fontFamily={HANZI} fontSize="19" fill="var(--cream)">后会无期</text>
        </>
      )}
    </g>
  );
}

/** Phone asking whether a picture is real, 140 by 238 units. */
export function Phone() {
  return (
    <g>
      <Cut d="M10 0 H128 C136 0 140 4 140 12 V226 C140 234 136 238 128 238 H10 C3 238 0 234 0 226 V12 C0 4 3 0 10 0 Z" fill="var(--ink)" lift={8} />
      <path d="M9 14 H131 V222 H9 Z" fill="var(--cream)" />
      <path d="M19 26 H121 V126 H19 Z" fill="var(--sky)" />
      <circle cx="70" cy="64" r="20" fill="var(--yolk)" />
      <path d="M32 126 C34 92 106 92 108 126 Z" fill="var(--moss)" />
      <path d="M62 62 h1 M78 62 h1 M62 72 C66 78 74 78 78 72" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" fill="none" />
      <text x="70" y="158" textAnchor="middle" fontFamily={HAND} fontSize="23" fill="var(--ink)">real or AI?</text>
      <path d="M24 178 H116 M24 194 H96" stroke="var(--edge-dark)" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** Hangs on the wall from a peg at its headstock. */
export function Guitar() {
  return (
    <g>
      <Cut d="M62 -34 L92 -38 L90 22 L66 22 Z" fill="var(--wood-deep)" />
      <path d="M58 -26 H65 M57 -8 H65 M91 -26 H99 M91 -8 H98" stroke="var(--cream)" strokeWidth="6" strokeLinecap="round" />
      <Cut d="M68 18 H88 L90 220 H66 Z" fill="var(--ink-soft)" />
      <Cut
        d="M78 198 C112 196 128 216 122 244 C118 262 124 272 138 288 C168 326 142 392 78 392 C14 392 -12 326 18 288 C32 272 38 262 34 244 C28 216 44 196 78 198 Z"
        fill="var(--orange)"
        lift={8}
      />
      <circle cx="78" cy="282" r="25" fill="var(--yolk)" />
      <circle cx="78" cy="282" r="19" fill="var(--ink)" />
      <path d="M50 340 H106 V350 H50 Z" fill="var(--wood-deep)" />
      <path className={styles.strings} d="M72 -20 V342 M78 -20 V342 M84 -20 V342" stroke="var(--cream)" strokeWidth="1.5" />
      <path d="M60 24 C60 38 96 38 96 24" fill="none" stroke="var(--yolk)" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

export function PencilCup() {
  return (
    <g>
      <g className={styles.sticks}>
        <path d="M22 44 L4 -44 M34 44 L52 -50" stroke="var(--cream-deep)" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="3" cy="-49" rx="6" ry="9" transform="rotate(-12 3 -49)" fill="var(--cream-deep)" />
        <ellipse cx="53" cy="-55" rx="6" ry="9" transform="rotate(12 53 -55)" fill="var(--cream-deep)" />
      </g>
      <path d="M28 44 L29 -16 L33 -26 L37 -16 V44 Z" fill="var(--yolk)" />
      <Cut d="M0 20 H60 L55 84 H5 Z" fill="var(--rain-deep)" />
      <path d="M2 36 H59 L58 46 H3 Z" fill="var(--cream)" />
    </g>
  );
}

/** `down` is the white key being pressed, counted from the left. */
export function Keyboard({ down = -1 }: { down?: number }) {
  return (
    <g>
      <Cut d="M8 0 H186 L196 52 H0 Z" fill="var(--ink-soft)" />
      <path d="M14 16 H181 L186 45 H10 Z" fill="var(--white)" />
      {down >= 0 && <path d={`M${14.8 + down * 14.2} 16 h14.2 l${0.4 * (down - 5)} 29 h-14.6 Z`} fill="var(--yolk)" />}
      <path d={Array.from({ length: 11 }, (_, i) => `M${29 + i * 14.2} 16 L${27 + i * 14.6} 45`).join(" ")} stroke="var(--edge-dark)" strokeWidth="1.5" />
      <path d={[0, 1, 3, 4, 5, 7, 8, 10].map((i) => `M${24.5 + i * 14.3} 16 h8 v16 h-8 Z`).join(" ")} fill="var(--ink)" />
      <circle cx="24" cy="8" r="3" fill="var(--yolk)" />
      <circle cx="34" cy="8" r="3" fill="var(--rain-blue)" />
    </g>
  );
}

const MATERIALS = {
  g: { top: "var(--moss-light)", left: "var(--dirt-deep)", right: "var(--dirt)", trim: "var(--moss)" },
  w: { top: "var(--log-top)", left: "var(--log-deep)", right: "var(--log)", trim: "" },
  s: { top: "var(--cream)", left: "var(--stone-deep)", right: "var(--stone)", trim: "" },
  l: { top: "var(--moss-light)", left: "var(--moss-deep)", right: "var(--moss)", trim: "" },
};

/** Grass, wood, stone or leaves. */
export type BlockKind = keyof typeof MATERIALS;
export const BLOCK_KINDS = Object.keys(MATERIALS) as BlockKind[];

export function Block({ kind }: { kind: BlockKind }) {
  const m = MATERIALS[kind];
  return (
    <g stroke="var(--edge)" strokeWidth="1">
      <path data-face="top" d="M0 13 L28 0 L56 13 L28 26 Z" fill={m.top} />
      <path data-face="left" d="M0 13 L28 26 V58 L0 45 Z" fill={m.left} />
      <path data-face="right" d="M56 13 L28 26 V58 L56 45 Z" fill={m.right} />
      {m.trim && (
        <path
          d="M0 13 L28 26 L56 13 V22 L49 25 V29 L42 32 V29 L28 35 L21 32 V36 L14 33 V28 L0 22 Z"
          fill={m.trim}
          stroke="none"
          pointerEvents="none"
        />
      )}
    </g>
  );
}

/** The little tree, as drawn on the About page. [column, row, height, kind], back to front. */
const TREE: [number, number, number, BlockKind][] = [
  [0, 0, 0, "g"], [1, 0, 0, "g"], [0, 1, 0, "g"], [2, 0, 0, "g"], [1, 1, 0, "g"], [2, 1, 0, "g"],
  [0, 0, 1, "w"], [2, 0, 1, "s"], [0, 0, 2, "w"],
  [0, 0, 3, "l"], [1, 0, 3, "l"], [0, 1, 3, "l"], [0, 0, 4, "l"],
];

export function Blocks() {
  return (
    <g>
      <path d="M-4 152 L52 126 H112 L150 156 L84 190 H58 Z" fill="var(--shadow)" />
      {TREE.map(([i, j, k, kind]) => (
        <g key={`${i}${j}${k}`} transform={`translate(${28 + (i - j) * 28} ${96 + (i + j) * 13 - k * 32})`}>
          <Block kind={kind} />
        </g>
      ))}
    </g>
  );
}

export function Mug() {
  return (
    <g>
      <path d="M20 -8 C10 -22 30 -30 20 -46 M42 -8 C32 -24 52 -32 42 -50" className={styles.steam} stroke="var(--steam)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M58 18 C84 12 84 52 56 48" stroke="var(--moss-light)" strokeWidth="10" fill="none" />
      <Cut d="M0 4 H64 L59 74 H6 Z" fill="var(--moss-light)" />
      <ellipse cx="32" cy="5" rx="32" ry="8" fill="var(--cream)" />
      <ellipse cx="32" cy="6" rx="25" ry="5" fill="var(--wood-deep)" />
    </g>
  );
}

export function Basketball({ shadow = true }: { shadow?: boolean }) {
  return (
    <g>
      {shadow && <ellipse cx="50" cy="92" rx="46" ry="10" fill="var(--shadow)" />}
      <circle cx="46" cy="46" r="46" fill="var(--ball)" stroke="var(--edge)" />
      <path d="M0 46 H92 M46 0 V92 M14 13 C36 34 36 58 14 79 M78 13 C56 34 56 58 78 79" stroke="var(--ink)" strokeWidth="3.2" fill="none" />
    </g>
  );
}

/** A driving competition robot holding up a ball. */
export function Robot() {
  return (
    <svg viewBox="0 0 360 270" width="360" style={{ display: "block", maxWidth: "100%", marginBottom: 24 }} aria-hidden="true">
      <circle cx="286" cy="50" r="34" fill="var(--yolk)" stroke="var(--edge-dark)" />
      <path d="M262 28 C276 42 278 62 268 78 M308 26 C296 42 298 62 312 72" stroke="var(--yolk-deep)" strokeWidth="4" fill="none" />
      <path d="M128 176 L176 84 L240 72" stroke="var(--shadow)" strokeWidth="18" fill="none" strokeLinejoin="round" transform="translate(4 7)" />
      <path d="M128 176 L176 84 L240 72" stroke="var(--rain-deep)" strokeWidth="18" fill="none" strokeLinejoin="round" />
      <path d="M236 72 L262 92 M236 72 L250 40" stroke="var(--ink-soft)" strokeWidth="11" strokeLinecap="round" />
      <circle cx="176" cy="84" r="12" fill="var(--orange)" />
      <Cut d="M62 144 H224 L230 186 H56 Z" fill="var(--rain-blue)" lift={6} />
      <Cut d="M84 104 H132 L136 146 H80 Z" fill="var(--cream)" lift={4} />
      <circle cx="98" cy="124" r="7" fill="var(--ink)" />
      <circle cx="119" cy="124" r="7" fill="var(--ink)" />
      <Cut d="M26 182 L262 178 L266 222 L24 226 Z" fill="var(--orange)" lift={7} />
      <path d="M40 204 H250" stroke="var(--cream)" strokeWidth="6" strokeDasharray="26 14" />
      {[66, 144, 222].map((x) => (
        <g key={x}>
          <circle cx={x} cy="230" r="27" fill="var(--ink)" />
          <circle cx={x} cy="230" r="11" fill="var(--stone)" />
        </g>
      ))}
    </svg>
  );
}
