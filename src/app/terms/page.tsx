import type { Metadata } from "next";
import styles from "@/components/desk/sheets.module.css";

export const metadata: Metadata = {
  title: "Terms — Zeen Zheng",
  description: "Terms of service for this site",
};

export default function TermsPage() {
  return (
    <div className={`${styles.table} ${styles.narrow}`}>
      <div className={styles.heading}>
        <h1>Terms</h1>
      </div>
      <div className={`${styles.sheet} ${styles.plain}`}>
        <p style={{ marginTop: 0 }}>Last updated: June 2026</p>

        <section>
          <h2>Use of this site</h2>
          <p>
            This is a personal portfolio website. All content — including text, code
            snippets, project descriptions, and design — is provided for informational
            purposes.
          </p>
        </section>

        <section>
          <h2>Intellectual property</h2>
          <p>
            Unless otherwise stated, all content on this site is my own work. You may
            reference or share it with attribution, but do not reproduce it as your own.
            Project code linked from this site is subject to the license terms in each
            repository.
          </p>
        </section>

        <section>
          <h2>Disclaimer</h2>
          <p>
            This site is provided &ldquo;as is&rdquo; without warranties of any kind. I
            make no guarantees about the accuracy or completeness of the information here.
            I am not liable for any damages arising from use of this site.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions? Reach out at{" "}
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
