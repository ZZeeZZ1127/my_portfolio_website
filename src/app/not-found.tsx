import type { Metadata } from "next";
import Link from "next/link";
import { Drone } from "@/components/desk/objects";
import styles from "@/components/desk/pages.module.css";

export const metadata: Metadata = { title: "Page not found — Zeen Zheng" };

export default function NotFound() {
  return (
    <section className={styles.top}>
      <div className={styles.copy}>
        <svg viewBox="0 0 262 130" width="300" style={{ maxWidth: "100%", marginBottom: 32, overflow: "visible" }} aria-hidden="true"><Drone /></svg>
        <h1>Page not found</h1>
        <p>The drone looked around and couldn&apos;t find this one.</p>
        <Link href="/" className={styles.button}>Back to the desk</Link>
      </div>
    </section>
  );
}
