"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import DeskScene from "./DeskScene";
import { confetti } from "./confetti";
import { zoomOut } from "./motion";
import { sound } from "./sound";
import { NEXT_TALK_ENDS, useIsBefore } from "./useIsBefore";
import styles from "./desk.module.css";

/** Good news: a click throws confetti. */
function Ticket({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className={styles.news}
      onClick={(e) => {
        confetti(e.currentTarget);
        sound.cheer();
      }}
    >
      <span className={styles.ticket}>
        <small>{label}</small> <strong>{children}</strong>
      </span>
    </button>
  );
}

export default function DeskHome() {
  const talkAhead = useIsBefore(NEXT_TALK_ENDS);
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) zoomOut(stage.current);
  }, []);

  return (
    <div className={styles.stage} data-stage ref={stage}>
      <div className={styles.intro}>
        <h1>Hi, I&apos;m Zeen.</h1>
        <p className={styles.headline}>CS @ University of Washington</p>
        <p>Welcome to my desk! Have a look around.</p>
        <div className={styles.actions}>
          <div className={styles.row}>
            <Link href="/resume" className={styles.resume}>See my résumé</Link>
            <Ticket label="Incoming">SDE Intern @ Amazon</Ticket>
          </div>
          <div className={styles.row}>
            <Ticket label="Incoming · Winter 2027">CSE 332 TA @ UW</Ticket>
            {talkAhead && <Ticket label="Next talk">BSides Seattle · Mar 2027</Ticket>}
          </div>
        </div>
      </div>
      <DeskScene />
    </div>
  );
}
