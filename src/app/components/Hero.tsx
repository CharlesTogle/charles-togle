import { findContact, profileMeta } from "../data/about";
import { headlineMetrics } from "../data/portfolio";
import FlyingFish from "./FlyingFish";
import HeroEntrance from "./HeroEntrance";

const LQIP_DESKTOP_DAY =
  "data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAADwBQCdASogABIAPtFWpE0oJKOiMBgIAQAaCWwAnTKEdNA55YEs/KcGQoQFeDv7VlBWgssWW2rdAAD90kY+FFp4iwLhFpQGZpCmNHCqid2c03MMMho9SpEsYgYd6uJljevv6A4HFWNUGmqr3yDM3fifhgcfXMRmOqre5NIdPwo7nA8m1ZeVF1AmPBgpujTj7jqvKH4LIm6J3JRZP/cSrL393zYAIllw5GC642LLuK7g2WENyLqD4WY+FyXIFpHhIvoLkFxNZB4j8Db6mGuSHCxwy+7U8+YB3SF6lQxexaSwFB+0TphFvdjlwsPn9qw3AAA=";

const LQIP_DESKTOP_NIGHT =
  "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACwBQCdASogABIAPtFYpUyoJSOiKA1RABoJZgCdMt1wtJePBzHJ0dmltfZIrgKek8crxHQtTsAA/vhQaE2mbvx/FMv2QC8GOCmkugRKfwT8J5FOXy1hWZtgPnTKkOZvmUKkDu9qt7Cc14lvTQX9FnRp2oBrgxBR3E0Hh6DP2bj9AsQg9fEw1uAxYN2/BJX0BxaI4r41pIBorPGzh/mVTevXDi2A+4fHUK/HI8LRy5i23wfpd5jgTzmqd0kB6omEfhRfTnCwAAA=";

const LQIP_MOBILE_DAY =
  "data:image/webp;base64,UklGRiYBAABXRUJQVlA4IBoBAAAQBwCdASoYACsAPtFapEuoJaOhqrgN+QAaCWgArh2NIXgpCn71JMjW+1x2K4b9J5epn7weyeVoZSlCqJ8/7ri0wAD+xCyPZvzC2veHFrfVP4fF3sI3553160t52fVDRJ6H2dO/POGIyIyGrdxJJi6pZWSn3iwE/MXrrUVq2TAzyhNzBffaKhEqH/+iBvtId0pR1uqXgbTF9t5dXXFAIfh5DlS4rrdMEzVL4SgTge4TVcpAuOaaO70Kq+OHuL8LbdhOF6TWJ1p5y8ORH/UjEhpJrCRyuH9hJrHwfoKUv06UjJ9jhSXgB/wmu+koOVWKKYogj8sMwlmGSHmbRS1sJaplbX4mpWC5rqLjkVoiPREUKaGPRmTLPDpsAAA=";

const LQIP_MOBILE_NIGHT =
  "data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAACwBQCdASoYACsAPtFSokyoJCMiMBVdUQAaCUATpnJxPpe+yR5nSaHfYNIjCWjOTWHi4VdLnQAA/vb04hEhhPGA7+rE5yIw1QQnZdfiEVvneb9pdEGY91u/4jUSE2yILMFah0tjg38WmMsBw8Pl+6IPTA72iqptJW1U9o3O9y5pjzCSfSCzA/9tg16A2nYr/PRwvWHO0rnKdRC1FLyynqpNHECcwqj7/t3Xarz+2d19qjIRKVpVf9/28X1ii5fptMPEVg1FZ4C6yHavgAA=";

export default function Hero() {
  const email = findContact("EMAIL");

  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative flex h-svh min-h-[600px] w-full flex-col justify-end overflow-hidden bg-[#1e4068] dark:bg-[#070d18]"
      >
        {/* Instant frame-0 pixel-aligned blurred LQIP placeholders (zero blue-wall flash on slow mobile) */}
        <picture className="hero-day-layer hero-enter-photo pointer-events-none absolute inset-0 z-0 block h-full w-full">
          <source media="(max-aspect-ratio: 4/5)" srcSet={LQIP_MOBILE_DAY} type="image/webp" />
          <img
            src={LQIP_DESKTOP_DAY}
            alt=""
            aria-hidden="true"
            className="hero-media h-full w-full object-cover blur-2xl select-none"
          />
        </picture>
        <picture className="hero-night-layer hero-enter-photo pointer-events-none absolute inset-0 z-0 block h-full w-full">
          <source media="(max-aspect-ratio: 4/5)" srcSet={LQIP_MOBILE_NIGHT} type="image/webp" />
          <img
            src={LQIP_DESKTOP_NIGHT}
            alt=""
            aria-hidden="true"
            className="hero-media h-full w-full object-cover blur-2xl select-none"
          />
        </picture>

        {/* Layer 1: Full-bleed day photograph (SSR for zero-latency preload discovery; night mounts lazily via HeroEntrance) */}
        <picture className="hero-day-layer hero-enter-photo absolute inset-0 z-0 block h-full w-full">
          <source media="(max-aspect-ratio: 4/5)" srcSet="/hero-portrait-mobile.webp" type="image/webp" />
          <img
            data-hero-img="day"
            src="/hero-portrait.jpg"
            alt="Charles Nathaniel Togle, Software Engineer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="hero-media hero-sharp h-full w-full object-cover select-none"
          />
        </picture>

        {/* Subtle upper sky veil so crisp white display typography reads over clouds and moonlit sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[52%] bg-gradient-to-b from-[#0b1f3b]/28 via-[#0b1f3b]/8 to-transparent dark:from-[#040812]/38 dark:via-transparent"
        />

        {/* Layer 2: Colossal iOS Lock Screen depth headline tucked behind Charles's portrait */}
        <div className="hero-headline-wrap pointer-events-none absolute inset-x-0 z-20 flex justify-center px-3">
          <h1
            id="hero-heading"
            className="depth-display hero-enter-title text-center text-white/[0.97] dark:text-[#f5f5f7]/[0.95] select-none sm:whitespace-nowrap"
          >
            Software
            <br className="sm:hidden" /> Engineer
          </h1>
        </div>

        {/* Layer 2.5 (z-25): Realistic ambient schools of flying fish gliding over the sea behind Charles */}
        <FlyingFish />

        {/* Layer 3: Pixel-exact day foreground depth cutout placed in front of headline & flying fish */}
        <picture className="hero-day-layer hero-enter-photo pointer-events-none absolute inset-0 z-30 block h-full w-full">
          <source media="(max-aspect-ratio: 4/5)" srcSet="/hero-portrait-mobile-fg.webp" type="image/webp" />
          <img
            data-hero-img="day"
            src="/hero-portrait-fg.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="hero-media hero-sharp pointer-events-none h-full w-full object-cover select-none"
          />
        </picture>

        {/* Mounts night layers on-demand (zero light-mode bandwidth contention) and triggers Depth Rise on real img.decode() */}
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
