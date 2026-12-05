"use client";

import { useEffect, useRef } from "react";
import type { GrowthStageKey } from "@/data/stages";

interface GrowthStageVisualProps {
  stage: GrowthStageKey;
  isActive: boolean;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutQuad(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

export default function GrowthStageVisual({
  stage,
  isActive,
}: GrowthStageVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(isActive);
  activeRef.current = isActive;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 34 }, (_, i) => ({
      angle: -Math.PI * 0.12 - ((i * 0.618) % 1) * Math.PI * 0.76,
      speed: 28 + ((i * 19) % 68),
      size: 1.5 + (i % 4) * 0.85,
      delay: (i % 5) * 0.014,
    }));

    const pebbles = Array.from({ length: 24 }, (_, i) => ({
      rx: ((i * 0.173) % 1),
      ry: 0.12 + ((i * 0.291) % 0.7),
      r: 1.2 + (i % 3) * 1.1,
    }));

    const motes = Array.from({ length: 26 }, (_, i) => ({
      x: (i * 0.047) % 1,
      y: (i * 0.071) % 0.72,
      r: 1.5 + (i % 3) * 0.9,
      phase: i * 1.3,
    }));

    const drawSoilLayer = (w: number, h: number, soilY: number) => {
      // Topsoil gradient
      const grad = ctx.createLinearGradient(0, soilY, 0, h);
      grad.addColorStop(0, "rgba(74, 50, 34, 0.94)");
      grad.addColorStop(0.28, "rgba(48, 32, 21, 0.97)");
      grad.addColorStop(0.75, "rgba(28, 19, 13, 0.88)");
      grad.addColorStop(1, "rgba(24, 16, 11, 0)");
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, soilY);
      for (let x = 0; x <= w; x += 20) {
        const wave = Math.sin(x * 0.022) * 4.5 + Math.cos(x * 0.011) * 3;
        ctx.lineTo(x, soilY + wave);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Subtle mineral pebbles inside soil strata
      ctx.fillStyle = "rgba(255, 248, 235, 0.08)";
      for (const p of pebbles) {
        ctx.beginPath();
        ctx.arc(p.rx * w, soilY + p.ry * (h - soilY), p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mossy surface rim
      ctx.strokeStyle = "rgba(101, 163, 13, 0.42)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 20) {
        const wave = Math.sin(x * 0.022) * 4.5 + Math.cos(x * 0.011) * 3;
        if (x === 0) ctx.moveTo(x, soilY + wave);
        else ctx.lineTo(x, soilY + wave);
      }
      ctx.stroke();
    };

    const drawLeaf = (
      x: number,
      y: number,
      len: number,
      angle: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.45, -len * 0.4, len, 0);
      ctx.quadraticCurveTo(len * 0.45, len * 0.4, 0, 0);
      ctx.fill();

      // Delicate leaf midrib
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.lineTo(len * 0.82, 0);
      ctx.stroke();
      ctx.restore();
    };

