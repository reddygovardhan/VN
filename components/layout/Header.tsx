"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" }
];

export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const shouldDark = saved ? saved === "dark" : false;
    document.documentElement.classList.toggle("dark", shouldDark);
    setDark(shouldDark);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-brand-darkBg/90">
      <Container className="flex min-h-[84px] items-center justify-between px-4 py-2 lg:px-2">
        <Link
          href="/"
          className="flex shrink-0 items-center dark:rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1"
          aria-label="Vijaya Nainika Consulting Home"
        >
          <img
            src="/images/vn-logo-new.png"
            alt="Vijaya Nainika Consulting Private Limited"
            className="h-16 w-auto"
          />
        </Link>

        <nav className="hidden gap-7 text-sm font-medium text-slate-700 lg:flex dark:text-slate-200">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-brand-primary dark:hover:text-brand-cyan ${
                  active ? "font-semibold text-brand-primary dark:text-brand-cyan" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-2xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-600"
            aria-label="Toggle dark mode"
          >
            {dark ? "Light" : "Dark"}
          </button>
          <div className="hidden sm:block">
            <Button href="/contact">Request Proposal</Button>
          </div>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-2xl border border-slate-300 px-3 py-2 text-xs font-semibold lg:hidden dark:border-slate-600"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden dark:border-slate-800 dark:bg-brand-darkBg">
          <div className="flex flex-col gap-3 text-sm font-medium">
            {links.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 transition hover:text-brand-primary dark:hover:text-brand-cyan ${
                    active ? "font-semibold text-brand-primary dark:text-brand-cyan" : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 sm:hidden">
              <Button href="/contact">Request Proposal</Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
