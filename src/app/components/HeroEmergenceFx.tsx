"use client";

import { useEffect, useRef } from "react";

interface Anchor {
  x: number;
  y: number;
  zone: "crown" | "side" | "body";
}

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  life: number;
  maxLife: number;
  g: number;
  cling: number;
  kind: 0 | 1 | 2; // 0 = teardrop, 1 = rivulet/streak, 2 = spray
}

/**
 * Precomputed silhouette anchor ratios matching hero-portrait-fg.webp (desktop 16:9)
 * and hero-portrait-mobile-fg.webp (mobile 9:16 with 1.38x bottom scale).
 * Avoids any main-thread drawImage/getImageData GPU readback stall on frame 1.
 */
function buildAnchors(isPortrait: boolean): Anchor[] {
  const pts: Anchor[] = [];
  const cx = 0.5;
  const headTop = isPortrait ? 0.35 : 0.24;
  const headW = isPortrait ? 0.28 : 0.115;
  const shoulderY = isPortrait ? 0.72 : 0.65;
  const shoulderW = isPortrait ? 0.44 : 0.22;

  // Hair crown & bangs arc
  for (let i = 0; i <= 18; i++) {
    const t = (i / 18) * Math.PI;
    pts.push({
      x: cx - Math.cos(t) * headW,
      y: headTop + (1 - Math.sin(t)) * (isPortrait ? 0.1 : 0.09),
      zone: "crown",
    });
  }

  // Temples, ears, jawline, shoulders & life-vest outer contour
  for (let i = 0; i < 16; i++) {
    const u = i / 15;
    const w = headW * 0.92 + Math.pow(u, 1.35) * (shoulderW - headW * 0.92);
    const y = headTop + 0.1 + u * (isPortrait ? 0.56 : 0.64);
    pts.push({ x: cx - w, y, zone: "side" });
    pts.push({ x: cx + w, y, zone: "side" });
  }

  // Sparse interior face/glasses/vest straps for occasional beads
  for (let i = 0; i < 18; i++) {
    const row = Math.floor(i / 3) / 5;
    const col = ((i % 3) - 1) * 0.55;
    const span = row < 0.45 ? headW * 0.85 : shoulderW * 0.7;
    pts.push({
      x: cx + col * span,
      y: headTop + 0.08 + row * (shoulderY - headTop + 0.14),
      zone: "body",
    });
  }

  return pts;
}

/** Smooth deceleration curve matching CSS `cubic-bezier(0.16, 1, 0.3, 1)` without getComputedStyle */
function easeOutExpoish(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return 1 - Math.pow(1 - u, 4.2);
}

