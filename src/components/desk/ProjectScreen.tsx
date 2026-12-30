"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Cat, Cut, Phone } from "./objects";
import Terminal from "./Terminal";
import pages from "./pages.module.css";
import styles from "./projects.module.css";

/** One shop on the street: a wall, a striped awning and a lit window with something to eat in it. */
function Shop({ x, w, h, wall, stripe, children }: { x: number; w: number; h: number; wall: string; stripe: string; children: ReactNode }) {
  const n = 6;
  const step = (w + 12) / n;
  return (
    <g transform={`translate(${x} ${138 - h})`}>
      <Cut d={`M0 1 L${w} 0 V${h} H0 Z`} fill={wall} lift={3} />
      <path d={`M10 40 H${w - 10} V${h - 12} H10 Z`} fill="var(--window-light)" stroke="var(--ink)" strokeWidth="3" />
      <g transform={`translate(${w / 2} ${h - 13})`}>{children}</g>
      <path d={`M-4 36 H${w + 8} V41 H-4 Z`} fill="var(--shadow)" />
      {Array.from({ length: n }, (_, i) => {
        const left = -6 + i * step;
        const top = (i * w) / n;
        return (
          <path
            key={i}
            d={`M${top} 12 H${top + w / n} L${left + step} 32 A${step / 2} 6 0 0 1 ${left} 32 Z`}
            fill={i % 2 ? "var(--white)" : stripe}
          />
        );
      })}
    </g>
  );
}

function Paw({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} fill="var(--yolk)">
      <ellipse cx="0" cy="2" rx="5" ry="4" />
      <circle cx="-5.5" cy="-3" r="2" />
      <circle cx="-2" cy="-5.5" r="2" />
      <circle cx="2" cy="-5.5" r="2" />
      <circle cx="5.5" cy="-3" r="2" />
    </g>
  );
}

