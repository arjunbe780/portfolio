"use client";

import { useEffect } from "react";

/**
 * Tracks the pointer over `.surface-card` elements and exposes `--mx` / `--my`
 * CSS variables so the card spotlight follows the cursor. Pointer-fine only.
 */
export function PointerSpotlight() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let activeCard: HTMLElement | null = null;

    const clearCard = () => {
      if (!activeCard) return;
      activeCard.style.removeProperty("--mx");
      activeCard.style.removeProperty("--my");
      activeCard = null;
    };

    const apply = () => {
      rafId = 0;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--mx", `${(lastX - rect.left).toFixed(1)}px`);
      activeCard.style.setProperty("--my", `${(lastY - rect.top).toFixed(1)}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.(".surface-card") as HTMLElement | null;
      if (card !== activeCard) {
        clearCard();
        activeCard = card;
      }
      if (!activeCard) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearCard);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearCard();
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", clearCard);
    };
  }, []);

  return null;
}
