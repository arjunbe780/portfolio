"use client";

import { useEffect, useRef, useState } from "react";

export function HeroOrbitCanvas({ theme }: { theme: "dark" | "light" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lowPower =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      window.innerWidth < 768;

    if (prefersReduced || lowPower) {
      const frame = requestAnimationFrame(() => setFallbackMode(true));
      return () => cancelAnimationFrame(frame);
    }

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let cleanupFn: (() => void) | null = null;

    const timer = window.setTimeout(async () => {
      try {
        const THREE = await import("three");
        if (cancelled) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const size = 320;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.z = 7.4;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
        });
        renderer.setSize(size, size);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

        const group = new THREE.Group();
        scene.add(group);

        const cyanColor = theme === "light" ? 0x0284c7 : 0x38bdf8;
        const emeraldColor = theme === "light" ? 0x059669 : 0x34d399;

        const icoGeo = new THREE.IcosahedronGeometry(2.15, 1);
        const icoMat = new THREE.MeshBasicMaterial({
          color: cyanColor,
          wireframe: true,
          transparent: true,
          opacity: theme === "light" ? 0.34 : 0.28,
        });
        const outerMesh = new THREE.Mesh(icoGeo, icoMat);
        group.add(outerMesh);

        const coreGeo = new THREE.OctahedronGeometry(1.1, 0);
        const coreMat = new THREE.MeshBasicMaterial({
          color: emeraldColor,
          wireframe: true,
          transparent: true,
          opacity: theme === "light" ? 0.42 : 0.36,
        });
        const innerMesh = new THREE.Mesh(coreGeo, coreMat);
        group.add(innerMesh);

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          targetY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
        };

        container.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });

        const onVisibilityChange = () => {
          isTabVisible = !document.hidden;
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 },
        );
        observer.observe(container);

        const animate = () => {
          rafId = requestAnimationFrame(animate);
          if (!isVisible || !isTabVisible) return;

          currentX += (targetX - currentX) * 0.06;
          currentY += (targetY - currentY) * 0.06;

          outerMesh.rotation.x += 0.0028;
          outerMesh.rotation.y += 0.0042;
          innerMesh.rotation.x -= 0.004;
          innerMesh.rotation.y -= 0.003;

          group.rotation.y = currentX * 0.4;
          group.rotation.x = -currentY * 0.3;

          renderer.render(scene, camera);
        };

        animate();

        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          container.removeEventListener("pointermove", onPointerMove);
          document.removeEventListener("visibilitychange", onVisibilityChange);
          observer.disconnect();
          icoGeo.dispose();
          icoMat.dispose();
          coreGeo.dispose();
          coreMat.dispose();
          renderer.dispose();
        };
      } catch {
        setFallbackMode(true);
      }
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupFn?.();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative flex h-[280px] w-[280px] items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface-1)]/60 shadow-[var(--shadow-card)] backdrop-blur-md sm:h-[320px] sm:w-[320px]"
    >
      {fallbackMode ? (
        <svg
          viewBox="0 0 200 200"
          className="h-44 w-44 text-[var(--accent)] opacity-60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <polygon points="100,18 172,58 172,142 100,182 28,142 28,58" />
          <polygon
            points="100,45 148,72 148,128 100,155 52,128 52,72"
            stroke="var(--accent-2)"
          />
          <line x1="100" y1="18" x2="100" y2="182" opacity="0.45" />
          <line x1="28" y1="58" x2="172" y2="142" opacity="0.45" />
          <line x1="172" y1="58" x2="28" y2="142" opacity="0.45" />
        </svg>
      ) : (
        <canvas ref={canvasRef} className="h-full w-full" />
      )}
      <span className="pointer-events-none absolute bottom-3.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/90 px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
        React · RN · Angular
      </span>
    </div>
  );
}
