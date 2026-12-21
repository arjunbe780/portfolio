"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight Matrix-style binary rain rendered to a single canvas.
 * Sits behind hero content, fades at the edges, pauses when off-screen or
 * hidden, and renders a static frame for reduced-motion users.
 */
export function MatrixRain({ theme }: { theme: "dark" | "light" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const palette =
      theme === "light"
        ? { head: "2, 132, 199", body: "5, 150, 105" }
        : { head: "207, 250, 254", body: "56, 189, 248" };

    const fontSize = 14;
    const colWidth = 19;
    const tickMs = 46;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let rafId = 0;
    let lastTick = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      columns = Math.ceil(width / colWidth);
      rows = Math.ceil(height / fontSize) + 4;
      drops = Array.from(
        { length: columns },
        () => Math.random() * rows - rows * 0.35,
      );
      speeds = Array.from(
        { length: columns },
        () => 0.42 + Math.random() * 0.72,
      );
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let c = 0; c < columns; c += 1) {
        const x = c * colWidth + colWidth / 2;
        for (let r = 0; r < rows; r += 3) {
          if (Math.random() > 0.55) continue;
          const bit = Math.random() > 0.5 ? "1" : "0";
          const alpha = 0.14 + Math.random() * 0.34;
          ctx.fillStyle = `rgba(${palette.body}, ${alpha.toFixed(2)})`;
          ctx.fillText(bit, x, r * fontSize);
        }
      }
    };

    const tick = () => {
      // Fade existing glyphs without painting a solid background so the
      // hero aurora and grid remain visible underneath.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.11)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      for (let c = 0; c < columns; c += 1) {
        const x = c * colWidth + colWidth / 2;
        const y = drops[c] * fontSize;
        const bit = Math.random() > 0.5 ? "1" : "0";

        // Bright leading glyph, slightly dimmer trailing ones.
        const isHead = Math.random() > 0.72;
        const color = isHead ? palette.head : palette.body;
        const alpha = isHead ? 0.92 : 0.58 + Math.random() * 0.22;
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(2)})`;
        ctx.fillText(bit, x, y);

        drops[c] += speeds[c];
        if (y > height && Math.random() > 0.965) {
          drops[c] = -Math.random() * 6;
          speeds[c] = 0.42 + Math.random() * 0.72;
        }
      }
    };

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (!isVisible || !isTabVisible) return;
      if (now - lastTick < tickMs) return;
      lastTick = now;
      tick();
    };

    setup();

    if (reducedMotion) {
      drawStatic();
      return () => undefined;
    }

    lastTick = performance.now();
    rafId = requestAnimationFrame(loop);

    const onResize = () => {
      setup();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      intersectionObserver.disconnect();
    };
  }, [theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className="matrix-rain" />;
}