export default function HeroEmergenceFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let started = false;
    let destroyed = false;

    const startFx = () => {
      if (started || destroyed) return;
      started = true;

      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width < 60 || height < 60) return;

      // Render spray/droplets at 1x CSS pixels (4x less GPU bandwidth than dpr=2 with crisp look)
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);

      const isPortrait = width / height <= 0.8;
      let isDark = document.documentElement.classList.contains("dark");

      const themeObserver = new MutationObserver(() => {
        isDark = document.documentElement.classList.contains("dark");
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      const anchors = buildAnchors(isPortrait);
      const crownPts = anchors.filter((a) => a.zone === "crown");
      const sidePts = anchors.filter((a) => a.zone === "side");
      const bodyPts = anchors.filter((a) => a.zone === "body");
      const pick = (arr: Anchor[]) => arr[(Math.random() * arr.length) | 0];

      const drops: Drop[] = [];
      const MAX_DROPS = isPortrait ? 65 : 95;

      const breachY = height * (isPortrait ? 0.94 : 0.92);
      const cx = width * 0.5;
      const halfW = width * (isPortrait ? 0.36 : 0.21);

      const spawnSplash = (intensity: number) => {
        const count = Math.round((isPortrait ? 22 : 34) * intensity);
        for (let i = 0; i < count && drops.length < MAX_DROPS; i++) {
          const side = Math.random() < 0.5 ? -1 : 1;
          const lat = 0.25 + Math.random() * 1.05;
          drops.push({
            x: cx + side * lat * halfW,
            y: breachY + (Math.random() - 0.5) * 26,
            vx: side * (65 + Math.random() * 175 * intensity),
            vy: -(210 + Math.random() * 340 * intensity) * (isPortrait ? 0.8 : 1),
            r: 1.2 + Math.random() * 2.0,
            alpha: 0.62 + Math.random() * 0.3,
            life: 0,
            maxLife: 0.48 + Math.random() * 0.48,
            g: 580 + Math.random() * 220,
            cling: 0,
            kind: 2,
          });
        }
      };

      // Matches CSS hero-subject-emerge: delay 260ms, duration 1040ms, startY = 0.86 * height
      const EMERGE_DELAY = 0.26;
      const EMERGE_DUR = 1.04;
      const START_OFFSET_Y = height * 0.86;

      const evalOffsetY = (elapsed: number): number => {
        if (elapsed <= EMERGE_DELAY) return START_OFFSET_Y;
        const u = Math.min(1, (elapsed - EMERGE_DELAY) / EMERGE_DUR);
        return START_OFFSET_Y * (1 - easeOutExpoish(u));
      };

      const spawnDrip = (offsetY: number, riseVel: number, heavy: boolean) => {
        if (drops.length >= MAX_DROPS) return;
        const roll = Math.random();
        const pt = roll < 0.38 ? pick(crownPts) : roll < 0.8 ? pick(sidePts) : pick(bodyPts);
        const x = pt.x * width + (Math.random() - 0.5) * 10;
        const y = pt.y * height + offsetY + (Math.random() - 0.5) * 6;
        if (y > height - 4 || y < 8) return;

        const out = x < cx ? -1 : 1;
        const isRiv = (riseVel < -110 && Math.random() < 0.55) || (heavy && Math.random() < 0.26);

        if (isRiv) {
          drops.push({
            x,
            y,
            vx: out * (10 + Math.random() * 38) + (Math.random() - 0.5) * 12,
            vy: Math.max(-60, riseVel * 0.16) + 55 + Math.random() * 75,
            r: heavy ? 1.45 + Math.random() * 1.1 : 1.1 + Math.random() * 0.9,
            alpha: 0.65 + Math.random() * 0.28,
            life: 0,
            maxLife: 0.44 + Math.random() * 0.4,
            g: 700 + Math.random() * 220,
            cling: 0,
            kind: 1,
          });
        } else {
          drops.push({
            x,
            y,
            vx: out * (3 + Math.random() * 14) + (Math.random() - 0.5) * 6,
            vy: 20 + Math.random() * 36,
            r: heavy ? 1.65 + Math.random() * 1.35 : 1.25 + Math.random() * 1.15,
            alpha: 0.72 + Math.random() * 0.24,
            life: 0,
            maxLife: 0.52 + Math.random() * 0.55,
            g: 640 + Math.random() * 240,
            cling: heavy ? 0.04 + Math.random() * 0.08 : 0.07 + Math.random() * 0.15,
            kind: 0,
          });
        }
      };

      const startTime = performance.now();
      let lastTime = startTime;
      let prevOffsetY = START_OFFSET_Y;
      let accum = 0;
      let s1 = false;
      let s2 = false;
      let s3 = false;

      const tick = (now: number) => {
        if (destroyed) return;

        const elapsed = (now - startTime) / 1000;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const offsetY = evalOffsetY(elapsed);
        const riseVel = dt > 0.001 ? (offsetY - prevOffsetY) / dt : 0;
        prevOffsetY = offsetY;

        if (!s1 && elapsed >= 0.16) {
          s1 = true;
          spawnSplash(0.55);
        }
        if (!s2 && elapsed >= 0.29) {
          s2 = true;
          spawnSplash(1.0);
        }
        if (!s3 && elapsed >= 0.52) {
          s3 = true;
          spawnSplash(0.7);
        }

        if (elapsed >= 0.3 && elapsed <= 2.25) {
          let rate = 0;
          if (elapsed < 1.0) {
            rate = isPortrait ? 62 : 90;
          } else if (elapsed < 1.45) {
            rate = isPortrait ? 32 : 48;
          } else {
            const fade = Math.max(0, 1 - (elapsed - 1.45) / 0.8);
            rate = (isPortrait ? 18 : 26) * fade * fade;
          }
          accum += rate * dt;
          while (accum >= 1) {
            accum -= 1;
            spawnDrip(offsetY, riseVel, elapsed < 1.15);
          }
        }

        ctx.clearRect(0, 0, width, height);
        ctx.lineCap = "round";

        // Fast zero-allocation drawing (no per-particle gradients or save/restore)
        const strokeRGB = isDark ? "208, 232, 255" : "248, 252, 255";
        const rimRGB = isDark ? "8, 20, 42" : "14, 44, 80";
        const beadRGB = isDark ? "222, 240, 255" : "255, 255, 255";

        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];

          if (d.cling > 0) {
            d.cling -= dt;
            d.y += riseVel * dt * 0.92 + 16 * dt;
          } else {
            d.life += dt;
            if (d.life >= d.maxLife || d.y > height + 16) {
              drops.splice(i, 1);
              continue;
            }
            d.vy += d.g * dt;
            d.vx *= 0.985;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
          }

          const t = d.life / d.maxLife;
          const alpha = d.alpha * (1 - t * t);
          if (alpha <= 0.02) continue;

          if (d.kind === 1 || d.kind === 2) {
            // Rivulet or outward spray streak
            const tailScale = d.kind === 1 ? 0.052 : 0.024;
            const tx = d.x - d.vx * tailScale;
            const ty = d.y - d.vy * tailScale;

            if (d.kind === 1) {
              ctx.strokeStyle = `rgba(${rimRGB}, ${(alpha * 0.16).toFixed(2)})`;
              ctx.lineWidth = d.r * 1.55;
              ctx.beginPath();
              ctx.moveTo(d.x + 0.5, d.y + 0.8);
              ctx.lineTo(tx + 0.5, ty + 0.8);
              ctx.stroke();
            }

            ctx.strokeStyle = `rgba(${strokeRGB}, ${(alpha * 0.85).toFixed(2)})`;
            ctx.lineWidth = d.r;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            if (d.kind === 1) {
              ctx.fillStyle = `rgba(${beadRGB}, ${(alpha * 0.95).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            // Glistening teardrop bead (fast ellipse + rim + highlight, zero save/restore)
            const rx = d.r * 0.82;
            const ry = d.r * (d.cling > 0 ? 1.2 : Math.min(2.5, 1.3 + Math.abs(d.vy) / 260));

            ctx.fillStyle = `rgba(${rimRGB}, ${(alpha * 0.24).toFixed(2)})`;
            ctx.beginPath();
            ctx.ellipse(d.x + 0.5, d.y + 0.8, rx * 1.12, ry * 1.05, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(${beadRGB}, ${(alpha * 0.88).toFixed(2)})`;
            ctx.beginPath();
            ctx.ellipse(d.x, d.y, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (elapsed > 2.35 && drops.length === 0) {
          ctx.clearRect(0, 0, width, height);
          themeObserver.disconnect();
          return;
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    const onEmerge = () => startFx();
    window.addEventListener("6digits-hero-emerge", onEmerge, { once: true });
    if (document.documentElement.dataset.heroAnim === "play") {
      startFx();
    }

    return () => {
      destroyed = true;
      window.removeEventListener("6digits-hero-emerge", onEmerge);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[35] h-full w-full"
    />
  );
}
