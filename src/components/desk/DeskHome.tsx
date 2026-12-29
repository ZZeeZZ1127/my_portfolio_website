"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import DeskScene from "./DeskScene";
import { zoomOut } from "./motion";
import { NEXT_TALK_ENDS, useIsBefore } from "./useIsBefore";
import styles from "./desk.module.css";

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
          <Link href="/resume" className={styles.resume}>See my résumé</Link>
          <div className={styles.ticket}>
            <span>Incoming</span>
            <strong>SDE Intern @ Amazon</strong>
          </div>
          {talkAhead && (
            <div className={styles.ticket}>
              <span>Next talk</span>
              <strong>BSides Seattle · Mar 2027</strong>
            </div>
          )}
        </div>
      </div>
      <DeskScene />
    </div>
  );
}
