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

export default function HeroEntrance() {
  const isDark = useSyncExternalStore(
    subscribeDark,
    getIsDarkSnapshot,
    getIsDarkServerSnapshot,
  );
  const [warmedNight, setWarmedNight] = useState(false);
  const mountNight = isDark || warmedNight;

  // Gate the Depth Rise animation strictly on real decode of the active theme's bg + fg images
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.heroAnim !== "pending") return;

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let warmTimer = 0;

    const trigger = () => {
      if (cancelled) return;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (!cancelled) {
            root.dataset.heroAnim = "play";
            // Silently warm night layers after light-mode hero is on screen so theme toggle is instant
            if (!isDark) {
              warmTimer = window.setTimeout(() => {
                if (!cancelled) setWarmedNight(true);
              }, 900);
            }
          }
        });
      });
    };

    const activeKey = isDark ? "night" : "day";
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
      window.clearTimeout(warmTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isDark, mountNight]);

  // Clean up data-hero-anim on unmount (e.g. client-side nav to /blog)
  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.heroAnim;
    };
  }, []);

  if (!mountNight) return null;

  return (
    <>
      {/* Night background layer (z-0) */}
      <picture className="hero-night-layer hero-enter-photo absolute inset-0 z-0 block h-full w-full">
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet="/hero-portrait-night-mobile.webp"
          type="image/webp"
        />
        <img
          data-hero-img="night"
          src="/hero-portrait-night.jpg?v=2"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="hero-media hero-sharp h-full w-full object-cover select-none"
        />
      </picture>

      {/* Night foreground cutout layer (z-30) */}
      <picture className="hero-night-layer hero-enter-photo pointer-events-none absolute inset-0 z-30 block h-full w-full">
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet="/hero-portrait-night-mobile-fg.webp"
          type="image/webp"
        />
        <img
          data-hero-img="night"
          src="/hero-portrait-night-fg.webp?v=2"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="hero-media hero-sharp pointer-events-none h-full w-full object-cover select-none"
        />
      </picture>
    </>
  );
}
