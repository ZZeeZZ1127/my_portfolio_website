"use client";

import Link from "next/link";
import { useState } from "react";
import { Cat, Cut, Phone } from "./objects";
import Terminal from "./Terminal";
import pages from "./pages.module.css";
import styles from "./projects.module.css";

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
