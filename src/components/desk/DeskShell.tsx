"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Karla, Londrina_Solid, Patrick_Hand } from "next/font/google";
import { useTheme } from "@/components/providers/ThemeProvider";
import styles from "./desk.module.css";

const cut = Londrina_Solid({ weight: ["400", "900"], subsets: ["latin"], variable: "--font-cut" });
const hand = Patrick_Hand({ weight: "400", subsets: ["latin"], variable: "--font-hand" });
const body = Karla({ subsets: ["latin"], variable: "--font-body" });

const links = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Palette, header and footer shared by the desk and the pages it opens. */
export default function DeskShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const night = theme === "dark";

  return (
    <div className={`${styles.desk} ${cut.variable} ${hand.variable} ${body.variable}`}>
      <header className={styles.header}>
        <Link href="/" className={styles.name}>Zeen Zheng</Link>
        <nav aria-label="Main navigation" className={styles.nav}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={toggleTheme} aria-pressed={night} className={styles.lampButton}>
          Lamp {night ? "on" : "off"}
        </button>
      </header>

      <main id="main-content" className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <span>&copy; {new Date().getFullYear()} Zeen Zheng</span>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </footer>
      <div className={styles.grain} aria-hidden="true" />
    </div>
  );
}
