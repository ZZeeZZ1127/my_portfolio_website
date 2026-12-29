import { Tape } from "./objects";
import { outline, PLACES, projection } from "./map";
import styles from "./pages.module.css";

const W = 1000;
const H = 560;
const project = projection(56, 104, 15.2, 16.8);

const STOPS = [
  { at: project(PLACES.seattle), href: "#seattle", city: "Seattle", note: "SkyDrop, VerifAI", side: styles.aboveStart },
  { at: project(PLACES.cheney), href: "#robotics", city: "Cheney", note: "FRC district championship", side: styles.above },
  { at: project(PLACES.portland), href: "#bozeman", city: "Portland", note: "BSidesPDX talk", side: styles.below },
  { at: project(PLACES.bozeman), href: "#bozeman", city: "Bozeman", note: "Research at Montana State", side: styles.belowWide },
  { at: project(PLACES.houston), href: "#robotics", city: "Houston", note: "FRC world championship", side: styles.beside },
  { at: project(PLACES.cambridge), href: "#cambridge", city: "Cambridge", note: "MIT summer program", side: styles.belowEnd },
];

const [seattle, cheney, portland, bozeman, houston, cambridge] = STOPS.map((s) => s.at.join(" "));

export default function BigMap() {
  return (
    <div className={styles.map}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path d="M4 14 L992 4 L998 540 L10 548 Z" fill="var(--shadow)" transform="translate(5 9)" />
        <path d="M4 14 L992 4 L998 540 L10 548 Z" fill="var(--cream)" />
        <path d="M334 11 L340 545 M664 8 L668 543" stroke="var(--cream-deep)" strokeWidth="3" />
        <path d={outline(project)} fill="var(--moss-light)" stroke="var(--cream)" strokeWidth="4" strokeLinejoin="round" />
        <g fill="none" stroke="var(--route)" strokeWidth="4" strokeLinecap="round">
          {/* Every trip starts from Seattle. */}
          <path d={`M${seattle} Q480 40 ${cambridge}`} />
          <path d={`M${seattle} L${cheney}`} />
          <path d={`M${seattle} Q180 192 ${bozeman}`} />
          <path d={`M${seattle} Q330 260 ${houston}`} />
          <path d={`M${seattle} L${portland}`} />
        </g>
        {STOPS.map((s) => (
          <g key={s.city} transform={`translate(${s.at.join(" ")})`}>
            <path d="M0 0 L6 -16" stroke="var(--ink)" strokeWidth="4" />
            <circle cx="8" cy="-22" r="12" fill="var(--orange)" stroke="var(--edge-dark)" />
          </g>
        ))}
        <g transform="translate(440 -4) scale(1.6)"><Tape x={0} y={0} r={-2} /></g>
      </svg>
      <ul>
        {STOPS.map((s) => (
          <li key={s.city} className={s.side} style={{ left: `${(s.at[0] / W) * 100}%`, top: `${(s.at[1] / H) * 100}%` }}>
            <a href={s.href}>
              <strong>{s.city}</strong>
              <span>{s.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
