"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { findContact, profileMeta } from "../data/about";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
];

export default function Nav() {
  const email = findContact("EMAIL")?.href;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent over the hero sky when at the top of the home page
  const overHero = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-hairline bg-[var(--nav-frosted)] backdrop-blur-xl backdrop-saturate-150"
      }`}
    >
      <div className="shell flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center whitespace-nowrap text-[0.95rem] font-semibold tracking-[-0.02em] transition-colors ${
            overHero
              ? "text-white drop-shadow-[0_1px_6px_rgba(8,20,44,0.35)]"
              : "text-ink"
          }`}
        >
          {profileMeta.shortName}
        </Link>

        <nav
          aria-label="Primary"
          className={`hidden items-center gap-7 text-[0.875rem] font-medium transition-colors md:flex ${
            overHero
              ? "text-white/92 drop-shadow-[0_1px_6px_rgba(8,20,44,0.32)]"
              : "text-ink-secondary"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-11 items-center transition-colors ${
                overHero ? "hover:text-white" : "hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle overHero={overHero} />

          {email ? (
            <a
              href={email}
              className={`inline-flex min-h-11 shrink-0 items-center text-[0.875rem] font-semibold transition-colors ${
                overHero
                  ? "text-white drop-shadow-[0_1px_6px_rgba(8,20,44,0.35)] hover:text-white/85"
                  : "text-accent hover:text-accent-hover"
              }`}
            >
              Email me
            </a>
          ) : null}
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className={`shell flex items-center justify-between gap-2 text-[0.78rem] min-[390px]:text-[0.82rem] font-medium transition-colors md:hidden ${
          overHero
            ? "border-t border-white/15 text-white/92 drop-shadow-[0_1px_6px_rgba(8,20,44,0.35)]"
            : "border-t border-hairline text-ink-secondary"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap ${
              overHero ? "hover:text-white" : "hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
