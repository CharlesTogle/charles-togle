import { findContact, profileMeta } from "../data/about";
import { headlineMetrics } from "../data/portfolio";
import FlyingFish from "./FlyingFish";
import HeroEmergenceFx from "./HeroEmergenceFx";
import HeroEntrance, { HeroNightLayer } from "./HeroEntrance";

export default function Hero() {
  const email = findContact("EMAIL");

  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative flex h-svh min-h-[600px] w-full flex-col justify-end overflow-hidden bg-[#1e4068] dark:bg-[#070d18]"
      >
        {/* Stage container has 6px bleed (-inset-1.5) so pure translate3d eruption rumble never exposes edges or triggers scale/rotate re-rasterization */}
        <div className="hero-stage absolute -inset-1.5 overflow-hidden">
          {/* Layer 1: Clean ocean & sky background plates (day SSR + night on-demand) */}
          <div className="absolute inset-0 z-0">
            <picture className="hero-day-layer absolute inset-0 block h-full w-full">
              <source media="(max-aspect-ratio: 4/5)" srcSet="/hero-bg-mobile.webp" type="image/webp" />
              <img
                data-hero-img="day"
                src="/hero-bg.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="hero-media h-full w-full object-cover select-none"
              />
            </picture>

            {/* Clean sharp night ocean+sky plate (mounted lazily via HeroNightLayer) */}
            <HeroNightLayer layer="bg" />
          </div>

          {/* Subtle upper sky veil so crisp white display typography reads over clouds and moonlit sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[52%] bg-gradient-to-b from-[#0b1f3b]/28 via-[#0b1f3b]/8 to-transparent dark:from-[#040812]/38 dark:via-transparent"
          />

          {/* Layer 2: Colossal iOS Lock Screen depth headline revealed first over open sky, then occluded by Charles */}
          <div className="hero-headline-wrap pointer-events-none absolute inset-x-0 z-20 flex justify-center px-3">
            <h1
              id="hero-heading"
              className="depth-display hero-enter-title text-center text-white/[0.97] dark:text-[#f5f5f7]/[0.95] select-none sm:whitespace-nowrap"
            >
              Software
              <br className="sm:hidden" /> Engineer
            </h1>
          </div>

          {/* Layer 2.5 (z-25): Realistic ambient schools of flying fish, dolphins & whale flukes behind Charles */}
          <FlyingFish />

          {/* Layer 3: Foreground subject cutouts emerging upward from the sea to cover the headline */}
          <div
            data-hero-subject
            className="hero-emerge-subject pointer-events-none absolute inset-0 z-30"
          >
            <picture className="hero-day-layer pointer-events-none absolute inset-0 block h-full w-full">
              <source media="(max-aspect-ratio: 4/5)" srcSet="/hero-portrait-mobile-fg.webp" type="image/webp" />
              <img
                data-hero-img="day"
                data-hero-fg="day"
                src="/hero-portrait-fg.webp"
                alt="Charles Nathaniel Togle, Software Engineer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="hero-media pointer-events-none h-full w-full object-cover select-none"
              />
            </picture>
            <HeroNightLayer layer="fg" />
          </div>

          {/* Layer 3.5 (z-35): One-shot eruption sea spray, rivulets & silhouette-tracked water drips */}
          <HeroEmergenceFx />
        </div>

        {/* Gates the Sea-Emergence sequence on real bg + fg img.decode() and warms night assets afterward */}
        <HeroEntrance />

        {/* Layer 4: Minimal single-row bottom bar (desktop/tablet only; moved below hero on mobile) */}
        <div className="hero-enter-bar relative z-40 hidden w-full bg-gradient-to-t from-[#08111f]/78 via-[#08111f]/35 to-transparent pt-14 pb-7 sm:block dark:from-[#060910]/86 dark:via-[#060910]/40">
          <div className="shell flex flex-row items-center justify-between gap-3">
            <p className="text-[1.05rem] text-white/90">
              <strong className="font-semibold text-white">{profileMeta.fullName}</strong>
              <span aria-hidden="true" className="mx-2 text-white/45">·</span>
              <span>{profileMeta.currentCompany}</span>
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {email?.href ? (
                <a
                  href={email.href}
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4.5 py-2 text-[0.88rem] font-semibold tracking-[-0.01em] text-[#1d1d1f] transition-colors hover:bg-white/90 dark:bg-[#f5f5f7] dark:text-[#0d0e11] dark:hover:bg-white"
                >
                  {email.val}
                </a>
              ) : null}

              <a
                href="/RESUME_CHARLES_TOGLE.pdf"
                download
                className="inline-flex min-h-10 items-center text-[0.88rem] font-medium text-white/92 underline decoration-white/45 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile identity & quick actions strip directly beneath the unobstructed 100svh hero */}
      <section
        aria-label="Introduction and contact"
        className="border-b border-hairline bg-ground py-6 sm:hidden"
      >
        <div className="shell">
          <p className="text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">
            {profileMeta.fullName}
          </p>
          <p className="mt-0.5 text-[0.9rem] text-ink-secondary">
            {profileMeta.currentTitle} at {profileMeta.currentCompany}
            <span aria-hidden="true" className="mx-1.5 text-ink-tertiary">·</span>
            {profileMeta.location}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {email?.href ? (
              <a href={email.href} className="btn-primary">
                {email.val}
              </a>
            ) : null}

            <a href="/RESUME_CHARLES_TOGLE.pdf" download className="quiet-link">
              Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Unboxed full-width Keynote metrics band directly beneath the 100svh hero */}
      <section
        id="metrics"
        aria-label="Verified production engineering metrics"
        className="border-b border-hairline bg-band"
      >
        <div className="shell grid divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {headlineMetrics.map((metric) => (
            <a key={metric.id} href={`#${metric.roleId}`} className="metric-cell group">
              <p className="tabular text-[2.45rem] leading-none font-bold tracking-[-0.036em] text-ink sm:text-[2.75rem]">
                {metric.value}
              </p>
              <p className="mt-3 text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">
                {metric.label}
              </p>
              <p className="tabular mt-1 text-[0.84rem] leading-[1.48] text-ink-secondary">
                {metric.baseline} · {metric.detail}
              </p>
              <span className="metric-company mt-auto pt-3 text-[0.8rem] font-medium text-accent underline decoration-transparent underline-offset-4 transition-colors">
                {metric.company}
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
