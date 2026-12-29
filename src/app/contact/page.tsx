import type { Metadata } from "next";
import CopyEmail from "@/components/desk/CopyEmail";
import { EMAIL, GITHUB, LINKEDIN } from "@/components/desk/links";
import pages from "@/components/desk/pages.module.css";
import styles from "@/components/desk/sheets.module.css";

export const metadata: Metadata = {
  title: "Contact — Zeen Zheng",
  description: "Email, GitHub and LinkedIn for Zeen Zheng.",
};

export default function ContactPage() {
  return (
    <div className={`${styles.table} ${styles.narrow}`}>
      <div className={styles.heading}>
        <h1>Say hi</h1>
      </div>
      <div style={{ paddingInline: "4%" }}>
        <div className={`${styles.sheet} ${styles.letter}`} style={{ paddingBottom: "22%" }}>
          <p style={{ marginTop: 0 }}>
            I&apos;m always open to talking about new opportunities, interesting projects, or anything you found on this
            desk.
          </p>
          <p className={styles.address}>{EMAIL}</p>
          <div className={styles.row}>
            <a href={`mailto:${EMAIL}`} className={pages.button} style={{ color: "#26302b", textDecoration: "none" }}>Write an email</a>
            <CopyEmail />
          </div>
          <ul>
            <li><a href={GITHUB}>GitHub</a></li>
            <li><a href={LINKEDIN}>LinkedIn</a></li>
          </ul>
        </div>
      </div>
      {/* the envelope the letter came out of */}
      <svg viewBox="0 0 820 220" className={styles.envelope} aria-hidden="true">
        <path d="M0 0 L410 128 L820 0 V212 H0 Z" fill="var(--shadow)" transform="translate(6 10)" />
        <path d="M0 0 L410 128 L820 0 V212 H0 Z" fill="var(--cream-deep)" />
        <path d="M0 212 L330 96 Q410 62 490 96 L820 212 Z" fill="var(--cream)" stroke="var(--edge-dark)" strokeWidth="1.5" />
        <circle cx="410" cy="100" r="27" fill="var(--moss-light)" />
      </svg>
    </div>
  );
}
