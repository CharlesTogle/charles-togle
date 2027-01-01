"use client";

import { useEffect, useRef } from "react";

interface FlyingFishEntity {
  kind: "flying-fish";
  x: number;
  y: number;
  waterY: number;
  vx: number;
  vy: number;
  gravity: number;
  glideLift: number;
  scale: number;
  dir: 1 | -1;
  wingPhase: number;
  glintOffset: number;
  stage: "delay" | "air";
  delay: number;
  age: number;
  tailSkimmed: boolean;
}

interface DolphinEntity {
  kind: "dolphin";
  x: number;
  y: number;
  waterY: number;
  vx: number;
  vy: number;
  gravity: number;
  scale: number;
  dir: 1 | -1;
  stage: "delay" | "air";
  delay: number;
  age: number;
  flukePhase: number;
}

interface WhaleTailEntity {
  kind: "whale-tail";
  x: number;
  waterY: number;
  scale: number;
  tilt: number; // subtle natural lean
  age: number;
  duration: number;
  dripTimer: number;
  entrySplashed: boolean;
  exitSplashed: boolean;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  scale: number;
  mist?: boolean;
}

interface SurfaceRing {
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export default function FlyingFish() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const fishes: FlyingFishEntity[] = [];
    const dolphins: DolphinEntity[] = [];
    const whales: WhaleTailEntity[] = [];
    const droplets: Droplet[] = [];
    const rings: SurfaceRing[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    const spawnSplash = (
      x: number,
      y: number,
      scale: number,
      intensity: number,
      dir: 1 | -1,
    ) => {
      // Concentric perspective-foreshortened water ripples
      rings.push({
        x,
        y,
        rx: 5 * scale,
        maxRx: (34 + intensity * 24) * scale,
        alpha: Math.min(0.72, 0.44 + intensity * 0.16),
        life: 0,
        maxLife: 0.78 + intensity * 0.3,
      });
      if (intensity >= 0.85) {
        rings.push({
          x: x + dir * 4 * scale,
          y: y + 1 * scale,
          rx: 3 * scale,
          maxRx: (22 + intensity * 16) * scale,
          alpha: 0.48,
          life: 0,
          maxLife: 0.58 + intensity * 0.2,
        });
      }

      // Subtle feathery mist right above the surface (small, natural — never round cotton balls)
      const mistCount = Math.round((4 + intensity * 6) * Math.max(0.7, scale));
      for (let i = 0; i < mistCount; i++) {
        droplets.push({
          x: x + (Math.random() - 0.5) * 16 * scale,
          y: y - Math.random() * 3 * scale,
          vx: (dir * (10 + Math.random() * 20) + (Math.random() - 0.5) * 32) * scale,
          vy: -(28 + Math.random() * 44 * intensity) * scale,
          radius: (1.6 + Math.random() * 2.4) * scale,
          alpha: 0.24 + Math.random() * 0.16,
          life: 0,
          maxLife: 0.36 + Math.random() * 0.3,
          scale,
          mist: true,
        });
      }

      // Crisp sunlit white spray droplets
      const count = Math.round((10 + intensity * 16) * Math.max(0.75, scale));
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 2.1;
        const upward = -(52 + Math.random() * 105 * intensity) * scale;
        const forward = (dir * (18 + Math.random() * 38) + spread * 42) * scale;
        droplets.push({
          x: x + (Math.random() - 0.5) * 10 * scale,
          y: y - Math.random() * 3 * scale,
          vx: forward,
          vy: upward,
          radius: (1.05 + Math.random() * 2.0) * scale,
          alpha: 0.72 + Math.random() * 0.26,
          life: 0,
          maxLife: 0.4 + Math.random() * 0.46,
          scale,
        });
      }
    };

