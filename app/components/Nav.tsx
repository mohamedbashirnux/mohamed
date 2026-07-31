"use client";

import { useState } from "react";
import { GITHUB } from "../data";

const links = [
  { n: "01", label: "Work", href: "#work" },
  { n: "02", label: "About", href: "#about" },
  { n: "03", label: "Skills", href: "#skills" },
  { n: "04", label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-mono text-sm font-bold tracking-widest">
          MB<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group font-mono text-xs tracking-wider text-muted transition-colors hover:text-foreground"
              >
                <span className="text-accent">{l.n}.</span>{" "}
                <span className="group-hover:underline underline-offset-4">{l.label}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-4 py-1.5 font-mono text-xs tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-5 bg-foreground transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line px-5 pb-5 pt-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 font-mono text-sm tracking-wider text-muted hover:text-foreground"
              >
                <span className="text-accent">{l.n}.</span> {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-line px-4 py-1.5 font-mono text-xs tracking-wider hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