/** The Ave as a row of paper shops. The paw prints are Dudu's, going door to door. */
function StreetArt() {
  return (
    <svg viewBox="0 0 520 170" aria-hidden="true">
      <path d="M0 0 H520 V170 H0 Z" fill="var(--sky)" />
      <path d="M196 138 L316 20 L332 10 L346 9 L362 22 L476 138 Z" fill="var(--mountain)" />
      <path d="M282 53 L316 20 L332 10 L346 9 L362 22 L392 53 L376 47 L364 58 L346 42 L330 56 L314 45 L300 57 Z" fill="var(--snow)" />
      <path d="M0 98 C90 74 160 104 260 92 C360 80 440 100 520 78 V140 H0 Z" fill="var(--hill)" />

      <Shop x={22} w={92} h={92} wall="var(--rain-deep)" stripe="var(--rain-blue)">
        {/* bubble tea */}
        <path d="M6 -38 L11 -52" stroke="var(--moss)" strokeWidth="4" strokeLinecap="round" />
        <path d="M-14 -34 H14 L10 0 H-10 Z" fill="var(--cat-light)" stroke="var(--cat-dark)" strokeWidth="1.5" />
        <path d="M-17 -38 H17 V-33 H-17 Z" fill="var(--white)" stroke="var(--cat-dark)" strokeWidth="1.5" />
        {[[-6, -5], [0, -4], [6, -5], [-3, -10], [4, -11]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.7" fill="var(--ink)" />)}
      </Shop>

      <Shop x={134} w={136} h={108} wall="var(--orange)" stripe="var(--yolk)">
        {/* noodles */}
        <path d="M-14 -40 C-20 -46 -8 -50 -14 -57 M4 -40 C-2 -46 10 -50 4 -57" stroke="var(--white)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M14 -28 L46 -52 M20 -26 L51 -45" stroke="var(--log-deep)" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="0" cy="-27" rx="34" ry="8" fill="var(--yolk)" />
        <path d="M-26 -28 C-18 -34 -12 -22 -4 -29 C4 -35 10 -23 20 -30" stroke="var(--cream)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M-37 -27 H37 C35 -9 22 -1 13 0 H-13 C-22 -1 -35 -9 -37 -27 Z" fill="var(--rain-deep)" />
        <path d="M-33 -18 H33" stroke="var(--white)" strokeWidth="3" />
      </Shop>

      <Shop x={290} w={92} h={88} wall="var(--moss)" stripe="var(--moss-light)">
        {/* a slice of cake */}
        <path d="M-24 -20 L22 -30 V-1 H-24 Z" fill="var(--cat-light)" />
        <path d="M-24 -12 H22" stroke="var(--orange)" strokeWidth="4" />
        <path d="M-25 -19 L22 -32 V-24 L-25 -16 Z" fill="var(--white)" stroke="var(--edge-dark)" />
        <circle cx="8" cy="-33" r="5" fill="var(--orange)" />
      </Shop>

      <Shop x={402} w={96} h={100} wall="var(--log)" stripe="var(--orange)">
        {/* skewers */}
        {[-20, 0, 20].map((x) => (
          <g key={x} transform={`translate(${x} 0) rotate(${x * 0.3})`}>
            <path d="M0 -2 V-46" stroke="var(--log-deep)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-6 -42 H6 V-33 H-6 Z M-6 -20 H6 V-11 H-6 Z" fill="var(--cat-dark)" />
            <path d="M-6 -31 H6 V-22 H-6 Z" fill="var(--moss)" />
          </g>
        ))}
      </Shop>

      <path d="M0 138 H520 V148 H0 Z" fill="var(--stone)" />
      <path d="M0 148 H520 V170 H0 Z" fill="var(--ink-soft)" />
      {[24, 58, 92, 126, 160, 194, 228, 262].map((x, i) => <Paw key={x} x={x} y={i % 2 ? 163 : 156} turn={82} />)}
    </svg>
  );
}

function PathArt() {
  return (
    <svg viewBox="0 0 520 170" aria-hidden="true">
      <path d="M0 0 H520 V170 H0 Z" fill="var(--sky)" />
      <path d="M0 118 C90 84 170 122 270 96 C370 70 440 92 520 62 V170 H0 Z" fill="var(--moss-light)" />
      <path d="M24 158 C110 160 96 116 190 122 C290 128 272 84 372 88 C430 90 440 66 470 58" fill="none" stroke="var(--cream)" strokeWidth="13" strokeLinecap="round" strokeDasharray="1 24" />
      {[[60, 156, "var(--rain-deep)"], [196, 122, "var(--orange)"], [330, 90, "var(--rain-deep)"]].map(([x, y, fill]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0 V-46" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
          <path d="M2 -46 L36 -35 L2 -22 Z" fill={String(fill)} />
        </g>
      ))}
      {/* graduation cap at the end of the path */}
      <g transform="translate(462 34)">
        <path d="M-22 6 V26 C-10 36 14 36 26 26 V6 Z" fill="var(--ink-soft)" />
        <path d="M2 -20 L46 0 L2 20 L-42 0 Z" fill="var(--ink)" />
        <path d="M2 0 L34 8 V30" stroke="var(--yolk)" strokeWidth="4" fill="none" />
        <circle cx="34" cy="33" r="5" fill="var(--yolk)" />
      </g>
    </svg>
  );
}

function CropArt() {
  return (
    <svg viewBox="0 0 400 170" aria-hidden="true">
      <path d="M0 0 H400 V170 H0 Z" fill="var(--yolk-light)" />
      <path d="M0 132 H400 V170 H0 Z" fill="var(--dirt)" />
      {[46, 104, 162].map((x, i) => (
        <g key={x} transform={`translate(${x} 134) scale(${1 - i * 0.09})`}>
          <path d="M0 0 C-4 -40 3 -70 0 -104" stroke="var(--moss)" strokeWidth="7" fill="none" />
          <path d="M0 -20 C-30 -34 -34 -58 -32 -72 C-14 -62 -2 -46 0 -20 Z M0 -36 C28 -48 32 -72 32 -86 C14 -76 2 -62 0 -36 Z" fill="var(--moss)" />
          <ellipse cx="0" cy="-98" rx="11" ry="22" fill="var(--yolk)" stroke="var(--yolk-deep)" strokeWidth="2" />
        </g>
      ))}
      <Cut d="M218 24 H376 V84 H264 L240 104 L244 84 H218 Z" fill="var(--white)" lift={5} />
      <path d="M236 46 H354 M236 64 H318" stroke="var(--edge-dark)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** A badminton player mid-smash, with the joints a pose tracker would mark. */
function CourtArt() {
  const joints = [[196, 66], [226, 58], [246, 34], [168, 74], [150, 92], [186, 108], [216, 128], [226, 154], [162, 128], [140, 150]];
  return (
    <svg viewBox="0 0 400 170" aria-hidden="true">
      <path d="M0 0 H400 V170 H0 Z" fill="var(--moss-light)" />
      <path d="M0 146 H400 V170 H0 Z" fill="var(--moss)" />
      <path d="M0 156 H400" stroke="var(--cream)" strokeWidth="4" />
      {/* net */}
      <path d="M312 78 H400 V132 H312 Z" fill="none" stroke="var(--cream)" strokeWidth="2" />
      <path d="M326 78 V132 M340 78 V132 M354 78 V132 M368 78 V132 M382 78 V132 M312 92 H400 M312 105 H400 M312 118 H400" stroke="var(--cream)" strokeWidth="1.5" />
      <path d="M306 78 H400" stroke="var(--white)" strokeWidth="8" />
      <path d="M310 72 V150" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(34 27) scale(0.82)">
        {/* racket */}
        <path d="M246 34 L262 18" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="276" cy="4" rx="13" ry="18" transform="rotate(45 276 4)" fill="var(--cream)" stroke="var(--orange)" strokeWidth="5" />
        {/* player */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M186 108 L216 128 L226 154 M186 108 L162 128 L140 150" stroke="var(--rain-deep)" strokeWidth="17" />
          <path d="M196 66 L226 58 L246 34 M190 68 L168 74 L150 92" stroke="var(--cat-light)" strokeWidth="13" />
        </g>
        <Cut d="M174 62 L208 58 L202 112 L172 110 Z" fill="var(--orange)" lift={4} />
        <circle cx="194" cy="38" r="17" fill="var(--cat-light)" />
        <path d="M177 38 C176 14 212 14 211 36 C200 32 190 30 177 38 Z" fill="var(--ink)" />
        {/* tracked pose */}
        <path d="M246 34 L226 58 L196 66 L168 74 L150 92 M196 66 L186 108 L216 128 L226 154 M186 108 L162 128 L140 150" fill="none" stroke="var(--white)" strokeWidth="2.5" />
        {joints.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--yolk)" stroke="var(--ink)" strokeWidth="1.5" />
        ))}
      </g>
      {/* shuttlecock */}
      <g transform="translate(338 34) rotate(-62)">
        <path d="M-6 0 L-14 -26 H14 L6 0 Z" fill="var(--white)" stroke="var(--edge-dark)" />
        <path d="M0 0 V-26 M-3 0 L-7 -26 M3 0 L7 -26" stroke="var(--edge-dark)" strokeWidth="1.5" />
        <path d="M-7 0 H7 C7 12 -7 12 -7 0 Z" fill="var(--yolk)" />
      </g>
    </svg>
  );
}

export default function ProjectScreen() {
  const [terminal, setTerminal] = useState(false);

  return (
    <div className={styles.computer}>
      <svg viewBox="0 8 262 170" className={styles.cat} aria-hidden="true"><Cat /></svg>
      <div className={styles.monitor}>
        {/* Only the screen scrolls; the computer stays put on the desk. */}
        <div className={styles.screen} tabIndex={0} role="region" aria-labelledby="projects-title">
          <h1 id="projects-title">Projects</h1>
          <div className={styles.windows}>
            <div className={styles.column}>
              <article className={styles.window}>
                <div className={styles.bar} style={{ background: "var(--orange)" }} />
                <StreetArt />
                <div className={styles.body}>
                  <h2>UW Ave Food Guide</h2>
                  <p className={styles.meta}>Personal project, then my CSE 490 final · Jul – Dec 2026</p>
                  <p>
                    A guide to 86 places to eat around UW and Bellevue. Pick a mood, like a rainy day or a late night before
                    a deadline, or let it choose for you.
                  </p>
                  <p>
                    Restaurant details go out of date, so I built Dudu, an agent that keeps them current. It checks opening
                    hours against Google and searches the web for news and new dishes. A second agent re-opens the sources
                    it found, and no change goes live until I approve it.
                  </p>
                  <p className={styles.meta}>JavaScript, Python, FastAPI, MCP, Google Places · Site in Chinese</p>
                  <div className={styles.links}>
                    <a className={pages.button} href="https://uw-ave-food-guide.vercel.app">Open the food guide</a>
                    <a href="https://github.com/ZZeeZZ1127/uw_ave_food_guide">View food guide code</a>
                  </div>
                </div>
              </article>

              <article className={`${styles.window} ${styles.edupath}`}>
                <div className={styles.bar} style={{ background: "var(--sheet-blue)" }} />
                <PathArt />
                <div className={styles.body}>
                  <h2>EduPath</h2>
                  <p className={styles.meta}>AWS hackathon, team of four · May 2026</p>
                  <p>
                    A planning assistant for students who don&apos;t have a college counselor. It learns your grade, interests
                    and goals, suggests paths, and turns the one you pick into a step-by-step plan.
                  </p>
                  <p>
                    I worked across the stack: the React front end, and the DynamoDB layer that stores student profiles,
                    progress and conversation history.
                  </p>
                  <p className={styles.meta}>React, TypeScript, AWS Lambda, DynamoDB, Claude on Amazon Bedrock</p>
                  <a className={pages.button} href="https://github.com/ZZeeZZ1127/edupath">View EduPath code</a>
                </div>
              </article>

              <div className={styles.corner}>
                {terminal ? (
                  <Terminal onClose={() => setTerminal(false)} />
                ) : (
                  <button type="button" className={styles.icon} onClick={() => setTerminal(true)}>
                    <svg viewBox="0 0 84 66" aria-hidden="true">
                      <Cut d="M0 2 L80 0 L82 60 L2 62 Z" fill="var(--ink)" lift={4} />
                      <path d="M16 20 L30 31 L16 42 M38 43 H58" stroke="var(--moss-light)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    terminal
                  </button>
                )}
              </div>
            </div>
            <div className={styles.column}>
              <article className={`${styles.window} ${styles.yield}`}>
                <div className={styles.bar} style={{ background: "var(--yolk)" }} />
                <CropArt />
                <div className={styles.body}>
                  <h2>Yield Signal</h2>
                  <p className={styles.meta}>Corteva hackathon · Mar 2026</p>
                  <p>Ask a question about crop yields in plain English and get an answer from the data.</p>
                  <p className={styles.meta}>React front end, FastAPI back end, Gemini reading the dataset</p>
                  <a className={pages.button} href="https://github.com/ZZeeZZ1127/yield_prediction">View Yield Signal code</a>
                </div>
              </article>

              <article className={`${styles.window} ${styles.formcheck}`}>
                <div className={styles.bar} style={{ background: "var(--moss)" }} />
                <CourtArt />
                <div className={styles.body}>
                  <h2>FormCheck</h2>
                  <p className={styles.meta}>DubHacks, team of four · Oct 2026</p>
                  <p>
                    A badminton coach that works from video. It tracks your pose, measures your stroke, and draws on a
                    library of coaching material to give feedback.
                  </p>
                  <p>
                    I built the back end: the API, the worker that processes jobs in the background, and the shared data
                    formats that connect each stage. I also contributed to the pose analysis and the coaching search.
                  </p>
                  <p className={styles.meta}>FastAPI, MediaPipe, RAG, PostgreSQL, Redis, Docker</p>
                </div>
              </article>

              <article className={`${styles.window} ${styles.verifai}`}>
                <div className={styles.bar} style={{ background: "var(--orange)" }} />
                <div className={`${styles.body} ${styles.withPhone}`}>
                  <svg viewBox="-6 -4 160 256" aria-hidden="true"><Phone /></svg>
                  <div>
                    <h2>VerifAI</h2>
                    <p className={styles.meta}>Internship · Oct 2025 – Jun 2026</p>
                    <p>An Android app that checks whether an image was made by AI. I built the service behind it.</p>
                    <Link className={pages.button} href="/experience#seattle">Read about VerifAI</Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
      <svg viewBox="0 0 700 90" className={styles.stand} aria-hidden="true">
        <path d="M296 0 H404 L414 62 H286 Z" fill="var(--ink-soft)" />
        <path d="M226 58 H474 L486 78 H214 Z" fill="var(--shadow)" transform="translate(4 7)" />
        <path d="M226 58 H474 L486 78 H214 Z" fill="var(--ink-soft)" stroke="var(--edge)" />
      </svg>
    </div>
  );
}