    const spawnFlyingFishSchool = (side?: "left" | "right", immediate = false) => {
      if (width < 100 || height < 100) return;

      const isPortrait = width / height <= 0.8;
      const chosenSide = side ?? (Math.random() < 0.5 ? "left" : "right");
      const depthT = 0.22 + Math.random() * 0.78; // keep clearly visible in mid-to-foreground ocean
      const baseWaterY = isPortrait
        ? height * (0.65 + depthT * 0.18)
        : height * (0.55 + depthT * 0.27);
      const baseScale = (1.05 + depthT * 1.05) * (isPortrait ? 0.65 : 1);

      const dir: 1 | -1 =
        chosenSide === "left"
          ? Math.random() < 0.72
            ? 1
            : -1
          : Math.random() < 0.72
            ? -1
            : 1;

      const baseX =
        chosenSide === "left"
          ? width * (dir === 1 ? 0.05 + Math.random() * 0.16 : 0.22 + Math.random() * 0.12)
          : width * (dir === -1 ? 0.78 + Math.random() * 0.16 : 0.64 + Math.random() * 0.14);

      const count = 3 + Math.floor(Math.random() * 2); // 3-4 flying fish per school

      for (let i = 0; i < count; i++) {
        const sc = baseScale * (0.86 + Math.random() * 0.26);
        const minWaterY = isPortrait ? height * 0.64 : height * 0.53;
        const maxWaterY = isPortrait ? height * 0.85 : height * 0.86;
        const waterY = Math.min(
          maxWaterY,
          Math.max(minWaterY, baseWaterY + (Math.random() - 0.5) * 44 * (baseScale * 0.6)),
        );
        const x = baseX + (Math.random() - 0.5) * (isPortrait ? 40 : 85);
        const speedMul = isPortrait ? 0.68 : 1;
        const speed = (128 + Math.random() * 55) * (0.72 + depthT * 0.48) * speedMul;
        const launchVy = -(72 + Math.random() * 30) * (0.72 + depthT * 0.48) * speedMul;

        fishes.push({
          kind: "flying-fish",
          x,
          y: waterY,
          waterY,
          vx: dir * speed,
          vy: launchVy,
          gravity: (128 + Math.random() * 20) * (0.72 + depthT * 0.48) * speedMul,
          glideLift: (44 + Math.random() * 16) * (0.72 + depthT * 0.48) * speedMul,
          scale: sc,
          dir,
          wingPhase: Math.random() * Math.PI * 2,
          glintOffset: Math.random() * Math.PI * 2,
          stage: "delay",
          delay: immediate ? i * 0.09 : 0.04 + i * (0.1 + Math.random() * 0.12),
          age: 0,
          tailSkimmed: false,
        });
      }
    };

