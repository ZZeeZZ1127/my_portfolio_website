import styles from "./pages.module.css";

/** Newest first. `href` points at the longer story further down the page. */
const STOPS = [
  { when: "Coming up", role: "Incoming SDE Intern", org: "Amazon", where: "Global Payments Tech · Seattle, WA", next: true },
  { when: "Winter 2027", role: "Incoming TA, CSE 332", org: "University of Washington", where: "Data Structures and Parallelism · Seattle, WA", next: true },
  { when: "Jun – Aug 2026", role: "Undergraduate Research Fellow", org: "HACR Lab", where: "Montana State University · Bozeman, MT", href: "#bozeman" },
  { when: "Mar – Jun 2026", role: "Software Engineer Intern", org: "SkyDrop", where: "Seattle, WA", href: "#seattle" },
  { when: "Oct 2025 – Jun 2026", role: "AI + Backend Engineer Intern", org: "VerifAI", where: "Seattle, WA", href: "#verifai" },
  { when: "Dec 2024 – Aug 2025", role: "Academic Operations Assistant", org: "Think Academy", where: "Bellevue, WA", href: "#think-academy" },
  { when: "2024 – 2025", role: "Programmer and Scouting App Developer", org: "FRC Team 948 (NRG)", where: "Bellevue, WA", href: "#robotics" },
  { when: "Jul – Aug 2024", role: "SGAI Member", org: "MIT Beaver Works Summer Institute", where: "Cambridge, MA", href: "#cambridge" },
];

export default function Timeline() {
  return (
    <div className={styles.timeline}>
      <h2>Timeline</h2>
      <ol>
        {STOPS.map((s) => {
          const title = <><strong>{s.org}</strong> {s.role}</>;
          return (
            <li key={s.org} data-next={s.next}>
              <span className={styles.when}>{s.when}</span>
              <div>
                {s.href ? <a href={s.href}>{title}</a> : <p>{title}</p>}
                <span className={styles.where}>{s.where}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