    const drawCanopyCluster = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      sway: number
    ) => {
      const grad = ctx.createRadialGradient(
        x - radius * 0.25,
        y - radius * 0.3,
        radius * 0.1,
        x,
        y,
        radius
      );
      grad.addColorStop(0, `rgba(74, 222, 128, ${0.42 * alpha})`);
      grad.addColorStop(0.6, `rgba(22, 163, 74, ${0.52 * alpha})`);
      grad.addColorStop(1, `rgba(20, 83, 45, ${0.15 * alpha})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x + sway * 18, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawBranch = (
      x: number,
      y: number,
      len: number,
      angle: number,
      width: number,
      depth: number,
      maxDepth: number,
      sway: number,
      growth: number,
      withCanopy = false
    ) => {
      if (depth > maxDepth || growth <= 0.02) return;
      const segLen = len * Math.min(1, growth);
      const ex = x + Math.cos(angle) * segLen;
      const ey = y + Math.sin(angle) * segLen;

      ctx.strokeStyle = depth <= 2 ? "#4a3222" : "#5e412d";
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      if (depth >= maxDepth - 1 && growth > 0.45) {
        const leafAlpha = Math.min(1, (growth - 0.45) * 1.85);
        if (withCanopy) {
          drawCanopyCluster(ex, ey, 28 + (maxDepth - depth) * 10, leafAlpha, sway);
        }
        const leafColor =
          depth % 2 === 0
            ? `rgba(22, 163, 74, ${0.9 * leafAlpha})`
            : `rgba(74, 222, 128, ${0.8 * leafAlpha})`;
        drawLeaf(ex, ey, 16 + (maxDepth - depth) * 4, angle - 0.55 + sway, leafColor);
        drawLeaf(ex, ey, 16 + (maxDepth - depth) * 4, angle + 0.55 + sway, leafColor);
      }

      if (growth > 0.32 && depth < maxDepth) {
        const subGrowth = (growth - 0.32) / 0.68;
        drawBranch(
          ex,
          ey,
          len * 0.72,
          angle - 0.42 + sway * 0.55,
          width * 0.68,
          depth + 1,
          maxDepth,
          sway,
          subGrowth,
          withCanopy
        );
        drawBranch(
          ex,
          ey,
          len * 0.72,
          angle + 0.38 + sway * 0.55,
          width * 0.68,
          depth + 1,
          maxDepth,
          sway,
          subGrowth,
          withCanopy
        );
      }
    };

    const render = (now: number) => {
      if (!prefersReduced && activeRef.current) {
        raf = requestAnimationFrame(render);
      }
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);

      const elapsed = prefersReduced ? 4.8 : (now - startTime) / 1000;
      const cycle = prefersReduced ? 0.72 : (elapsed % 6.8) / 6.8;
      const cx = w * 0.52;
      const soilY = h * 0.72;

      // Atmospheric sunlight halo
      const sunGrad = ctx.createRadialGradient(
        cx,
        h * 0.28,
        12,
        cx,
        h * 0.44,
        Math.min(w, h) * 0.58
      );
      sunGrad.addColorStop(0, "rgba(254, 240, 138, 0.28)");
      sunGrad.addColorStop(0.5, "rgba(134, 239, 172, 0.1)");
      sunGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      if (stage === "seed") {
        const fallT = easeInOutQuad(Math.min(1, cycle / 0.42));
        const seedX = cx + Math.sin(fallT * Math.PI) * 14;
        const startY = h * 0.14;
        const endY = soilY + 28;
        const seedY = startY + (endY - startY) * fallT;

        ctx.strokeStyle = "rgba(21, 128, 61, 0.24)";
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, startY);
        ctx.quadraticCurveTo(cx + 30, (startY + endY) * 0.5, cx, soilY);
        ctx.stroke();
        ctx.setLineDash([]);

        drawSoilLayer(w, h, soilY);

        // Moisture ring around settled seed
        if (cycle > 0.44) {
          const ringT = (cycle - 0.44) / 0.56;
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - ringT) * 0.45})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, endY, 14 + ringT * 36, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (cycle > 0.36 && cycle < 0.78) {
          const splashT = (cycle - 0.36) / 0.42;
          ctx.fillStyle = `rgba(92, 64, 44, ${1 - splashT})`;
          for (const p of particles) {
            const pt = Math.max(0, splashT - p.delay);
            const px = cx + Math.cos(p.angle) * p.speed * pt;
            const py =
              soilY + Math.sin(p.angle) * p.speed * pt + 98 * pt * pt;
            ctx.beginPath();
            ctx.arc(px, py, p.size * (1 - pt * 0.45), 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.save();
        ctx.translate(seedX, seedY);
        ctx.rotate(fallT * 0.65);
        ctx.fillStyle = "#854d0e";
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.ellipse(-3, -4, 4.2, 7.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (stage === "sprout") {
        const growT = easeOutCubic(Math.min(1, cycle / 0.76));
        const sway = Math.sin(elapsed * 2.1) * 0.06;

        drawSoilLayer(w, h, soilY);

        ctx.fillStyle = "#713f12";
        ctx.beginPath();
        ctx.ellipse(cx, soilY + 34, 11, 14, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(254, 249, 195, 0.88)";
        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx, soilY + 46);
        const rootLen = 72 * growT;
        ctx.quadraticCurveTo(
          cx - 12 * growT,
          soilY + 46 + rootLen * 0.5,
          cx + 4 * growT,
          soilY + 46 + rootLen
        );
        ctx.stroke();

        if (growT > 0.32) {
          const lt = (growT - 0.32) / 0.68;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx - 5 * lt, soilY + 66);
          ctx.lineTo(cx - 28 * lt, soilY + 86);
          ctx.moveTo(cx + 2 * lt, soilY + 80);
          ctx.lineTo(cx + 26 * lt, soilY + 96);
          ctx.stroke();
        }

        const stemH = 132 * growT;
        const tipX = cx + Math.sin(sway) * 18;
        const tipY = soilY + 24 - stemH;

        ctx.strokeStyle = "#16a34a";
        ctx.lineWidth = 4.8;
        ctx.beginPath();
        ctx.moveTo(cx, soilY + 24);
        ctx.quadraticCurveTo(cx - 8, soilY + 24 - stemH * 0.55, tipX, tipY);
        ctx.stroke();

        if (growT > 0.42) {
          const leafScale = easeOutCubic((growT - 0.42) / 0.58);
          drawLeaf(tipX, tipY, 48 * leafScale, -2.55 + sway, "#22c55e");
          drawLeaf(tipX, tipY, 48 * leafScale, -0.58 + sway, "#4ade80");
        }
      } else if (stage === "sapling") {
        const growT = easeOutCubic(Math.min(1, cycle / 0.78));
        const sway = Math.sin(elapsed * 1.7) * 0.055;

        drawSoilLayer(w, h, soilY);

        ctx.strokeStyle = "rgba(254, 243, 199, 0.55)";
        ctx.lineWidth = 2;
        for (let r = -2; r <= 2; r++) {
          ctx.beginPath();
          ctx.moveTo(cx, soilY + 8);
          ctx.quadraticCurveTo(
            cx + r * 22 * growT,
            soilY + 42,
            cx + r * 44 * growT,
            soilY + 80
          );
          ctx.stroke();
        }

        drawBranch(
          cx,
          soilY + 6,
          102,
          -Math.PI / 2 + sway * 0.4,
          8,
          1,
          4,
          sway,
          0.35 + growT * 0.65,
          false
        );
      } else {
        const growT = easeOutCubic(Math.min(1, cycle / 0.72));
        const sway = Math.sin(elapsed * 1.3) * 0.04;

        drawSoilLayer(w, h, soilY);

        ctx.strokeStyle = "rgba(217, 119, 6, 0.42)";
        ctx.lineWidth = 3;
        for (let r = -3; r <= 3; r++) {
          ctx.beginPath();
          ctx.moveTo(cx + r * 3, soilY + 4);
          ctx.quadraticCurveTo(
            cx + r * 28,
            soilY + 42,
            cx + r * 56,
            soilY + 88
          );
          ctx.stroke();
        }

        drawBranch(
          cx,
          soilY + 8,
          122,
          -Math.PI / 2 + sway * 0.25,
          15,
          1,
          5,
          sway,
          0.45 + growT * 0.55,
          true
        );

        for (const m of motes) {
          const mx =
            ((m.x * w + Math.sin(elapsed * 0.8 + m.phase) * 26) % w + w) % w;
          const my =
            (m.y * soilY + elapsed * 14 + m.phase * 12) % (soilY * 0.85);
          ctx.fillStyle = "rgba(74, 222, 128, 0.5)";
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    render(performance.now());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [stage, isActive]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      aria-label={`Aşama animasyonu: ${stage}`}
    />
  );
}