    const spawnDolphinPod = (side?: "left" | "right", immediate = false) => {
      if (width < 100 || height < 100) return;

      const isPortrait = width / height <= 0.8;
      const chosenSide = side ?? (Math.random() < 0.5 ? "left" : "right");
      const depthT = 0.28 + Math.random() * 0.68;
      const baseWaterY = isPortrait
        ? height * (0.66 + depthT * 0.16)
        : height * (0.58 + depthT * 0.22);
      const baseScale = (0.85 + depthT * 0.72) * (isPortrait ? 0.6 : 1);

      const dir: 1 | -1 = chosenSide === "left" ? 1 : -1;
      const baseX =
        chosenSide === "left"
          ? width * (0.06 + Math.random() * 0.14)
          : width * (0.76 + Math.random() * 0.16);

      const count = Math.random() < 0.65 ? 2 : 3;

      for (let i = 0; i < count; i++) {
        const sc = baseScale * (0.88 + Math.random() * 0.22);
        const minWaterY = isPortrait ? height * 0.65 : height * 0.56;
        const maxWaterY = isPortrait ? height * 0.84 : height * 0.84;
        const waterY = Math.min(maxWaterY, Math.max(minWaterY, baseWaterY + (i - 0.5) * 18));
        const x = baseX - dir * i * (36 * sc);
        const speedMul = isPortrait ? 0.68 : 1;

        dolphins.push({
          kind: "dolphin",
          x,
          y: waterY + 6,
          waterY,
          vx: dir * (135 + Math.random() * 35) * (0.75 + depthT * 0.35) * speedMul,
          vy: -(162 + Math.random() * 32) * (0.75 + depthT * 0.35) * speedMul,
          gravity: 275 * (0.75 + depthT * 0.35) * speedMul,
          scale: sc,
          dir,
          stage: "delay",
          delay: immediate ? 0.35 + i * 0.24 : 0.08 + i * 0.26,
          age: 0,
          flukePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnWhaleTail = (side?: "left" | "right") => {
      if (width < 100 || height < 100 || whales.length >= 1) return;

      const isPortrait = width / height <= 0.8;
      const chosenSide = side ?? (Math.random() < 0.5 ? "left" : "right");
      const depthT = 0.18 + Math.random() * 0.52;
      const waterY = isPortrait
        ? height * (0.66 + depthT * 0.14)
        : height * (0.56 + depthT * 0.18);
      const scale = (0.82 + depthT * 0.62) * (isPortrait ? 0.6 : 1);
      const x =
        chosenSide === "left"
          ? width * (0.14 + Math.random() * 0.16)
          : width * (0.72 + Math.random() * 0.17);

      whales.push({
        kind: "whale-tail",
        x,
        waterY,
        scale,
        tilt: (Math.random() - 0.5) * 0.22,
        age: 0,
        duration: 3.1 + Math.random() * 0.7,
        dripTimer: 0,
        entrySplashed: false,
        exitSplashed: false,
      });
    };

    const drawFlyingFish = (f: FlyingFishEntity) => {
      const alt = Math.max(0, f.waterY - f.y);
      const s = f.scale;

      // Water surface shadow beneath gliding fish
      if (alt > 2) {
        ctx.save();
        const shadowAlpha = Math.max(0.06, (isDark ? 0.36 : 0.28) - alt / (220 * s));
        ctx.fillStyle = isDark
          ? `rgba(2, 6, 16, ${shadowAlpha.toFixed(3)})`
          : `rgba(5, 18, 40, ${shadowAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(f.x, f.waterY + 1.5, 15 * s, 2.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const angle = Math.atan2(f.vy, Math.abs(f.vx)) * 0.72;
      const shimmer = 0.65 + 0.35 * Math.sin(f.age * 15 + f.glintOffset);
      const wingFlutter = Math.sin(f.wingPhase) * 0.14;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.scale(f.dir * s, s);
      ctx.rotate(angle);

      // Far pectoral wing
      ctx.save();
      ctx.rotate(-0.34 - wingFlutter);
      const farWing = ctx.createLinearGradient(0, 0, -15, -13);
      if (isDark) {
        farWing.addColorStop(0, "rgba(150, 188, 224, 0.52)");
        farWing.addColorStop(1, "rgba(210, 232, 252, 0.1)");
      } else {
        farWing.addColorStop(0, "rgba(182, 218, 248, 0.64)");
        farWing.addColorStop(1, "rgba(232, 246, 255, 0.14)");
      }
      ctx.fillStyle = farWing;
      ctx.beginPath();
      ctx.moveTo(4, -1.6);
      ctx.quadraticCurveTo(-5, -14, -16, -9.5);
      ctx.quadraticCurveTo(-9, -4, -3, -0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Asymmetric forked caudal tail fin
      ctx.fillStyle = isDark ? "rgba(10, 28, 54, 0.92)" : "rgba(18, 52, 92, 0.9)";
      ctx.beginPath();
      ctx.moveTo(-12.5, 0);
      ctx.lineTo(-20.5, -4.5);
      ctx.lineTo(-16, 0);
      ctx.lineTo(-22, 6);
      ctx.closePath();
      ctx.fill();

      // Torpedo body: marine navy dorsal -> sunlit/moonlit silver belly
      const bodyGrad = ctx.createLinearGradient(0, -4, 0, 4.2);
      if (isDark) {
        bodyGrad.addColorStop(0, "#071428");
        bodyGrad.addColorStop(0.42, "#193b63");
        bodyGrad.addColorStop(0.7, "#aac8e6");
        bodyGrad.addColorStop(1, "#e6f1fc");
      } else {
        bodyGrad.addColorStop(0, "#0c2547");
        bodyGrad.addColorStop(0.4, "#275b8f");
        bodyGrad.addColorStop(0.68, "#dff0ff");
        bodyGrad.addColorStop(1, "#ffffff");
      }
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.quadraticCurveTo(6, -4.2, -13, -1.3);
      ctx.lineTo(-13, 1.4);
      ctx.quadraticCurveTo(5, 4.4, 16, 0);
      ctx.closePath();
      ctx.fill();

      // Specular flank glint
      ctx.strokeStyle = isDark
        ? `rgba(220, 236, 255, ${(0.58 * shimmer).toFixed(3)})`
        : `rgba(255, 255, 255, ${(0.65 * shimmer).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(11.5, 0.7);
      ctx.quadraticCurveTo(1, 1.8, -9.5, 0.5);
      ctx.stroke();

      // Near outstretched translucent pectoral wing
      ctx.save();
      ctx.rotate(0.24 + wingFlutter);
      const nearWing = ctx.createLinearGradient(4.5, 0, -17, 14);
      if (isDark) {
        nearWing.addColorStop(0, "rgba(186, 214, 242, 0.68)");
        nearWing.addColorStop(0.55, "rgba(128, 168, 210, 0.34)");
        nearWing.addColorStop(1, "rgba(218, 236, 255, 0.08)");
      } else {
        nearWing.addColorStop(0, "rgba(222, 240, 255, 0.78)");
        nearWing.addColorStop(0.55, "rgba(176, 212, 244, 0.42)");
        nearWing.addColorStop(1, "rgba(255, 255, 255, 0.1)");
      }
      ctx.fillStyle = nearWing;
      ctx.beginPath();
      ctx.moveTo(5, 0.5);
      ctx.quadraticCurveTo(-4.5, 14.5, -17, 10);
      ctx.quadraticCurveTo(-10.5, 4, -3.5, 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = isDark ? "rgba(215, 234, 255, 0.32)" : "rgba(255, 255, 255, 0.4)";
      ctx.lineWidth = 0.65;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    };

    const drawDolphin = (d: DolphinEntity) => {
      const s = d.scale;
      const alt = Math.max(0, d.waterY - d.y);

      // Clip cleanly at the ocean surface so emerging/re-entering body slices into the waves!
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, d.waterY + 2);
      ctx.clip();

      // Shadow on water surface beneath arcing dolphin
      if (alt > 4) {
        const shadowAlpha = Math.max(0.06, 0.28 - alt / (280 * s));
        ctx.fillStyle = `rgba(6, 18, 38, ${shadowAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(d.x, d.waterY, 34 * s, 4.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const angle = Math.atan2(d.vy, Math.abs(d.vx));
      const flex = Math.sin(d.flukePhase) * 2.5;

      ctx.translate(d.x, d.y);
      ctx.scale(d.dir * s, s);
      ctx.rotate(angle);

      // Sleek curved bottlenose dolphin silhouette
      const bodyGrad = ctx.createLinearGradient(0, -14, 0, 12);
      if (isDark) {
        bodyGrad.addColorStop(0, "#081222");
        bodyGrad.addColorStop(0.36, "#162d47");
        bodyGrad.addColorStop(0.68, "#56799b");
        bodyGrad.addColorStop(1, "#b4cde3");
      } else {
        bodyGrad.addColorStop(0, "#132945");
        bodyGrad.addColorStop(0.36, "#2c4e72");
        bodyGrad.addColorStop(0.66, "#8faec9");
        bodyGrad.addColorStop(1, "#e6f0f8");
      }

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      // Rostrum (beak) -> melon -> arched back -> falcate dorsal fin -> tail stock -> flukes
      ctx.moveTo(42, 2);
      ctx.quadraticCurveTo(36, -1.5, 31, -3.5); // rostrum top
      ctx.quadraticCurveTo(25, -10.5, 13, -11.5); // forehead melon & upper back
      ctx.quadraticCurveTo(5, -12, 1, -11.5);
      // Curved falcate dorsal fin
      ctx.quadraticCurveTo(-5, -24, -12, -23);
      ctx.quadraticCurveTo(-8, -16, -9, -10.5);
      // Tapering tail peduncle
      ctx.quadraticCurveTo(-24, -8, -37, -1 + flex * 0.4);
      // Swept tail flukes
      ctx.quadraticCurveTo(-45, -10 + flex, -49, -8 + flex);
      ctx.quadraticCurveTo(-44, -1 + flex * 0.6, -42, 2 + flex * 0.5);
      ctx.quadraticCurveTo(-47, 10 + flex, -43, 12 + flex);
      ctx.quadraticCurveTo(-37, 6 + flex * 0.4, -34, 4 + flex * 0.3);
      // Sleek pale belly curve back to chin
      ctx.quadraticCurveTo(-18, 9.5, 4, 10.5);
      ctx.quadraticCurveTo(22, 10.5, 32, 5.5);
      ctx.quadraticCurveTo(38, 4.5, 42, 2);
      ctx.closePath();
      ctx.fill();

      // Pectoral flipper
      ctx.fillStyle = isDark ? "#0d1f36" : "#1b3656";
      ctx.beginPath();
      ctx.moveTo(14, 5.5);
      ctx.quadraticCurveTo(7, 17, -1, 18.5);
      ctx.quadraticCurveTo(4, 11, 5, 6);
      ctx.closePath();
      ctx.fill();

      // Specular highlight along the arched dorsal spine
      ctx.strokeStyle = isDark ? "rgba(208, 228, 250, 0.52)" : "rgba(235, 246, 255, 0.58)";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(27, -6.5);
      ctx.quadraticCurveTo(13, -10.5, -2, -9.5);
      ctx.stroke();

      ctx.restore();
    };

    const drawWhaleTail = (w: WhaleTailEntity) => {
      const t = w.age / w.duration;
      // Smooth rise -> majestic apex pause -> clean dive/slap
      let rise = 0;
      if (t < 0.36) {
        const u = t / 0.36;
        rise = 1 - Math.pow(1 - u, 3);
      } else if (t < 0.56) {
        const u = (t - 0.36) / 0.2;
        rise = 1 + Math.sin(u * Math.PI) * 0.04;
      } else {
        const u = (t - 0.56) / 0.44;
        rise = Math.max(0, 1 - u * u * u);
      }

      const s = w.scale;
      const liftY = rise * 56 * s;

      // Clip strictly at the ocean surface so the tail stock stays anchored IN the water
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, w.waterY + 1);
      ctx.clip();

      ctx.translate(w.x, w.waterY + 42 * s - liftY);
      ctx.rotate(w.tilt + (t - 0.45) * 0.12);
      ctx.scale(s, s);

      // Broad humpback whale tail stock extending deep below the waterline (y = +110)
      const flukeGrad = ctx.createLinearGradient(0, -52, 0, 54);
      if (isDark) {
        flukeGrad.addColorStop(0, "#050b16");
        flukeGrad.addColorStop(0.42, "#0f2036");
        flukeGrad.addColorStop(0.75, "#19314d");
        flukeGrad.addColorStop(1, "#061120");
      } else {
        flukeGrad.addColorStop(0, "#0b1a2e");
        flukeGrad.addColorStop(0.42, "#19304d");
        flukeGrad.addColorStop(0.75, "#254263");
        flukeGrad.addColorStop(1, "#0b1f38");
      }

      ctx.fillStyle = flukeGrad;
      ctx.beginPath();
      ctx.moveTo(-16, 110);
      ctx.quadraticCurveTo(-13, 22, -21, -10);
      ctx.quadraticCurveTo(-46, -26, -72, -42); // sweeping left fluke tip
      ctx.quadraticCurveTo(-54, -44, -33, -34); // scalloped trailing edge
      ctx.quadraticCurveTo(-17, -28, -5, -22);
      ctx.lineTo(0, -16); // center median notch
      ctx.lineTo(5, -22);
      ctx.quadraticCurveTo(17, -28, 33, -34);
      ctx.quadraticCurveTo(54, -44, 72, -42); // sweeping right fluke tip
      ctx.quadraticCurveTo(46, -26, 21, -10);
      ctx.quadraticCurveTo(13, 22, 16, 110);
      ctx.closePath();
      ctx.fill();

      // Subtle natural white mottling on underside of flukes
      ctx.fillStyle = "rgba(210, 228, 244, 0.2)";
      ctx.beginPath();
      ctx.moveTo(-54, -36);
      ctx.quadraticCurveTo(-34, -30, -14, -21);
      ctx.quadraticCurveTo(-28, -16, -46, -25);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(54, -36);
      ctx.quadraticCurveTo(34, -30, 14, -21);
      ctx.quadraticCurveTo(28, -16, 46, -25);
      ctx.closePath();
      ctx.fill();

      // Wet sunlit specular rim along the top ridge
      ctx.strokeStyle = "rgba(220, 238, 255, 0.44)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-69, -41);
      ctx.quadraticCurveTo(-36, -34, -6, -22);
      ctx.moveTo(6, -22);
      ctx.quadraticCurveTo(36, -34, 69, -41);
      ctx.stroke();

      ctx.restore();

      // Natural broken waterline shadow + organic white-water foam flecks right where stock meets the sea
      if (rise > 0.05) {
        ctx.save();
        ctx.fillStyle = `rgba(8, 24, 48, ${(0.34 * rise).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(w.x, w.waterY + 2, (16 + rise * 8) * s, 2.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        for (let k = -3; k <= 3; k++) {
          const jitter = Math.sin(w.age * 7 + k * 2.1) * 2.2 * s;
          const fx = w.x + k * 5.2 * s + jitter;
          const fy = w.waterY + Math.cos(k * 1.7) * 1.2 * s;
          const fw = (3.4 + (3 - Math.abs(k)) * 1.4) * s;
          const fh = (1.1 + (3 - Math.abs(k)) * 0.3) * s;
          ctx.fillStyle = `rgba(236, 246, 255, ${(0.38 * rise * (1 - Math.abs(k) * 0.14)).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(fx, fy, fw, fh, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    // Guaranteed high-contrast opening school on first load so visitors spot it immediately,
    // followed by the calm ambient cadence afterward.
    const spawnOpeningSchool = () => {
      if (width < 100 || height < 100) return;
      const isPortrait = width / height <= 0.8;
      const baseWaterY = height * (isPortrait ? 0.71 : 0.7);
      const baseX = width * (isPortrait ? 0.08 : 0.12);
      const speedMul = isPortrait ? 0.65 : 1;
      for (let i = 0; i < 4; i++) {
        const sc = (1.55 + (i % 2) * 0.25) * (isPortrait ? 0.62 : 1);
        const waterY = Math.min(
          height * (isPortrait ? 0.86 : 0.84),
          baseWaterY + (i - 1.5) * (isPortrait ? 12 : 22),
        );
        fishes.push({
          kind: "flying-fish",
          x: baseX + i * (isPortrait ? 14 : 28),
          y: waterY,
          waterY,
          vx: (150 + i * 14) * speedMul,
          vy: -(88 + (i % 2) * 18) * speedMul,
          gravity: 138 * speedMul,
          glideLift: 48 * speedMul,
          scale: sc,
          dir: 1,
          wingPhase: i * 1.1,
          glintOffset: i * 0.9,
          stage: "delay",
          delay: 0.18 + i * 0.11,
          age: 0,
          tailSkimmed: false,
        });
      }
    };

    // Don't start the ambient marine-life RAF loop until AFTER the Sea-Emergence intro finishes,
    // so FlyingFish never competes for GPU/canvas bandwidth during the entrance.
    let nextEventTimer = 5.8;
    let eventCounter = 0;
    let lastSide: "left" | "right" = "left";
    let lastTime = performance.now();
    let startedLoop = false;
    let isCanvasClean = true;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      nextEventTimer -= dt;
      if (nextEventTimer <= 0) {
        eventCounter += 1;
        lastSide = lastSide === "left" ? "right" : "left";

        // Unhurried ambient mix: flying fish schools, leaping dolphins, whale flukes
        if (eventCounter === 2 || (eventCounter % 5 === 0 && whales.length === 0)) {
          spawnWhaleTail(lastSide);
        } else if (eventCounter % 3 === 1) {
          spawnDolphinPod(lastSide);
        } else if (fishes.length < 6) {
          spawnFlyingFishSchool(lastSide);
        }
        nextEventTimer = 5.5 + Math.random() * 4.5;
      }

      const hasActiveEntities =
        rings.length > 0 ||
        whales.length > 0 ||
        dolphins.length > 0 ||
        fishes.length > 0 ||
        droplets.length > 0;

      if (!hasActiveEntities) {
        if (!isCanvasClean) {
          ctx.clearRect(0, 0, width, height);
          isCanvasClean = true;
        }
        return;
      }

      isCanvasClean = false;
      ctx.clearRect(0, 0, width, height);

      // 1. Expanding ocean surface rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life += dt;
        if (r.life >= r.maxLife) {
          rings.splice(i, 1);
          continue;
        }
        const t = r.life / r.maxLife;
        const ease = 1 - Math.pow(1 - t, 3);
        const rx = r.rx + (r.maxRx - r.rx) * ease;
        const ry = rx * 0.24;
        const alpha = r.alpha * (1 - t);

        ctx.strokeStyle = isDark
          ? `rgba(196, 220, 246, ${(alpha * 0.85).toFixed(3)})`
          : `rgba(238, 248, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, 1.9 * (1 - t));
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 2. Whale tail flukes
      for (let i = whales.length - 1; i >= 0; i--) {
        const w = whales[i];
        w.age += dt;
        const t = w.age / w.duration;

        if (!w.entrySplashed && t >= 0.04) {
          w.entrySplashed = true;
          spawnSplash(w.x, w.waterY, w.scale * 1.35, 1.15, 1);
        }

        // Cascading water streams dripping off the raised fluke tips!
        if (t > 0.2 && t < 0.72) {
          w.dripTimer -= dt;
          if (w.dripTimer <= 0) {
            w.dripTimer = 0.06;
            const sideSign = Math.random() < 0.5 ? -1 : 1;
            const tipX = w.x + sideSign * (28 + Math.random() * 44) * w.scale;
            const tipY = w.waterY - (34 + Math.random() * 36) * w.scale;
            droplets.push({
              x: tipX,
              y: tipY,
              vx: (Math.random() - 0.5) * 14,
              vy: 18 + Math.random() * 26,
              radius: (1.1 + Math.random() * 1.4) * w.scale,
              alpha: 0.72,
              life: 0,
              maxLife: 0.45 + Math.random() * 0.25,
              scale: w.scale,
            });
          }
        }

        if (!w.exitSplashed && t >= 0.88) {
          w.exitSplashed = true;
          // Huge dramatic fluke-slap spray fan!
          spawnSplash(w.x - 18 * w.scale, w.waterY, w.scale * 1.45, 1.5, -1);
          spawnSplash(w.x + 18 * w.scale, w.waterY, w.scale * 1.45, 1.5, 1);
        }

        if (t >= 1) {
          whales.splice(i, 1);
          continue;
        }

        drawWhaleTail(w);
      }

      // 3. Leaping dolphins
      for (let i = dolphins.length - 1; i >= 0; i--) {
        const d = dolphins[i];
        if (d.stage === "delay") {
          d.delay -= dt;
          if (d.delay <= 0) {
            d.stage = "air";
            spawnSplash(d.x, d.waterY, d.scale * 1.2, 1.35, d.dir);
          }
          continue;
        }

        d.age += dt;
        d.flukePhase += dt * 11;
        d.vy += d.gravity * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        if (d.y >= d.waterY + 14 && d.vy > 0) {
          spawnSplash(d.x, d.waterY, d.scale * 1.25, 1.45, d.dir);
          dolphins.splice(i, 1);
          continue;
        }

        if (d.x < -120 || d.x > width + 120) {
          dolphins.splice(i, 1);
          continue;
        }

        drawDolphin(d);
      }

      // 4. Flying fish schools
      for (let i = fishes.length - 1; i >= 0; i--) {
        const f = fishes[i];
        if (f.stage === "delay") {
          f.delay -= dt;
          if (f.delay <= 0) {
            f.stage = "air";
            spawnSplash(f.x, f.waterY, f.scale * 0.72, 1.0, f.dir);
          }
          continue;
        }

        f.age += dt;
        f.wingPhase += dt * 18;

        const lift = f.vy > -22 && f.vy < 36 ? f.glideLift : 0;
        f.vy += (f.gravity - lift) * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;

        // Tail-skim boost on wave surface
        if (!f.tailSkimmed && f.vy > 0 && f.y >= f.waterY - 2 && f.age > 0.42 && Math.random() < 0.48) {
          f.tailSkimmed = true;
          f.y = f.waterY - 2;
          f.vy = -(52 + Math.random() * 22);
          f.vx *= 0.96;
          spawnSplash(f.x, f.waterY, f.scale * 0.6, 0.65, f.dir);
        }

        if (f.y >= f.waterY && f.vy > 0) {
          spawnSplash(f.x, f.waterY, f.scale * 0.75, 1.05, f.dir);
          fishes.splice(i, 1);
          continue;
        }

        if (f.x < -90 || f.x > width + 90) {
          fishes.splice(i, 1);
          continue;
        }

        drawFlyingFish(f);
      }

      // 5. Splash droplets & foamy mist plumes
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          droplets.splice(i, 1);
          continue;
        }
        d.vy += (d.mist ? 95 : 250) * Math.max(0.65, d.scale * 0.7) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const t = d.life / d.maxLife;
        const alpha = d.alpha * (1 - t * t);
        ctx.fillStyle = isDark
          ? `rgba(202, 224, 248, ${(alpha * 0.82).toFixed(3)})`
          : `rgba(244, 250, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        const r = d.mist ? d.radius * (1 + t * 0.9) : d.radius * (1 - t * 0.3);
        ctx.arc(d.x, d.y, Math.max(0.5, r), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startAmbient = () => {
      if (startedLoop) return;
      startedLoop = true;
      lastTime = performance.now();
      spawnOpeningSchool();
      rafId = requestAnimationFrame(tick);
    };

    const animState = document.documentElement.dataset.heroAnim;
    const startDelay = animState === "pending" || animState === "play" ? 2450 : 150;
    const openingTimer = window.setTimeout(startAmbient, startDelay);

    return () => {
      window.clearTimeout(openingTimer);
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[25] h-full w-full"
    />
  );
}
