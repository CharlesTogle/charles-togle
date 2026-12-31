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
  const email = findContact("EMAIL");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Transparent over the hero sky when at the top of the home page and drawer is closed
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          overHero
            ? "border-b border-transparent bg-transparent"
            : "border-b border-hairline bg-[var(--nav-frosted)] backdrop-blur-xl backdrop-saturate-150"
        }`}
      >
        <div className="shell hero-enter-nav flex h-14 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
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

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <ThemeToggle overHero={overHero} />

            {email?.href ? (
              <a
                href={email.href}
                className={`hidden min-h-11 shrink-0 items-center text-[0.875rem] font-semibold transition-colors md:inline-flex ${
                  overHero
                    ? "text-white drop-shadow-[0_1px_6px_rgba(8,20,44,0.35)] hover:text-white/85"
                    : "text-accent hover:text-accent-hover"
                }`}
              >
                Email me
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors md:hidden ${
                overHero
                  ? "text-white drop-shadow-[0_1px_6px_rgba(8,20,44,0.35)] hover:bg-white/12"
                  : "text-ink hover:bg-band"
              }`}
            >
              <span className="relative flex h-4 w-4.5 items-center justify-center" aria-hidden="true">
                <span
                  className={`absolute h-[1.75px] w-4.5 rounded-full bg-current transition-transform duration-200 ease-out ${
                    menuOpen ? "translate-y-0 rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4.5 rounded-full bg-current transition-transform duration-200 ease-out ${
                    menuOpen ? "translate-y-0 -rotate-45" : "translate-y-[4px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 transition-opacity duration-200 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Dimmed backdrop */}
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        />

        {/* Sheet */}
        <aside
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className={`absolute top-14 right-0 bottom-0 flex w-[min(84vw,320px)] flex-col border-l border-hairline bg-ground/96 px-6 pt-5 pb-7 shadow-2xl backdrop-blur-2xl transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav aria-label="Mobile sections" className="divide-y divide-hairline">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-13 items-center justify-between text-[1.125rem] font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
              >
                <span>{link.label}</span>
                <svg
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-ink-tertiary"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-hairline pt-5">
            <p className="text-[0.95rem] font-semibold tracking-[-0.015em] text-ink">
              {profileMeta.fullName}
            </p>
            <p className="mt-0.5 text-[0.84rem] text-ink-secondary">
              {profileMeta.currentTitle} · {profileMeta.currentCompany}
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {email?.href ? (
                <a
                  href={email.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full"
                >
                  {email.val}
                </a>
              ) : null}

              <a
                href="/RESUME_CHARLES_TOGLE.pdf"
                download
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="quiet-link justify-center"
              >
                Resume (PDF)
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
