"use client";

import React, { useEffect, useRef, useState } from "react";

interface Bubble {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  targetR: number;
  alpha: number;
  age: number;
  maxAge: number;
  phase: number;
  colorIndex: number;
}

interface LineLayout {
  text: string;
  fontSize: number;
  baselineY: number;
  offsetX: number;
  capHeight: number;
}

const BUBBLE_COLORS = [
  { fill: "#FF4D00", glow: "rgba(255, 77, 0, 0.9)" },
  { fill: "#FF9A1F", glow: "rgba(255, 154, 31, 0.9)" },
  { fill: "#5B7CFF", glow: "rgba(91, 124, 255, 0.88)" },
  { fill: "#8B5CF6", glow: "rgba(139, 92, 246, 0.88)" },
  { fill: "#C6F135", glow: "rgba(198, 241, 53, 0.9)" },
] as const;

function pickColorIndex(): number {
  const roll = Math.random();
  if (roll < 0.32) return 0; // #FF4D00
  if (roll < 0.56) return 1; // #FF9A1F
  if (roll < 0.78) return 2; // #5B7CFF
  if (roll < 0.93) return 3; // #8B5CF6
  return 4; // #C6F135 (tiny accent)
}

export function FooterLiquidName() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [boxHeight, setBoxHeight] = useState<number>(120);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    const liquidCanvas = document.createElement("canvas");
    const liquidCtx = liquidCanvas.getContext("2d");
    const metaCanvas = document.createElement("canvas");
    const metaCtx = metaCanvas.getContext("2d");

    if (!maskCtx || !liquidCtx || !metaCtx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isReduced = reducedQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let metaScale = 0.45;
    let baseRadius = 28;
    let lines: LineLayout[] = [];
    let resolvedFontFamily = "Montserrat, sans-serif";
    let supportsCanvasFilter = false;

    try {
      supportsCanvasFilter = typeof metaCtx.filter === "string";
    } catch {
      supportsCanvasFilter = false;
    }

    const MAX_POOL = 120;
    const pool: Bubble[] = Array.from({ length: MAX_POOL }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      targetR: 0,
      alpha: 0,
      age: 0,
      maxAge: 2,
      phase: 0,
      colorIndex: 0,
    }));

    let pointerInside = false;
    let pointerX = 0;
    let pointerY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let pointerSpeed = 0;
    let lastTouchTime = 0;
    let reducedAlpha = 0;
    let activeCount = 0;
    let inViewport = true;
    let rafId = 0;
    let lastTime = 0;
    let spawnAccumulator = 0;
    let destroyed = false;

    const getMaxBubbles = () => (window.innerWidth < 640 ? 70 : 120);

    const measureAndFit = () => {
      if (!wrapper || destroyed) return;
      const rect = wrapper.getBoundingClientRect();
      const targetWidth = Math.max(240, Math.floor(rect.width));
      const isMobile = window.innerWidth < 640;

      const computedFont = window.getComputedStyle(wrapper).fontFamily;
      if (computedFont) {
        resolvedFontFamily = computedFont;
      }

      const rawLines = isMobile
        ? ["EERLA DURGA", "PRASAD"]
        : ["EERLA DURGA PRASAD"];

      const refSize = 200;
      const fitted: LineLayout[] = [];
      let cursorY = 0;

      for (let i = 0; i < rawLines.length; i++) {
        const text = rawLines[i];
        if ("letterSpacing" in maskCtx) {
          maskCtx.letterSpacing = "0.04em";
        }
        maskCtx.font = `800 ${refSize}px ${resolvedFontFamily}`;
        maskCtx.textAlign = "left";
        maskCtx.textBaseline = "alphabetic";

        const refMetrics = maskCtx.measureText(text);
        const refInkWidth =
          (refMetrics.actualBoundingBoxLeft || 0) +
          (refMetrics.actualBoundingBoxRight || refMetrics.width);

        const safeRefWidth = Math.max(1, refInkWidth);
        const fontSize = refSize * (targetWidth / safeRefWidth);

        maskCtx.font = `800 ${fontSize}px ${resolvedFontFamily}`;
        const m = maskCtx.measureText(text);

        // Adjust once more for sub-pixel rounding accuracy
        const inkWidth =
          (m.actualBoundingBoxLeft || 0) +
          (m.actualBoundingBoxRight || m.width);
        const finalFontSize =
          inkWidth > 0 ? fontSize * (targetWidth / inkWidth) : fontSize;

        maskCtx.font = `800 ${finalFontSize}px ${resolvedFontFamily}`;
        const fm = maskCtx.measureText(text);

        const ascent = fm.actualBoundingBoxAscent || finalFontSize * 0.72;
        const descent = fm.actualBoundingBoxDescent || 0;
        const capHeight = ascent + descent;
        const offsetX = fm.actualBoundingBoxLeft || 0;

        if (i > 0 && fitted.length > 0) {
          cursorY += Math.round(fitted[0].capHeight * 0.08);
        }

        fitted.push({
          text,
          fontSize: finalFontSize,
          baselineY: cursorY + ascent,
          offsetX,
          capHeight,
        });

        cursorY += capHeight;
      }

      const totalHeight = Math.max(24, Math.ceil(cursorY));
      lines = fitted;
      width = targetWidth;
      height = totalHeight;
      baseRadius = Math.max(12, (fitted[0]?.capHeight ?? 48) * 0.4);

      setBoxHeight(totalHeight);

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;

      liquidCanvas.width = canvas.width;
      liquidCanvas.height = canvas.height;

      metaScale = isMobile ? 0.35 : 0.45;
      metaCanvas.width = Math.max(1, Math.round(width * metaScale));
      metaCanvas.height = Math.max(1, Math.round(height * metaScale));

      // Build offscreen solid glyph mask once per resize
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.clearRect(0, 0, width, height);
      maskCtx.fillStyle = "#FFFFFF";
      maskCtx.textAlign = "left";
      maskCtx.textBaseline = "alphabetic";
      for (const line of lines) {
        maskCtx.font = `800 ${line.fontSize}px ${resolvedFontFamily}`;
        maskCtx.fillText(line.text, line.offsetX, line.baselineY);
      }

      drawFrame(0);
    };

    const spawnBubble = (x: number, y: number, vxBias = 0, vyBias = 0) => {
      const cap = getMaxBubbles();
      let slot: Bubble | null = null;
      let oldestIndex = -1;
      let oldestAge = -1;

      for (let i = 0; i < cap; i++) {
        const b = pool[i];
        if (!b.active) {
          slot = b;
          break;
        }
        if (b.age > oldestAge) {
          oldestAge = b.age;
          oldestIndex = i;
        }
      }

      if (!slot && oldestIndex >= 0) {
        slot = pool[oldestIndex];
      }
      if (!slot) return;

      const colorIndex = pickColorIndex();
      const sizeScale =
        colorIndex === 4
          ? 0.35 + Math.random() * 0.35 // Lime accent stays small
          : 0.4 + Math.random() * 1.2;

      slot.active = true;
      slot.x = x + (Math.random() - 0.5) * baseRadius * 0.55;
      slot.y = y + (Math.random() - 0.5) * baseRadius * 0.45;
      slot.vx = (Math.random() - 0.5) * 28 + vxBias * 0.18;
      slot.vy = (Math.random() - 0.4) * 22 + vyBias * 0.18;
      slot.targetR = baseRadius * sizeScale;
      slot.r = slot.targetR * 0.28;
      slot.alpha = 0.92;
      slot.age = 0;
      slot.maxAge = 1.6 + Math.random() * 0.85; // 1.6s to 2.45s drain window
      slot.phase = Math.random() * Math.PI * 2;
      slot.colorIndex = colorIndex;
    };

    const drawOutlines = () => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if ("letterSpacing" in ctx) {
        ctx.letterSpacing = "0.04em";
      }
      ctx.strokeStyle = "rgba(245, 245, 247, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      for (const line of lines) {
        ctx.font = `800 ${line.fontSize}px ${resolvedFontFamily}`;
        ctx.strokeText(line.text, line.offsetX, line.baselineY);
      }
      ctx.restore();
    };

    const drawFrame = (nowSec: number) => {
      if (width === 0 || height === 0) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isReduced) {
        if (reducedAlpha > 0.01) {
          liquidCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          liquidCtx.clearRect(0, 0, width, height);
          const grad = liquidCtx.createRadialGradient(
            pointerX,
            pointerY,
            8,
            pointerX,
            pointerY,
            Math.max(180, width * 0.28)
          );
          grad.addColorStop(0, `rgba(255, 77, 0, ${0.85 * reducedAlpha})`);
          grad.addColorStop(0.5, `rgba(139, 92, 246, ${0.55 * reducedAlpha})`);
          grad.addColorStop(1, `rgba(91, 124, 255, 0)`);
          liquidCtx.fillStyle = grad;
          liquidCtx.fillRect(0, 0, width, height);

          liquidCtx.setTransform(1, 0, 0, 1, 0, 0);
          liquidCtx.globalCompositeOperation = "destination-in";
          liquidCtx.drawImage(maskCanvas, 0, 0);
          liquidCtx.globalCompositeOperation = "source-over";

          ctx.drawImage(liquidCanvas, 0, 0);
        }
        drawOutlines();
        return;
      }

      if (activeCount > 0) {
        // 1. Build merged metaball liquid silhouette on low-res metaCanvas
        metaCtx.setTransform(metaScale, 0, 0, metaScale, 0, 0);
        metaCtx.clearRect(0, 0, width, height);
        metaCtx.save();
        if (supportsCanvasFilter) {
          const blurPx = Math.max(2.5, Math.round(baseRadius * metaScale * 0.28));
          metaCtx.filter = `blur(${blurPx}px) contrast(18)`;
        }
        metaCtx.fillStyle = "#FFFFFF";
        for (let i = 0; i < MAX_POOL; i++) {
          const b = pool[i];
          if (!b.active || b.r <= 0.5) continue;
          metaCtx.globalAlpha = Math.min(1, b.alpha * 1.15);
          metaCtx.beginPath();
          metaCtx.arc(b.x, b.y, b.r * 1.12, 0, Math.PI * 2);
          metaCtx.fill();
        }
        metaCtx.restore();

        // 2. Render iridescent fluid colors + glossy glass bubble details on liquidCanvas
        liquidCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        liquidCtx.clearRect(0, 0, width, height);

        // Soft flowing color gradients
        for (let i = 0; i < MAX_POOL; i++) {
          const b = pool[i];
          if (!b.active || b.r <= 0.5) continue;
          const palette = BUBBLE_COLORS[b.colorIndex];
          const g = liquidCtx.createRadialGradient(
            b.x - b.r * 0.25,
            b.y - b.r * 0.25,
            b.r * 0.08,
            b.x,
            b.y,
            b.r * 1.35
          );
          g.addColorStop(0, palette.glow);
          g.addColorStop(0.65, palette.fill);
          g.addColorStop(1, "rgba(11, 11, 15, 0.15)");
          liquidCtx.globalAlpha = b.alpha;
          liquidCtx.fillStyle = g;
          liquidCtx.beginPath();
          liquidCtx.arc(b.x, b.y, b.r * 1.35, 0, Math.PI * 2);
          liquidCtx.fill();
        }

        // Clip soft colors to merged metaball silhouette
        liquidCtx.setTransform(1, 0, 0, 1, 0, 0);
        liquidCtx.globalAlpha = 1;
        liquidCtx.globalCompositeOperation = "destination-in";
        liquidCtx.drawImage(
          metaCanvas,
          0,
          0,
          metaCanvas.width,
          metaCanvas.height,
          0,
          0,
          liquidCanvas.width,
          liquidCanvas.height
        );

        // Add thin lighter glass rims & upper-left white specular highlights inside liquid
        liquidCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        liquidCtx.globalCompositeOperation = "source-atop";
        for (let i = 0; i < MAX_POOL; i++) {
          const b = pool[i];
          if (!b.active || b.r <= 3) continue;

          const wobbleR = b.r * (0.94 + Math.sin(nowSec * 2.5 + b.phase) * 0.04);
          liquidCtx.strokeStyle = `rgba(255, 255, 255, ${0.32 * b.alpha})`;
          liquidCtx.lineWidth = Math.max(0.8, wobbleR * 0.06);
          liquidCtx.beginPath();
          liquidCtx.arc(b.x, b.y, wobbleR * 0.86, 0, Math.PI * 2);
          liquidCtx.stroke();

          // Upper-left glossy specular highlight
          liquidCtx.fillStyle = `rgba(255, 255, 255, ${0.72 * b.alpha})`;
          liquidCtx.beginPath();
          liquidCtx.ellipse(
            b.x - wobbleR * 0.34,
            b.y - wobbleR * 0.34,
            Math.max(1.2, wobbleR * 0.22),
            Math.max(0.9, wobbleR * 0.13),
            -Math.PI / 4,
            0,
            Math.PI * 2
          );
          liquidCtx.fill();
        }

        // Clip entire liquid strictly inside real letter glyph mask
        liquidCtx.setTransform(1, 0, 0, 1, 0, 0);
        liquidCtx.globalCompositeOperation = "destination-in";
        liquidCtx.drawImage(maskCanvas, 0, 0);
        liquidCtx.globalCompositeOperation = "source-over";

        ctx.drawImage(liquidCanvas, 0, 0);
      }

      // Draw crisp letter outlines on top
      drawOutlines();
    };

    const step = (ts: number) => {
      rafId = 0;
      if (destroyed || !inViewport || document.hidden) return;

      const dt = lastTime ? Math.min((ts - lastTime) / 1000, 0.05) : 0.016;
      lastTime = ts;
      const nowSec = ts / 1000;

      if (isReduced) {
        const target = pointerInside ? 1 : 0;
        reducedAlpha += (target - reducedAlpha) * Math.min(1, dt * 8);
        if (Math.abs(target - reducedAlpha) < 0.01) {
          reducedAlpha = target;
        }
        drawFrame(nowSec);
        if (pointerInside || reducedAlpha > 0.01) {
          rafId = requestAnimationFrame(step);
        }
        return;
      }

      // Gentle ambient spawn while pointer hovers inside name
      if (pointerInside) {
        spawnAccumulator += dt * (9 + Math.min(pointerSpeed * 0.08, 22));
        while (spawnAccumulator >= 1) {
          spawnAccumulator -= 1;
          spawnBubble(
            pointerX,
            pointerY,
            pointerX - prevPointerX,
            pointerY - prevPointerY
          );
        }
        pointerSpeed *= 0.86;
      }

      let alive = 0;
      for (let i = 0; i < MAX_POOL; i++) {
        const b = pool[i];
        if (!b.active) continue;

        b.age += dt;
        const progress = b.age / b.maxAge;
        if (progress >= 1) {
          b.active = false;
          continue;
        }

        // Grow quickly on spawn, then shrink during drain
        if (pointerInside && progress < 0.45) {
          b.r += (b.targetR - b.r) * Math.min(1, dt * 9);
        } else {
          const shrinkTarget = b.targetR * (1 - progress * 0.85);
          b.r += (shrinkTarget - b.r) * Math.min(1, dt * 4.5);
        }

        // Gentle fluid wobble, sloshing, and downward gravity drain
        const wobbleX = Math.sin(nowSec * 2.4 + b.phase) * 18;
        const wobbleY = Math.cos(nowSec * 1.9 + b.phase) * 10;
        const gravity = pointerInside ? 16 : 52;

        if (pointerInside) {
          const dx = pointerX - b.x;
          const dy = pointerY - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 4 && dist < baseRadius * 4.5) {
            b.vx += (dx / dist) * 42 * dt;
            b.vy += (dy / dist) * 32 * dt;
          }
        }

        b.vx = b.vx * 0.96 + wobbleX * dt;
        b.vy = b.vy * 0.96 + (gravity + wobbleY) * dt;

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Smooth fade out toward the end of the 1.6-2.4s drain
        b.alpha = progress > 0.55 ? Math.max(0, 1 - (progress - 0.55) / 0.45) : 0.92;
        alive++;
      }

      activeCount = alive;
      drawFrame(nowSec);

      if (pointerInside || activeCount > 0) {
        rafId = requestAnimationFrame(step);
      } else {
        lastTime = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && inViewport && !document.hidden && !destroyed) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const updatePointerPos = (clientX: number, clientY: number) => {
      const rect = wrapper.getBoundingClientRect();
      prevPointerX = pointerX;
      prevPointerY = pointerY;
      pointerX = clientX - rect.left;
      pointerY = clientY - rect.top;
      pointerSpeed = Math.hypot(pointerX - prevPointerX, pointerY - prevPointerY);
    };

    const onMouseEnter = (e: MouseEvent) => {
      if (performance.now() - lastTouchTime < 500) return;
      pointerInside = true;
      updatePointerPos(e.clientX, e.clientY);
      prevPointerX = pointerX;
      prevPointerY = pointerY;
      if (!isReduced) {
        for (let i = 0; i < 6; i++) {
          spawnBubble(pointerX, pointerY);
        }
      }
      ensureLoop();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (performance.now() - lastTouchTime < 500) return;
      if (!pointerInside) {
        pointerInside = true;
        updatePointerPos(e.clientX, e.clientY);
        prevPointerX = pointerX;
        prevPointerY = pointerY;
      } else {
        updatePointerPos(e.clientX, e.clientY);
      }
      if (!isReduced && pointerSpeed > 6) {
        const count = Math.min(4, Math.ceil(pointerSpeed / 18));
        for (let i = 0; i < count; i++) {
          spawnBubble(
            pointerX,
            pointerY,
            pointerX - prevPointerX,
            pointerY - prevPointerY
          );
        }
      }
      ensureLoop();
    };

    const onMouseLeave = () => {
      if (performance.now() - lastTouchTime < 500) return;
      pointerInside = false;
      ensureLoop();
    };

    const onTouchStart = (e: TouchEvent) => {
      lastTouchTime = performance.now();
      const touch = e.touches[0];
      if (!touch) return;
      pointerInside = true;
      updatePointerPos(touch.clientX, touch.clientY);
      prevPointerX = pointerX;
      prevPointerY = pointerY;
      if (!isReduced) {
        for (let i = 0; i < 6; i++) {
          spawnBubble(pointerX, pointerY);
        }
      }
      ensureLoop();
    };

    const onTouchMove = (e: TouchEvent) => {
      lastTouchTime = performance.now();
      const touch = e.touches[0];
      if (!touch) return;
      pointerInside = true;
      updatePointerPos(touch.clientX, touch.clientY);
      if (!isReduced && pointerSpeed > 4) {
        const count = Math.min(3, Math.ceil(pointerSpeed / 18));
        for (let i = 0; i < count; i++) {
          spawnBubble(
            pointerX,
            pointerY,
            pointerX - prevPointerX,
            pointerY - prevPointerY
          );
        }
      }
      ensureLoop();
    };

    const onTouchEnd = () => {
      lastTouchTime = performance.now();
      pointerInside = false;
      ensureLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (pointerInside || activeCount > 0) {
        ensureLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      isReduced = e.matches;
      if (isReduced) {
        for (const b of pool) b.active = false;
        activeCount = 0;
      }
      drawFrame(performance.now() / 1000);
    };

    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const init = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Fallback to computed font immediately
      }
      if (destroyed) return;
      measureAndFit();

      if ("ResizeObserver" in window) {
        resizeObserver = new ResizeObserver(() => {
          measureAndFit();
        });
        resizeObserver.observe(wrapper);
      }
    };

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          inViewport = entry.isIntersecting;
          if (!inViewport) {
            stopLoop();
          } else if (pointerInside || activeCount > 0) {
            ensureLoop();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(wrapper);
    }

    void init();

    wrapper.addEventListener("mouseenter", onMouseEnter, { passive: true });
    wrapper.addEventListener("mousemove", onMouseMove, { passive: true });
    wrapper.addEventListener("mouseleave", onMouseLeave, { passive: true });
    wrapper.addEventListener("touchstart", onTouchStart, { passive: true });
    wrapper.addEventListener("touchmove", onTouchMove, { passive: true });
    wrapper.addEventListener("touchend", onTouchEnd, { passive: true });
    wrapper.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("orientationchange", measureAndFit);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onMotionChange);

    return () => {
      destroyed = true;
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      wrapper.removeEventListener("mouseenter", onMouseEnter);
      wrapper.removeEventListener("mousemove", onMouseMove);
      wrapper.removeEventListener("mouseleave", onMouseLeave);
      wrapper.removeEventListener("touchstart", onTouchStart);
      wrapper.removeEventListener("touchmove", onTouchMove);
      wrapper.removeEventListener("touchend", onTouchEnd);
      wrapper.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("orientationchange", measureAndFit);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-label="Eerla Durga Prasad"
      className="relative w-full select-none font-display font-extrabold uppercase"
      style={{ height: `${boxHeight}px`, touchAction: "pan-y" }}
    >
      <span className="sr-only">Eerla Durga Prasad</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
    </div>
  );
}
