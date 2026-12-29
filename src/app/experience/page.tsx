import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BigMap from "@/components/desk/BigMap";
import HiddenFunction from "@/components/desk/HiddenFunction";
import TalkList from "@/components/desk/TalkList";
import Timeline from "@/components/desk/Timeline";
import { Drone, LandingPad, Phone, Robot } from "@/components/desk/objects";
import styles from "@/components/desk/pages.module.css";

export const metadata: Metadata = {
  title: "Experience — Zeen Zheng",
  description:
    "Incoming SDE intern at Amazon. Research at Montana State University, software and AI work at SkyDrop and VerifAI in Seattle, and MIT Beaver Works Summer Institute.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className={styles.top}>
        <h1>Where I&apos;ve been</h1>
        <BigMap />
        <Timeline />
      </section>

      <section id="bozeman" className={`${styles.band} ${styles.paper}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <h2>Finding functions that the compiler hid</h2>
            <p className={styles.meta}>
              Undergraduate Research Fellow, HACR Lab · Montana State University
              <br />
              Bozeman, MT · Jun – Aug 2026 · NSF-sponsored REU
            </p>
            <p>
              When a compiler optimizes a program, it can copy a small function straight into the code that calls it.
              The function is still there, but its edges are gone. That&apos;s a problem if it&apos;s a function you
              need to find.
            </p>
            <p>
              A partner and I built a pipeline that looks for these hidden functions. It uses Ghidra to turn optimized
              binaries into graphs, splits the graphs into regions with one way in and one way out, and uses a
              pre-trained graph neural network to compare each region with known functions.
            </p>
            <p>
              We ran it on 281 binaries and more than 233,000 code regions. Checked against the compiler&apos;s own
              debug records, it reached a 0.763 strict combined AUC on the C standard library functions we targeted.
            </p>
            <h3>Our poster</h3>
            <a href="/images/inlining-poster.webp" target="_blank" rel="noopener noreferrer" className={styles.poster}>
              <Image src="/images/inlining-poster.webp" alt="Research poster: Using Graph Neural Networks and SESE Regions to Detect Function Inlining" width={3200} height={2335} sizes="(max-width: 860px) 92vw, 540px" />
              <span>Open full size</span>
            </a>
            <h3>Talks about this work</h3>
            <TalkList />
            <h3>Read more on the blog</h3>
            <ul className={styles.links}>
              <li><Link href="/blog/sese-regions">Finding SESE regions</Link></li>
              <li><Link href="/blog/binary-types-and-compatibility">Binary types and Ghidra compatibility</Link></li>
            </ul>
          </div>
          <HiddenFunction />
        </div>
      </section>

      <section id="seattle" className={`${styles.band} ${styles.blue}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <svg viewBox="0 0 330 250" className={styles.art} aria-hidden="true">
              <g transform="translate(36 104)"><LandingPad /></g>
              <g transform="translate(34 4)"><Drone /></g>
            </svg>
            <h2>SkyDrop</h2>
            <p className={styles.meta}>Software Engineer Intern · Seattle, WA · Mar – Jun 2026</p>
            <p>
              I built a prototype that helps a drone find its landing marker, and ran simulated landings in ROS 2 and
              Gazebo. I also built a calendar and task planner for the 50-person team.
            </p>
            <Link href="/experience/skydrop" className={styles.button}>See how it works</Link>
          </div>
          <div id="verifai" className={styles.copy}>
            <svg viewBox="0 0 330 250" className={styles.art} aria-hidden="true">
              <g transform="translate(96 4) rotate(3)"><Phone /></g>
            </svg>
            <h2>VerifAI</h2>
            <p className={styles.meta}>AI + Backend Engineer Intern · Seattle, WA · Oct 2025 – Jun 2026</p>
            <p>
              I put FakeVLM, a 7-billion-parameter vision-language model, behind a FastAPI service that checks whether
              an image was made by AI. It answers with a label, a confidence score and an explanation.
            </p>
            <p>I also built the Kotlin networking layer that connects the VerifAI Android app to that service.</p>
          </div>
        </div>
      </section>

      <section id="robotics" className={`${styles.band} ${styles.warm}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <Robot />
            <h2>FIRST Robotics Competition</h2>
            <p className={styles.meta}>
              Programmer and Scouting App Developer, Team 948 (NRG) · Bellevue, WA · 2024 – 2025
            </p>
            <p>
              I helped write the first version of the arm code for our 2024 robot in Java, using profiled PID and
              feedforward control. I also helped the robot work out where it was on the field: its camera spots printed
              AprilTags, and the code uses them to correct the position it tracks from its swerve drive.
            </p>
            <p>
              Off the field, I built the web tool for reviewing and correcting match data in LightHouse, our
              team&apos;s scouting and strategy app.
            </p>
            <p>
              We were finalists at the 2025 Pacific Northwest District Championship in Cheney, and competed at the FIRST
              Championship in Houston.
            </p>
          </div>
          <div className={styles.stack}>
            <div id="cambridge" className={styles.copy}>
              <h2>MIT Beaver Works Summer Institute</h2>
              <p className={styles.meta}>SGAI Member · Cambridge, MA · Jul – Aug 2024</p>
              <p>
                In a team of five, I built parts of a game with Python and Unity during a program on systems modeling
                and AI ethics. I also generated more than 2,000 synthetic images in Unity and used them to train five
                CNN models, reaching 92% classification accuracy.
              </p>
            </div>
            <div id="think-academy" className={styles.copy}>
              <h2>Think Academy</h2>
              <p className={styles.meta}>Academic Operations Assistant · Bellevue, WA · Dec 2024 – Aug 2025</p>
              <p>
                I gave students one-on-one guidance and helped run mock exams and open houses.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
