import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Album, Basketball, Blocks, PaperHoop, Pennant } from "@/components/desk/objects";
import about from "@/components/desk/about.module.css";
import styles from "@/components/desk/pages.module.css";

export const metadata: Metadata = {
  title: "About — Zeen Zheng",
  description: "Zeen Zheng studies computer science at the University of Washington. Also: three songs, a basketball and some blocks.",
};

const SONGS = [
  { art: "sunny", title: "晴天", artist: "Jay Chou", hanzi: "周杰伦" },
  { art: "story", title: "将故事写成我们", artist: "JJ Lin", hanzi: "林俊杰" },
  { art: "road", title: "后会无期", artist: "Xu Liang & Silence Wang", hanzi: "徐良、汪苏泷" },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className={`${styles.top} ${about.intro}`}>
        <div className={about.frame}>
          <Image src="/images/zeen.jpg" alt="Zeen outdoors, with a lake and mountains behind" width={800} height={1000} sizes="(max-width: 860px) 80vw, 400px" priority />
        </div>
        <div className={styles.copy}>
          <h1>About me</h1>
          <p>I study computer science at the University of Washington.</p>
          <p>
            On FRC Team 948, I helped write the code for our 2024 robot&apos;s arm and helped the robot work out where
            it was on the field. We went on to compete at the FIRST Championship in Houston.
          </p>
          <p>
            Since then I&apos;ve tried different kinds of software. At VerifAI, I built a service that spots images made
            by AI. At Montana State University, I researched how to find functions hidden inside compiled programs. In
            winter 2027 I&apos;ll be a TA for CSE 332, UW&apos;s data structures and parallelism course. I&apos;m also an
            incoming SDE intern at Amazon.
          </p>
          <p>
            Robotics came up again at SkyDrop, where I built a prototype that helps a drone find its landing marker. It
            had to answer the same question as our competition robot: where am I? I like writing code that has to see the
            real world and act on it, and I&apos;m looking forward to more opportunities in robotics.
          </p>
          <div className={about.actions}>
            <Link href="/experience" className={styles.button}>Where I&apos;ve been</Link>
            <Link href="/resume" className={styles.button}>See my résumé</Link>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.paper}`}>
        <h2>On the radio</h2>
        <ul className={about.songs}>
          {SONGS.map((s) => (
            <li key={s.art}>
              <svg viewBox="-4 -40 114 154" aria-hidden="true"><Album song={s.art} /></svg>
              <strong lang="zh-Hans">{s.title}</strong>
              <span>{s.artist} <span lang="zh-Hans">{s.hanzi}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.band} ${styles.blue}`}>
        <div className={styles.split}>
          <div className={styles.copy}>
            <svg viewBox="0 -6 380 232" className={about.art} aria-hidden="true">
              <g transform="translate(6 70)"><Pennant /></g>
              <g transform="translate(212 4) scale(1.3)"><PaperHoop /></g>
              <g transform="translate(150 146) scale(0.72)"><Basketball /></g>
            </svg>
            <h2>Number 30</h2>
            <p>
              The first NBA game I watched live on TV was in 2022, the year the Warriors won the championship. My
              favorite player is Stephen Curry.
            </p>
          </div>
          <div className={styles.copy}>
            <svg viewBox="-74 -6 330 232" className={about.art} aria-hidden="true"><Blocks /></svg>
            <h2>Building blocks</h2>
            <p>My favorite game is Minecraft. I can build whatever I imagine, and build it together with friends.</p>
          </div>
        </div>
      </section>
    </>
  );
}
