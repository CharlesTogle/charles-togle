"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

function waitForImage(img: HTMLImageElement): Promise<void> {
  const ready =
    img.complete && img.naturalWidth > 0
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        });

  return ready.then(() =>
    typeof img.decode === "function" ? img.decode().catch(() => {}) : undefined,
  );
}

function subscribeDark(callback: () => void) {
  window.addEventListener("6digits-theme-change", callback);
  return () => window.removeEventListener("6digits-theme-change", callback);
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getIsDarkServerSnapshot() {
  return false;
}

/**
 * Mounts night background or foreground layers on-demand (zero light-mode bandwidth contention),
 * staying inside the same `.hero-enter-bg` / `.hero-emerge-subject` parent as day layers so
 * theme toggles stay 100% locked together even mid-animation.
 */
export function HeroNightLayer({ layer }: { layer: "bg" | "fg" }) {
  const isDark = useSyncExternalStore(
    subscribeDark,
    getIsDarkSnapshot,
    getIsDarkServerSnapshot,
  );
  const [warmedNight, setWarmedNight] = useState(false);

  useEffect(() => {
    const onWarm = () => setWarmedNight(true);
    window.addEventListener("6digits-hero-warm-night", onWarm, { once: true });
    return () => window.removeEventListener("6digits-hero-warm-night", onWarm);
  }, []);

  if (!isDark && !warmedNight) return null;

  if (layer === "bg") {
    return (
      <picture className="hero-night-layer absolute inset-0 block h-full w-full">
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet="/hero-bg-night-mobile.webp"
          type="image/webp"
        />
        <img
          data-hero-img="night"
          src="/hero-bg-night.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="hero-media h-full w-full object-cover select-none"
        />
      </picture>
    );
  }

  return (
    <picture className="hero-night-layer pointer-events-none absolute inset-0 block h-full w-full">
      <source
        media="(max-aspect-ratio: 4/5)"
        srcSet="/hero-portrait-night-mobile-fg.webp"
        type="image/webp"
      />
      <img
        data-hero-img="night"
        data-hero-fg="night"
        src="/hero-portrait-night-fg.webp?v=2"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="hero-media pointer-events-none h-full w-full object-cover select-none"
      />
    </picture>
  );
}

export default function HeroEntrance() {
  // Gate the Sea-Emergence entrance strictly on real decode of the initial theme's bg + fg images
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.heroAnim !== "pending") return;

    // If the browser restored a mid-page scroll position on reload, skip the intro & unlock immediately
    if (window.scrollY > 40) {
      root.dataset.heroAnim = "done";
      if (!root.classList.contains("dark")) {
        window.dispatchEvent(new Event("6digits-hero-warm-night"));
      }
      return;
    }

    const initialDark = root.classList.contains("dark");
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let settleTimer = 0;

    const trigger = () => {
      if (cancelled) return;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (cancelled) return;
          root.dataset.heroAnim = "play";
          window.dispatchEvent(new Event("6digits-hero-emerge"));

          // Unlock scroll & mark CSS entrance done right as rise + rumble finish, then warm night assets
          settleTimer = window.setTimeout(() => {
            if (cancelled) return;
            root.dataset.heroAnim = "done";
            if (!initialDark) {
              window.dispatchEvent(new Event("6digits-hero-warm-night"));
            }
          }, 1450);
        });
      });
    };

    const activeKey = initialDark ? "night" : "day";
    const imgs = Array.from(
      document.querySelectorAll<HTMLImageElement>(`img[data-hero-img="${activeKey}"]`),
    );

    const failsafe = window.setTimeout(trigger, 4500);

    if (imgs.length === 0) {
      trigger();
    } else {
      Promise.all(imgs.map(waitForImage)).then(() => {
        window.clearTimeout(failsafe);
        trigger();
      });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  // Clean up data-hero-anim on unmount (e.g. client-side nav to /blog)
  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.heroAnim;
    };
  }, []);

  return null;
}
