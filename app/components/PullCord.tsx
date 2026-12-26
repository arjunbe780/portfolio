"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "./PortfolioProvider";

interface VerletNode {
  x: number;
  y: number;
  px: number;
  py: number;
  w: number;
}

export function PullCord() {
  const { isDark, toggleMode, portalChromeHidden, reducedMotion } = usePortfolio();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<HTMLButtonElement>(null);

  const toggleRef = useRef(toggleMode);
  const reducedRef = useRef(reducedMotion);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    toggleRef.current = toggleMode;
  }, [toggleMode]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const hit = hitRef.current;
    if (!wrap || !canvas || !hit) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const step = 1 / 120;
    const COUNT = 26;
    let dpr = 1;
    let width = 300;
    let height = 500;
    let cordLen = 220;
    let pullMax = 72;
    let extraTop = 90;
    let segLen = 10;
    let anchorX = 200;
    let beadR = 3.7;
    let beadGap = 1.3;

    const nodes: VerletNode[] = [];
    let pull = 0;
    let pullVel = 0;
    let armed = true;
    let firedDuringDrag = false;
    let maxPull = 0;
    let grabIdx = -1;
    let grabTarget: { x: number; y: number } | null = null;
    let curPtr: { x: number; y: number } | null = null;
    let prevPtr: { x: number; y: number } | null = null;
    let downTime = 0;
    let startPtr: { x: number; y: number } | null = null;
    let dragDist = 0;
    let accum = 0;
    let lastTime = 0;
    let phase = 0;
    let ready = false;
    let canTrigger = false;
    let asleep = false;
    let idleTime = 0;
    let rafId = 0;
    const hoverLast: { current: { x: number; y: number } | null } = { current: null };

    function measure() {
      if (!wrap || !canvas) return;
      const fs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let rightOffset: number;
      if (vw >= 1024) {
        rightOffset = 4.25 * fs;
        cordLen = Math.min(320, Math.max(210, vh * 0.34));
        pullMax = 72;
        beadR = 3.7;
        beadGap = 1.3;
      } else if (vw >= 640) {
        rightOffset = 5.9 * fs;
        cordLen = Math.min(220, Math.max(160, vh * 0.2));
        pullMax = 62;
        beadR = 3.4;
        beadGap = 1.2;
      } else {
        rightOffset = 0.9 * fs;
        cordLen = 84;
        pullMax = 54;
        beadR = 3.1;
        beadGap = 1.1;
      }

      extraTop = pullMax + 18;
      width = Math.min(vw, 340);
      height = Math.round(cordLen + pullMax + 170);
      wrap.style.height = `${height}px`;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const clockEl = document.querySelector<HTMLElement>(".hdr .clock");
      if (clockEl && clockEl.offsetWidth) {
        rightOffset =
          vw >= 1200
            ? Math.max(1.2 * fs, vw - clockEl.getBoundingClientRect().right - 1.2 * fs)
            : vw >= 640
              ? 2.2 * fs
              : 0.9 * fs;
      }

      const nextAnchor = width - rightOffset;
      segLen = (cordLen + extraTop) / COUNT;
      if (nodes.length) {
        const dx = nextAnchor - anchorX;
        for (const n of nodes) {
          n.x += dx;
          n.px += dx;
        }
      } else {
        for (let i = 0; i <= COUNT; i++) {
          const x = nextAnchor;
          const y = -extraTop + i * segLen;
          nodes.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i === COUNT ? 0.28 : 1 });
        }
      }
      anchorX = nextAnchor;
    }

    function physics(dt: number) {
      if (!ready) return;
      phase += dt;

      if (grabIdx < 0) {
        pullVel += (-760 * pull - 21 * pullVel) * dt;
        pull += pullVel * dt;
      }

      if (pull > pullMax * 0.36 && armed && canTrigger) {
        armed = false;
        if (grabIdx >= 0) firedDuringDrag = true;
        toggleRef.current();
        try {
          navigator.vibrate?.(12);
        } catch {
          // ignore
        }
      }
      if (pull < pullMax * 0.14) armed = true;

      const root = nodes[0];
      root.x = root.px = anchorX;
      root.y = root.py = -extraTop + pull;

      const sway = reducedRef.current
        ? 0
        : Math.sin(phase * 0.63) * 16 + Math.sin(phase * 1.71 + 1.3) * 7;
      const damp = grabIdx >= 0 ? 0.992 : 0.9875;

      for (let i = 1; i <= COUNT; i++) {
        if (i === grabIdx) continue;
        const n = nodes[i];
        const vx = (n.x - n.px) * damp;
        const vy = (n.y - n.py) * damp;
        n.px = n.x;
        n.py = n.y;
        n.x += vx + sway * dt * dt * (i / COUNT);
        n.y += vy + 4600 * dt * dt;
      }

      if (grabIdx >= 0 && grabTarget) {
        const g = nodes[grabIdx];
        g.px = g.x;
        g.py = g.y;
        g.x = grabTarget.x;
        g.y = grabTarget.y;
      }

      for (let iter = 0; iter < 16; iter++) {
        for (let i = 0; i < COUNT; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const wa = i === grabIdx ? 0 : a.w;
          const wb = i + 1 === grabIdx ? 0 : b.w;
          const wSum = wa + wb;
          if (!wSum) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1e-6;
          const diff = (dist - segLen) / dist / wSum;
          a.x += dx * diff * wa;
          a.y += dy * diff * wa;
          b.x -= dx * diff * wb;
          b.y -= dy * diff * wb;
        }

        if (grabIdx >= 0 && grabTarget) {
          const dx = grabTarget.x - anchorX;
          const dy = grabTarget.y - -extraTop;
          const stretch = Math.max(0, Math.hypot(dx, dy) - grabIdx * segLen);
          pull = Math.min(pullMax, stretch * 0.55);
          maxPull = Math.max(maxPull, pull);
          nodes[0].x = nodes[0].px = anchorX;
          nodes[0].y = nodes[0].py = -extraTop + pull;
        }
      }
    }

    function drawBell(c: CanvasRenderingContext2D, x: number, y: number, ang: number) {
      const dark = isDarkRef.current;
      const scale = beadR / 3.7;
      c.save();
      c.translate(x, y);
      c.rotate(ang);
      c.scale(scale, scale);

      const g = c.createLinearGradient(-13, 0, 13, 0);
      if (dark) {
        g.addColorStop(0, "#1e293b");
        g.addColorStop(0.28, "#64748b");
        g.addColorStop(0.5, "#bae6fd");
        g.addColorStop(0.75, "#38bdf8");
        g.addColorStop(1, "#0f172a");
      } else {
        g.addColorStop(0, "#1e293b");
        g.addColorStop(0.26, "#64748b");
        g.addColorStop(0.48, "#e2e8f0");
        g.addColorStop(0.76, "#334155");
        g.addColorStop(1, "#0f172a");
      }
      c.fillStyle = g;

      c.beginPath();
      c.arc(0, 4.5, 4.2, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(-4, 7.5);
      c.bezierCurveTo(-5, 11.5, -12, 19, -12, 27);
      c.quadraticCurveTo(-12, 31, 0, 31);
      c.quadraticCurveTo(12, 31, 12, 27);
      c.bezierCurveTo(12, 19, 5, 11.5, 4, 7.5);
      c.closePath();
      c.fill();

      c.beginPath();
      c.ellipse(0, 29, 12.2, 3.2, 0, 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = dark ? "rgba(255,248,236,0.42)" : "rgba(255,255,255,0.48)";
      c.lineWidth = 1.6;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(-2.5, 10);
      c.bezierCurveTo(-4, 16, -7.5, 22, -7.5, 27.5);
      c.stroke();

      c.restore();
    }

    function render() {
      if (!ctx || !hit) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const scale = beadR / 3.7;
      const tip = nodes[COUNT];
      const prev = nodes[COUNT - 2];
      const ang = Math.atan2(tip.y - prev.y, tip.x - prev.x) - Math.PI / 2;

      ctx.strokeStyle = dark ? "rgba(148,163,184,0.34)" : "rgba(15,23,42,0.22)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let i = 0; i <= COUNT; i++) {
        const n = nodes[i];
        if (i === 0) ctx.moveTo(n.x, n.y);
        else ctx.lineTo(n.x, n.y);
      }
      ctx.stroke();

      const spacing = beadR * 2 + beadGap;
      let distAcc = 0;
      for (let i = 0; i < COUNT; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        let d = distAcc;
        while (d <= len) {
          const t = d / len;
          const bx = a.x + dx * t;
          const by = a.y + dy * t;
          if (by > -10) {
            const bg = ctx.createRadialGradient(
              bx - beadR * 0.35,
              by - beadR * 0.35,
              beadR * 0.12,
              bx,
              by,
              beadR,
            );
            if (dark) {
              bg.addColorStop(0, "#bae6fd");
              bg.addColorStop(0.55, "#38bdf8");
              bg.addColorStop(1, "#1e293b");
            } else {
              bg.addColorStop(0, "#e2e8f0");
              bg.addColorStop(0.55, "#475569");
              bg.addColorStop(1, "#0f172a");
            }
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.arc(bx, by, beadR, 0, Math.PI * 2);
            ctx.fill();
          }
          d += spacing;
        }
        distAcc = d - len;
      }

      drawBell(ctx, tip.x, tip.y, ang);

      const hx = tip.x + Math.cos(ang + Math.PI / 2) * 20 * scale;
      const hy = tip.y + Math.sin(ang + Math.PI / 2) * 20 * scale;
      hit.style.transform = `translate(${hx}px, ${hy}px)`;
    }

    function frame(now: number) {
      if (asleep) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.033, (now - (lastTime || now)) / 1000);
      lastTime = now;
      accum += dt;
      while (accum >= step) {
        physics(step);
        accum -= step;
      }
      render();

      let energy = Math.abs(pull) + Math.abs(pullVel);
      for (let i = 1; i <= COUNT; i++) {
        energy += Math.hypot(nodes[i].x - nodes[i].px, nodes[i].y - nodes[i].py);
      }

      if (ready && grabIdx < 0 && energy < 0.08) {
        idleTime += dt;
        if (idleTime > 0.65) {
          asleep = true;
          rafId = 0;
          return;
        }
      } else {
        idleTime = 0;
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function wake() {
      idleTime = 0;
      if (asleep) {
        asleep = false;
        lastTime = performance.now();
        if (!rafId) rafId = window.requestAnimationFrame(frame);
      }
    }

    const toLocal = (e: PointerEvent) => {
      const r = wrap!.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onMove = (e: PointerEvent) => {
      if (grabIdx < 0) return;
      e.preventDefault();
      prevPtr = curPtr;
      curPtr = toLocal(e);
      grabTarget = curPtr;
      if (startPtr) {
        dragDist = Math.max(dragDist, Math.hypot(curPtr.x - startPtr.x, curPtr.y - startPtr.y));
      }
    };

    const onUp = () => {
      if (grabIdx < 0) return;
      const n = nodes[grabIdx];
      if (curPtr && prevPtr) {
        n.px = n.x - (curPtr.x - prevPtr.x) * 0.5;
        n.py = n.y - (curPtr.y - prevPtr.y) * 0.5;
      }
      const quickTap = dragDist < 10 && performance.now() - downTime < 380;
      const shortPull = !firedDuringDrag && maxPull > pullMax * 0.14;
      grabIdx = -1;
      grabTarget = null;
      curPtr = null;
      prevPtr = null;
      wrap!.classList.remove("dragging");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (quickTap || shortPull) yank();
    };

    function startGrab(e: PointerEvent, idx: number) {
      wake();
      grabIdx = idx;
      const pt = toLocal(e);
      curPtr = prevPtr = pt;
      grabTarget = pt;
      downTime = performance.now();
      startPtr = pt;
      dragDist = 0;
      firedDuringDrag = false;
      maxPull = 0;
      wrap!.classList.add("dragging");
      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    }

    function yank() {
      wake();
      pullVel = pullMax * 44;
      nodes[COUNT].px = nodes[COUNT].x + 1.5;
    }

    const onHitDown = (e: PointerEvent) => {
      if (!ready) return;
      e.preventDefault();
      try {
        hit!.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      startGrab(e, COUNT);
    };

    const onHitKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        yank();
      }
    };

    const onHitClick = (e: MouseEvent) => e.preventDefault();

    const onDocDown = (e: PointerEvent) => {
      if (!ready || e.pointerType !== "mouse" || e.button !== 0 || grabIdx >= 0 || e.target === hit)
        return;
      const pt = toLocal(e);
      if (pt.x < 0 || pt.y < 0 || pt.x > width || pt.y > height) return;
      let best = -1;
      let bestD = 11;
      for (let i = 2; i <= COUNT; i++) {
        if (nodes[i].y < 0) continue;
        const d = Math.hypot(nodes[i].x - pt.x, nodes[i].y - pt.y);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      if (best > 0) {
        e.preventDefault();
        startGrab(e, best);
      }
    };

    const onHover = (e: PointerEvent) => {
      if (grabIdx >= 0 || e.pointerType !== "mouse") return;
      const pt = toLocal(e);
      if (pt.x < -20 || pt.y < -20 || pt.x > width + 20 || pt.y > height + 20) {
        hoverLast.current = null;
        return;
      }
      if (hoverLast.current) {
        wake();
        const dx = pt.x - hoverLast.current.x;
        const dy = pt.y - hoverLast.current.y;
        for (let i = 2; i <= COUNT; i++) {
          const n = nodes[i];
          const d = Math.hypot(n.x - pt.x, n.y - pt.y);
          if (d < 16) {
            const k = (1 - d / 16) * 0.35;
            n.x += dx * k;
            n.y += dy * k * 0.5;
          }
        }
      }
      hoverLast.current = pt;
    };

    const onResize = () => {
      measure();
      render();
      wake();
    };

    measure();
    render();
    const initTimer = window.setTimeout(
      () => {
        ready = true;
        canTrigger = true;
        wake();
        if (!rafId) rafId = window.requestAnimationFrame(frame);
      },
      reducedRef.current ? 50 : 650,
    );

    hit.addEventListener("pointerdown", onHitDown);
    hit.addEventListener("keydown", onHitKey);
    hit.addEventListener("click", onHitClick);
    document.addEventListener("pointerdown", onDocDown);
    window.addEventListener("pointermove", onHover, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(initTimer);
      window.cancelAnimationFrame(rafId);
      hit.removeEventListener("pointerdown", onHitDown);
      hit.removeEventListener("keydown", onHitKey);
      hit.removeEventListener("click", onHitClick);
      document.removeEventListener("pointerdown", onDocDown);
      window.removeEventListener("pointermove", onHover);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      id="cord"
      className="cord pointer-events-none fixed right-0 top-0 z-[70] w-[min(100%,340px)] overflow-hidden transition-opacity duration-300"
      style={{ opacity: portalChromeHidden ? 0 : 1 }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="cord__cv absolute inset-0 h-full w-full"
      />
      <button
        ref={hitRef}
        id="cordHit"
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? "Switch to light mode (pull cord)" : "Switch to dark mode (pull cord)"}
        title="Pull or press Enter to toggle theme"
        className="cord__hit pointer-events-auto absolute left-0 top-0 -ml-8 -mt-8 h-16 w-16 touch-none rounded-full focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-10px] focus-visible:outline-[var(--accent-gold)]"
        style={{ cursor: "grab" }}
      />
    </div>
  );
}
