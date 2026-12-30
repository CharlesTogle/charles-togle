import { Suspense } from "react";
import Link from "next/link";
import { findContact, profileMeta } from "../data/about";
import VisitCount, { VisitCountLoading } from "./VisitCount";

const socials = ["GITHUB", "LINKEDIN"] as const;
const socialNames: Record<(typeof socials)[number], string> = {
  GITHUB: "GitHub",
  LINKEDIN: "LinkedIn",
};

export default function Contact() {
  const email = findContact("EMAIL");

  return (
    <footer
      id="contact"
      className="border-t border-hairline bg-ground pt-20 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="shell">
        <h2 className="display-footer max-w-[14ch]">
          Need someone who ships from day one?
        </h2>

        <p className="mt-7 max-w-[54ch] text-[1.1rem] leading-[1.6] text-ink-secondary sm:text-[1.2rem]">
          Currently a{" "}
          <strong className="font-semibold text-ink">
            {profileMeta.currentTitle} at {profileMeta.currentCompany}
          </strong>
          , open to select freelance and consulting engagements. Email is the fastest way to reach me.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          {email?.href ? (
            <a href={email.href} className="btn-primary px-6 py-3.5 text-[1rem]">
              {email.val}
            </a>
          ) : null}

          <a href="/RESUME_CHARLES_TOGLE.pdf" download className="quiet-link text-[1rem]">
            Download resume (PDF)
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-hairline pt-7 text-[0.875rem] text-ink-tertiary md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((label) => {
              const item = findContact(label);
              return item?.href ? (
                <a
                  key={label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink transition-colors hover:text-accent"
                >
                  {socialNames[label]}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null;
            })}
            <Link href="/blog" className="font-medium text-ink transition-colors hover:text-accent">
              Blog
            </Link>
          </div>

          <div className="tabular flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{profileMeta.homeBase}</span>
            <Suspense fallback={<VisitCountLoading />}>
              <VisitCount />
            </Suspense>
            <span>© 2026 {profileMeta.shortName}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.86rem] text-ink-tertiary">
            I redesign this portfolio often so you might see a different look next time :DDD
          </p>
          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-1.5 text-[0.84rem] font-medium text-ink transition-colors hover:bg-band"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="m6 11 6-6 6 6" />
            </svg>
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
