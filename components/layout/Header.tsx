"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const links = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Portfolio",
  "Careers",
  "Contact"
];

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const shouldDark = saved ? saved === "dark" : false;
    document.documentElement.classList.toggle("dark", shouldDark);
    setDark(shouldDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header className="sticky top-0 z-50 h-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-brand-darkBg/90">
      <Container className="flex h-full items-center justify-between px-2">
        <div className="font-heading text-lg font-bold text-brand-primary dark:text-brand-cyan">
          VNC
        </div>

        <nav className="hidden gap-7 text-sm font-medium text-slate-700 lg:flex dark:text-slate-200">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-brand-primary dark:hover:text-brand-cyan">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-2xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-600"
            aria-label="Toggle dark mode"
          >
            {dark ? "Light" : "Dark"}
          </button>
          <Button href="#contact">Request Proposal</Button>
        </div>
      </Container>
    </header>
  );
}
