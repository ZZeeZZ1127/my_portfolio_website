import type { Metadata } from "next";
import styles from "@/components/desk/sheets.module.css";

export const metadata: Metadata = {
  title: "Privacy — Zeen Zheng",
  description: "Privacy policy for this site",
};

export default function PrivacyPage() {
  return (
    <div className={`${styles.table} ${styles.narrow}`}>
      <div className={styles.heading}>
        <h1>Privacy</h1>
      </div>
      <div className={`${styles.sheet} ${styles.plain}`}>
        <p style={{ marginTop: 0 }}>Last updated: December 2026</p>

        <section>
          <h2>Data collection</h2>
          <p>
            This site does not collect, store, or process personal data. There are no
            cookies, no analytics scripts, and no tracking of any kind. If you switch the
            lamp on or off, or stack blocks on the desk, that is saved only in your own
            browser.
          </p>
        </section>

        <section>
          <h2>Third-party services</h2>
          <p>
            This site is hosted on Vercel, which may collect standard server logs
            (IP addresses, request paths, timestamps) for operational purposes. Refer to{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel&apos;s privacy policy
            </a>{" "}
            for details.
          </p>
        </section>

        <section>
          <h2>External links</h2>
          <p>
            This site links to external platforms (GitHub, LinkedIn, Spotify, etc.). Their privacy
            policies apply when you visit those sites.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about this policy? Reach out at{" "}
            <a
              href="mailto:zeen6688.zz@gmail.com"
            >
              zeen6688.zz@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
