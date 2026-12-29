"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "./links";
import styles from "./pages.module.css";

const LABEL = { idle: "Copy address", copied: "Copied", failed: "Couldn't copy" };

export default function CopyEmail() {
  const [state, setState] = useState<keyof typeof LABEL>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button type="button" className={styles.button} onClick={copy}>
      <span aria-live="polite">{LABEL[state]}</span>
    </button>
  );
}
