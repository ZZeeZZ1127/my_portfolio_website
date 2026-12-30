"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./projects.module.css";

const FILES: Record<string, { text: string; href?: string }> = {
  "food-guide.md": { text: "86 places to eat around UW and Bellevue, kept up to date by an agent named Dudu.", href: "https://uw-ave-food-guide.vercel.app" },
  "edupath.md": { text: "A planning assistant for students without a college counselor.", href: "https://github.com/ZZeeZZ1127/edupath" },
  "yield-signal.md": { text: "Ask about crop yields in plain English.", href: "https://github.com/ZZeeZZ1127/yield_prediction" },
  "formcheck.md": { text: "A badminton coach that works from video." },
  "verifai.md": { text: "Checks whether an image was made by AI.", href: "/experience#seattle" },
  "skydrop.md": { text: "Helps a drone find its landing marker.", href: "/experience/skydrop" },
};

const findFile = (name = "") => Object.keys(FILES).find((f) => f === name || f === `${name}.md`);

const HELP = [
  "ls           see the files",
  "cat <file>   read one",
  "open <file>  go to it",
  "whoami       who's here?",
  "meow         say hi to the cat",
  "clear        start over",
  "exit         close this",
];

type Line = { id: number; text: string; typed?: boolean };

/** The old site was a terminal. This is what's left of it. */
export default function Terminal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const [lines, setLines] = useState<Line[]>([{ id: 0, text: "Type help to see what works." }]);

  // Braces matter: newer browsers return a promise from scrollTo, and an effect may not.
  useEffect(() => {
    input.current?.focus();
  }, []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines]);

  function run(raw: string) {
    const typed = raw.trim();
    if (!typed) return;
    const [command, arg] = typed.toLowerCase().split(/\s+/);
    if (command === "clear") return setLines([]);
    if (command === "exit") return onClose();

    const file = findFile(arg);
    let out: string[];
    switch (command) {
      case "help":
        out = HELP;
        break;
      case "whoami":
        out = ["A visitor. Welcome! I'm Zeen, CS at the University of Washington."];
        break;
      case "ls":
        out = Object.keys(FILES);
        break;
      case "cat":
        out = [file ? FILES[file].text : arg ? `No file called ${arg}. Try ls.` : "Which file? Try ls. Or meow."];
        break;
      case "open":
        if (file) {
          const { href } = FILES[file];
          if (href?.startsWith("/")) router.push(href);
          else if (href) window.open(href, "_blank", "noopener");
          out = [href ? `Opening ${file}` : `${file} has no link. Try cat ${file}.`];
        } else {
          out = ["Which file? Try ls."];
        }
        break;
      case "meow":
        out = ["Prrr. The cat on the monitor heard you."];
        break;
      case "sudo":
        out = ["Only the cat has admin rights here."];
        break;
      default:
        out = [`I don't know ${command}. Try help.`];
    }
    setLines((old) => [
      ...old,
      { id: nextId.current++, text: typed, typed: true },
      ...out.map((text) => ({ id: nextId.current++, text })),
    ]);
  }

  return (
    <section className={styles.terminal} aria-label="Terminal">
      <header>
        <span>terminal</span>
        <button type="button" onClick={onClose}>Close</button>
      </header>
      {/* The prompt follows the output, like in a real terminal. */}
      <div ref={log} className={styles.log} onClick={() => window.getSelection()?.isCollapsed && input.current?.focus()}>
        <div role="log">
          {lines.map((l) => (
            <p key={l.id}>{l.typed && <b>$ </b>}{l.text}</p>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input.current?.value ?? "");
            if (input.current) input.current.value = "";
          }}
        >
          <label htmlFor="terminal-input">$</label>
          <input id="terminal-input" ref={input} aria-label="Command" autoComplete="off" autoCapitalize="none" spellCheck={false} />
        </form>
      </div>
    </section>
  );
}
