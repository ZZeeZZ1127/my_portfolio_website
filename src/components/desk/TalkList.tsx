"use client";

import { NEXT_TALK_ENDS, useIsBefore } from "./useIsBefore";
import styles from "./pages.module.css";

export default function TalkList() {
  const ahead = useIsBefore(NEXT_TALK_ENDS);
  return (
    <ul className={styles.talks}>
      <li>
        <strong>BSidesPDX</strong> Portland, 2026
      </li>
      <li>
        <strong>BSides Seattle</strong> March 2027
        {ahead && <em>upcoming</em>}
      </li>
    </ul>
  );
}
