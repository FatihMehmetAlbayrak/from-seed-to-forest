"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { GrowthStageKey } from "@/data/stages";

interface GrowthStageVisualProps {
  stage: GrowthStageKey;
  isActive: boolean;
  progressRef?: RefObject<number>;
}

const STAGE_PROGRESS_ANCHOR: Record<GrowthStageKey, number> = {
  seed: 0.14,
  sprout: 0.4,
  sapling: 0.68,
  tree: 0.94,
};

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function segmentProgress(t: number, start: number, end: number): number {
  return clamp01((t - start) / (end - start));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutSine(t: number): number {
  const c = clamp01(t);
  return -(Math.cos(Math.PI * c) - 1) / 2;
}

export default function GrowthStageVisual({
  stage,
  isActive,
  progressRef,
}: GrowthStageVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(isActive);
  const stageRef = useRef<GrowthStageKey>(stage);
  const progressSourceRef = useRef<RefObject<number> | undefined>(progressRef);
  const smoothedProgressRef = useRef<number>(STAGE_PROGRESS_ANCHOR[stage]);
  const resumeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = isActive;
    stageRef.current = stage;
    progressSourceRef.current = progressRef;
    if (isActive) {
      resumeRef.current?.();
    }
  }, [stage, isActive, progressRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let isLoopRunning = false;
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

    const pebbles = Array.from({ length: 22 }, (_, i) => ({
      rx: (i * 0.173) % 1,
      ry: 0.14 + ((i * 0.291) % 0.7),
      r: 1.1 + (i % 3) * 0.8,
    }));

    const drawSoilLayer = (w: number, h: number, soilY: number) => {
      const grad = ctx.createLinearGradient(0, soilY, 0, h);
      grad.addColorStop(0, "rgba(138, 115, 88, 0.92)");
      grad.addColorStop(0.32, "rgba(72, 62, 49, 0.94)");
      grad.addColorStop(0.78, "rgba(32, 35, 31, 0.9)");
      grad.addColorStop(1, "rgba(32, 35, 31, 0.96)");
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, soilY);
      for (let x = 0; x <= w; x += 18) {
        const wave = Math.sin(x * 0.022) * 4 + Math.cos(x * 0.011) * 2.5;
        ctx.lineTo(x, soilY + wave);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Mineral particles
      ctx.fillStyle = "rgba(234, 232, 224, 0.15)";
      for (const p of pebbles) {
        ctx.beginPath();
        ctx.arc(p.rx * w, soilY + p.ry * (h - soilY), p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mossy organic surface rim
      ctx.strokeStyle = "rgba(49, 91, 67, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 18) {
        const wave = Math.sin(x * 0.022) * 4 + Math.cos(x * 0.011) * 2.5;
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
      if (len <= 1.5) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.42, -len * 0.38, len, 0);
      ctx.quadraticCurveTo(len * 0.42, len * 0.38, 0, 0);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.lineTo(len * 0.8, 0);
      ctx.stroke();
      ctx.restore();
    };

    const drawCanopyCluster = (
      x: number,
      y: number,
      radius: number,
      alpha: number
    ) => {
      if (radius <= 2 || alpha <= 0.02) return;
      const grad = ctx.createRadialGradient(
        x - radius * 0.25,
        y - radius * 0.25,
        radius * 0.12,
        x,
        y,
        radius
      );
      grad.addColorStop(0, `rgba(120, 145, 123, ${0.42 * alpha})`);
      grad.addColorStop(0.55, `rgba(49, 91, 67, ${0.56 * alpha})`);
      grad.addColorStop(1, `rgba(38, 61, 48, ${0.14 * alpha})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawOrganicRoot = (
      sx: number,
      sy: number,
      cx1: number,
      cy1: number,
      ex: number,
      ey: number,
      width: number,
      growth: number,
      alpha: number
    ) => {
      if (growth <= 0.02) return;
      const t = easeOutCubic(growth);
      const px = sx + (ex - sx) * t;
      const py = sy + (ey - sy) * t;
      const mx = sx + (cx1 - sx) * t;
      const my = sy + (cy1 - sy) * t;

      ctx.strokeStyle = `rgba(234, 232, 224, ${alpha})`;
      ctx.lineWidth = Math.max(0.8, width * (0.45 + 0.55 * t));
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, px, py);
      ctx.stroke();
    };

    const drawOrganicBranch = (
      x: number,
      y: number,
      len: number,
      angle: number,
      curveBias: number,
      width: number,
      depth: number,
      maxDepth: number,
      sway: number,
      growth: number,
      canopyAlpha: number
    ) => {
      if (depth > maxDepth || growth <= 0.02) return;
      const seg = easeOutCubic(Math.min(1, growth));
      const actualLen = len * seg;
      const endAngle = angle + sway * (0.35 + depth * 0.14);
      const ex = x + Math.cos(endAngle) * actualLen;
      const ey = y + Math.sin(endAngle) * actualLen;
      const cpx =
        (x + ex) * 0.5 + Math.cos(endAngle + Math.PI / 2) * curveBias * seg;
      const cpy =
        (y + ey) * 0.5 + Math.sin(endAngle + Math.PI / 2) * curveBias * seg;

      ctx.strokeStyle = depth <= 2 ? "#8A7358" : "#B5A18A";
      ctx.lineWidth = Math.max(1, width * (0.55 + 0.45 * seg));
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(cpx, cpy, ex, ey);
      ctx.stroke();

      if (depth >= 2 && growth > 0.35) {
        const leafT = clamp01((growth - 0.35) / 0.65);
        if (canopyAlpha > 0.05 && depth >= maxDepth - 1) {
          drawCanopyCluster(
            ex,
            ey,
            (22 + (maxDepth - depth) * 10) * leafT,
            canopyAlpha * leafT
          );
        }
        const leafSize = (13 + (maxDepth - depth) * 3.5) * leafT;
        const leafColA = `rgba(49, 91, 67, ${0.88 * leafT})`;
        const leafColB = `rgba(120, 145, 123, ${0.82 * leafT})`;
        drawLeaf(ex, ey, leafSize, endAngle - 0.58 + sway * 0.4, leafColA);
        drawLeaf(ex, ey, leafSize * 0.9, endAngle + 0.52 + sway * 0.4, leafColB);
      }

      if (growth > 0.28 && depth < maxDepth) {
        const subGrowth = (growth - 0.28) / 0.72;
        const leftSpread = depth === 1 ? 0.52 : 0.42;
        const rightSpread = depth === 1 ? 0.38 : 0.48;
        drawOrganicBranch(
          ex,
          ey,
          len * 0.74,
          endAngle - leftSpread,
          curveBias * 0.65 + 4,
          width * 0.66,
          depth + 1,
          maxDepth,
          sway,
          subGrowth,
          canopyAlpha
        );
        drawOrganicBranch(
          ex,
          ey,
          len * 0.68,
          endAngle + rightSpread,
          curveBias * 0.65 - 4,
          width * 0.62,
          depth + 1,
          maxDepth,
          sway,
          subGrowth * 0.92,
          canopyAlpha
        );
      }
    };

    const render = (now: number) => {
      if (!prefersReduced && activeRef.current) {
        isLoopRunning = true;
        raf = requestAnimationFrame(render);
      } else {
        isLoopRunning = false;
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) return;

      const elapsed = prefersReduced ? 0 : (now - startTime) / 1000;
      const anchor = STAGE_PROGRESS_ANCHOR[stageRef.current];
      const scrollTarget = progressSourceRef.current?.current;
      const targetProgress =
        scrollTarget !== undefined && scrollTarget > 0.01
          ? clamp01(scrollTarget)
          : anchor;

      if (prefersReduced) {
        smoothedProgressRef.current = anchor;
      } else {
        smoothedProgressRef.current +=
          (targetProgress - smoothedProgressRef.current) * 0.08;
      }

      const p = smoothedProgressRef.current;
      const sway = prefersReduced ? 0 : Math.sin(elapsed * 1.15) * 0.045;

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric botanical light
      const sunGrad = ctx.createRadialGradient(
        w * 0.52,
        h * 0.26,
        12,
        w * 0.52,
        h * 0.45,
        Math.min(w, h) * 0.58
      );
      sunGrad.addColorStop(0, "rgba(234, 232, 224, 0.52)");
      sunGrad.addColorStop(0.55, "rgba(120, 145, 123, 0.12)");
      sunGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      // Smooth camera scale-out during Sapling -> Tree phase (0.65 -> 1.0)
      const zoomOutT = easeInOutSine(segmentProgress(p, 0.65, 1.0));
      const cameraScale = 1 - zoomOutT * 0.26;
      const soilY = h * (0.68 + zoomOutT * 0.08);
      const cx = w * 0.5;

      drawSoilLayer(w, h, soilY);

      ctx.save();
      ctx.translate(cx, soilY);
      ctx.scale(cameraScale, cameraScale);
      ctx.translate(-cx, -soilY);

      // 1. Seed descent & settling (0.00 -> 0.14)
      const settleT = easeInOutSine(segmentProgress(p, 0.0, 0.14));
      const seedY = soilY - 68 * (1 - settleT) + 22 * settleT;
      const seedX = cx + Math.sin(settleT * Math.PI) * 8 * (1 - settleT);

      // Moisture absorption halo around settled seed (0.10 -> 0.35)
      const moistureT = segmentProgress(p, 0.1, 0.32);
      if (moistureT > 0 && moistureT < 1) {
        ctx.strokeStyle = `rgba(120, 145, 123, ${(1 - moistureT) * 0.42})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, soilY + 22, 12 + moistureT * 26, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 2. Seed coat crack & primary radicle (0.14 -> 0.42)
      const crackT = easeOutCubic(segmentProgress(p, 0.14, 0.28));
      const rootPrimaryT = segmentProgress(p, 0.18, 0.55);
      const rootLateralT = segmentProgress(p, 0.34, 0.78);
      const rootDeepT = segmentProgress(p, 0.58, 0.96);

      // Primary taproot
      drawOrganicRoot(
        cx,
        soilY + 28,
        cx - 10,
        soilY + 62,
        cx + 4,
        soilY + 104,
        3.2 + rootDeepT * 1.6,
        rootPrimaryT,
        0.86
      );

      // Lateral & mycorrhizal root network
      drawOrganicRoot(
        cx - 3,
        soilY + 46,
        cx - 28,
        soilY + 58,
        cx - 56,
        soilY + 84,
        2.0,
        rootLateralT,
        0.72
      );
      drawOrganicRoot(
        cx + 2,
        soilY + 54,
        cx + 30,
        soilY + 66,
        cx + 58,
        soilY + 90,
        2.0,
        rootLateralT,
        0.72
      );
      drawOrganicRoot(
        cx - 12,
        soilY + 66,
        cx - 52,
        soilY + 82,
        cx - 88,
        soilY + 102,
        1.5,
        rootDeepT,
        0.55
      );
      drawOrganicRoot(
        cx + 10,
        soilY + 70,
        cx + 54,
        soilY + 84,
        cx + 90,
        soilY + 104,
        1.5,
        rootDeepT,
        0.55
      );

      // Seed body (gradually fades as trunk collar forms after 0.65)
      const seedFade = 1 - segmentProgress(p, 0.58, 0.78);
      if (seedFade > 0.02) {
        ctx.save();
        ctx.globalAlpha = seedFade;
        ctx.translate(seedX, seedY);
        ctx.rotate((1 - settleT) * 0.45);
        ctx.fillStyle = "#8A7358";
        ctx.beginPath();
        ctx.ellipse(-crackT * 2.5, 0, 10, 14.5, -crackT * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#B5A18A";
        ctx.beginPath();
        ctx.ellipse(-2.5 - crackT * 2, -3, 3.6, 6.2, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Shoot emergence & cotyledons (0.28 -> 0.52)
      const shootT = easeOutCubic(segmentProgress(p, 0.28, 0.52));
      const woodT = segmentProgress(p, 0.48, 0.85);
      const branchT = segmentProgress(p, 0.52, 0.92);
      const canopyT = segmentProgress(p, 0.74, 1.0);

      if (shootT > 0.02 && branchT < 0.25) {
        const stemH = 92 * shootT;
        const tipX = cx + Math.sin(sway) * 14;
        const tipY = soilY + 14 - stemH;

        ctx.strokeStyle = woodT > 0.2 ? "#8A7358" : "#315B43";
        ctx.lineWidth = 3.8 + woodT * 2.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx, soilY + 14);
        ctx.quadraticCurveTo(cx - 7 * (1 - woodT), soilY + 14 - stemH * 0.55, tipX, tipY);
        ctx.stroke();

        const cotyledonScale = easeOutCubic(segmentProgress(p, 0.36, 0.52));
        if (cotyledonScale > 0.05) {
          drawLeaf(tipX, tipY, 34 * cotyledonScale, -2.55 + sway, "#315B43");
          drawLeaf(tipX, tipY, 34 * cotyledonScale, -0.58 + sway, "#78917B");
        }
      }

      // 4. Sapling -> Young Forest Tree organic trunk & branching (0.48 -> 1.00)
      if (branchT > 0.02) {
        const trunkLen = 96 + 44 * easeOutCubic(segmentProgress(p, 0.65, 1.0));
        const trunkWidth = 6.5 + 10.5 * easeOutCubic(segmentProgress(p, 0.55, 1.0));
        const maxDepth = p > 0.72 ? 5 : 4;

        drawOrganicBranch(
          cx,
          soilY + 6,
          trunkLen,
          -Math.PI / 2,
          5,
          trunkWidth,
          1,
          maxDepth,
          sway,
          0.32 + branchT * 0.68,
          canopyT
        );
      }

      ctx.restore();
    };

    resumeRef.current = () => {
      if (!isLoopRunning) {
        render(performance.now());
      }
    };

    render(performance.now());
    return () => {
      resumeRef.current = null;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      aria-label={`Tohumdan ağaca büyüme animasyonu: ${stage}`}
    />
  );
}
