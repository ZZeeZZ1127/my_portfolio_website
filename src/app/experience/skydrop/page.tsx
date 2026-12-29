import type { Metadata } from "next";
import Link from "next/link";
import MarkerDemo from "@/components/desk/MarkerDemo";
import { Cut } from "@/components/desk/objects";
import styles from "@/components/desk/pages.module.css";

export const metadata: Metadata = {
  title: "SkyDrop — Zeen Zheng",
  description: "An OpenCV prototype that helps a drone find its landing marker, simulated landings in ROS 2 and Gazebo, and a task planner for a 50-person team.",
};

/** [column, row, length, colour] on the paper calendar. */
const TASKS = [
  [0, 0, 2, "var(--rain-blue)"],
  [3, 0, 1, "var(--orange)"],
  [1, 1, 3, "var(--moss)"],
  [0, 2, 1, "var(--orange)"],
  [2, 2, 2, "var(--rain-blue)"],
] as const;

export default function SkyDropPage() {
  return (
    <>
      <section className={styles.top}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <h1>Helping a drone find its landing spot</h1>
            <p className={styles.meta}>Software Engineer Intern, SkyDrop · Seattle, WA · Mar – Jun 2026</p>
            <p>
              SkyDrop is a drone-delivery startup. I built and tested an OpenCV prototype that finds ArUco markers and
              measures how far off center they are.
            </p>
            <p>
              Single readings jump around, so a 10-sample rolling average steadies them.
            </p>
            <p>
              Separately, I ran simulated drone landings in ROS 2 and Gazebo to check whether the drone came down on its
              target.
            </p>
          </div>
          <MarkerDemo />
        </div>
      </section>

      <section className={`${styles.band} ${styles.paper}`}>
        <div className={styles.split}>
          <svg viewBox="0 0 460 330" className={styles.wideArt} aria-hidden="true">
            <Cut d="M10 24 L446 14 L452 312 L4 318 Z" fill="var(--white)" lift={9} />
            <path d="M10 24 L446 14 L447 70 L9 78 Z" fill="var(--moss)" />
            <path d="M90 8 V40 M230 5 V37 M370 2 V34" stroke="var(--ink-soft)" strokeWidth="9" strokeLinecap="round" />
            {[1, 2, 3].map((i) => (
              <path key={i} d={`M${8 + i * 110} 80 V312`} stroke="var(--cream-deep)" strokeWidth="3" />
            ))}
            {[1, 2].map((i) => (
              <path key={i} d={`M12 ${78 + i * 78} H444`} stroke="var(--cream-deep)" strokeWidth="3" />
            ))}
            {TASKS.map(([c, r, len, fill], i) => (
              <g key={i} transform={`translate(${18 + c * 110} ${98 + r * 78})`}>
                <Cut d={`M0 2 L${len * 110 - 20} 0 L${len * 110 - 19} 38 L1 40 Z`} fill={fill} lift={4} />
                <circle cx="20" cy="20" r="9" fill="var(--cream)" />
                <path d={`M38 20 H${len * 110 - 42}`} stroke="var(--cream)" strokeWidth="5" strokeLinecap="round" />
              </g>
            ))}
          </svg>
          <div className={styles.copy}>
            <h2>One calendar for 50 people</h2>
            <p>
              I also built the team&apos;s calendar and task planner with Next.js and Supabase. It keeps deadlines,
              owners, priorities and status together, whether you look by date or by project.
            </p>
            <Link href="/experience#seattle" className={styles.button}>Back to the map</Link>
          </div>
        </div>
      </section>
    </>
  );
}
