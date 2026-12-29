import type { Metadata } from "next";
import Link from "next/link";
import { RESUME_PDF } from "@/components/desk/links";
import { Seal } from "@/components/desk/objects";
import TalkList from "@/components/desk/TalkList";
import pages from "@/components/desk/pages.module.css";
import styles from "@/components/desk/sheets.module.css";

export const metadata: Metadata = {
  title: "Résumé — Zeen Zheng",
  description: "University of Washington, B.S. in Computer Science.",
};

const JOBS: { role: string; where: string; when: string; what?: string; href?: string; more?: string }[] = [
  {
    role: "Incoming SDE Intern",
    where: "Amazon, Global Payments Tech, Seattle, WA",
    when: "Coming up",
  },
  {
    role: "Incoming TA, CSE 332: Data Structures and Parallelism",
    where: "University of Washington, Seattle, WA",
    when: "Winter 2027",
  },
  {
    role: "Undergraduate Research Fellow, HACR Lab",
    where: "Montana State University, Bozeman, MT",
    when: "Jun – Aug 2026",
    what: "Built a pipeline with a partner that finds inlined functions in optimized binaries. We ran it on 281 binaries and over 233,000 code regions, reaching a 0.763 strict combined AUC on the C standard library functions we targeted.",
    href: "/experience#bozeman",
    more: "More about the research",
  },
  {
    role: "Software Engineer Intern",
    where: "SkyDrop, Seattle, WA",
    when: "Mar – Jun 2026",
    what: "Built an OpenCV prototype that detects ArUco markers and measures how far off center they are. Ran simulated drone landings in ROS 2 and Gazebo to check whether the drone landed on target. Also built a Next.js and Supabase calendar and task planner for a 50-person team.",
    href: "/experience/skydrop",
    more: "More about SkyDrop",
  },
  {
    role: "AI + Backend Engineer Intern",
    where: "VerifAI, Seattle, WA",
    when: "Oct 2025 – Jun 2026",
    what: "Put FakeVLM, a 7-billion-parameter vision-language model, behind a FastAPI service that detects AI-generated images, and built the Kotlin networking layer that connects the Android app to it.",
    href: "/experience#seattle",
    more: "More about VerifAI",
  },
];

const PROJECTS = [
  {
    name: "EduPath",
    when: "May 2026",
    what: "A planning assistant for students without a college counselor, built by a team of four at an AWS hackathon. I worked on the React front end and the DynamoDB layer.",
  },
  {
    name: "Yield Signal",
    when: "Mar 2026",
    what: "Answers plain-English questions about crop yields. React front end, FastAPI back end, Gemini reading the dataset. Made for a Corteva hackathon.",
  },
];

const SKILLS = [
  ["Languages", "Python, Java, C/C++, C#, JavaScript/TypeScript, HTML/CSS, SQL"],
  ["Frameworks & libraries", "React, Next.js, Node.js, FastAPI, PySpark, Scikit-learn, pandas, NumPy, vLLM, Flutter"],
  ["Cloud & databases", "Google Cloud Platform, AWS (Bedrock, Lambda), Supabase, Firestore"],
  ["Tools", "Git, Docker, Linux, Bash, VS Code, Unity, ROS 2, Gazebo, Figma, Vercel, Cursor, Databricks"],
];

export default function ResumePage() {
  return (
    <div className={styles.table}>
      <div className={styles.heading}>
        <h1>Résumé</h1>
        <a href={RESUME_PDF} download className={pages.button}>Download PDF</a>
      </div>
      <div className={`${styles.sheet} ${styles.resume}`}>
        <div className={styles.who}>
          <div>
            <h2>Zeen Zheng</h2>
            <p style={{ marginTop: 12, fontSize: 18 }}>
              B.S. in Computer Science, University of Washington, Seattle
            </p>
          </div>
          <svg viewBox="0 0 52 42" role="img" aria-label="Red seal reading H and Z"><Seal /></svg>
        </div>

        <section>
          <h2>Experience</h2>
          {JOBS.map((j) => (
            <article key={j.where} className={styles.entry}>
              <header>
                <h3>{j.role}</h3>
                <span className={styles.meta}>{j.when}</span>
              </header>
              <div className={styles.meta}>{j.where}</div>
              {j.what && <p>{j.what}</p>}
              {j.href && <p><Link href={j.href}>{j.more}</Link></p>}
            </article>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {PROJECTS.map((p) => (
            <article key={p.name} className={styles.entry}>
              <header>
                <h3>{p.name}</h3>
                <span className={styles.meta}>{p.when}</span>
              </header>
              <p>{p.what}</p>
            </article>
          ))}
          <p className={styles.entry}><Link href="/projects">See the projects</Link></p>
        </section>

        <section>
          <h2>Talks</h2>
          <div style={{ marginTop: 14 }}><TalkList /></div>
        </section>

        <section>
          <h2>Skills</h2>
          <dl>
            {SKILLS.map(([name, list]) => (
              <div key={name} style={{ display: "contents" }}>
                <dt>{name}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Coursework</h2>
          <p style={{ marginTop: 14, fontSize: 17 }}>
            Linear Algebra, Computer Programming II/III (accelerated), System and Software Tools, Scientific Computing,
            Hardware/Software Interface, Logic and Mathematical Proofs, Combinatorics and Discrete Probability, Data
            Structures and Parallelism, Algorithms, Systems Programming, Software Design and Implementation
          </p>
        </section>

        <section id="certification">
          <h2>Certification</h2>
          <article className={styles.entry}>
            <header>
              <h3>Cisco Certified Network Associate (CCNA 200-301)</h3>
              <span className={styles.meta}>Jun 2025</span>
            </header>
          </article>
        </section>
      </div>
    </div>
  );
}
