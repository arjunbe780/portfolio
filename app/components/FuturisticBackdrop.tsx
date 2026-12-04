"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function FuturisticBackdrop({ high3D = true }: { high3D?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const high3DRef = useRef(high3D);

  useEffect(() => {
    high3DRef.current = high3D;
  }, [high3D]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const handlePointerMove = (event: PointerEvent) => {
      if (!reducedMotion && spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mx", `${event.clientX}px`);
        spotlightRef.current.style.setProperty("--my", `${event.clientY}px`);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => window.removeEventListener("pointermove", handlePointerMove);
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    let icoGeo: THREE.IcosahedronGeometry | null = null;
    let icoMat: THREE.MeshBasicMaterial | null = null;
    let knotGeo: THREE.TorusKnotGeometry | null = null;
    let knotMat: THREE.MeshBasicMaterial | null = null;
    let particleGeo: THREE.BufferGeometry | null = null;
    let particleMat: THREE.PointsMaterial | null = null;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        targetMouseX = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        targetMouseY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };

    let camera: THREE.PerspectiveCamera | null = null;
    let mainGroup: THREE.Group | null = null;

    const updateGroupOffset = () => {
      if (!mainGroup) return;
      mainGroup.position.x = window.innerWidth >= 1024 ? 6.5 : 0;
    };

    const onResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateGroupOffset();
    };

    try {
      const scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        1000,
      );
      camera.position.z = 26;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      mainGroup = new THREE.Group();
      scene.add(mainGroup);

      // Outer 3D Wireframe Icosahedron (Cyber Cyan)
      icoGeo = new THREE.IcosahedronGeometry(8.5, 1);
      icoMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const outerWireframe = new THREE.Mesh(icoGeo, icoMat);
      mainGroup.add(outerWireframe);

      // Inner 3D TorusKnot Core (Emerald / Bio-Neon)
      knotGeo = new THREE.TorusKnotGeometry(3.8, 1.1, 96, 16);
      knotMat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const innerCore = new THREE.Mesh(knotGeo, knotMat);
      mainGroup.add(innerCore);

      // Floating 3D Data Nodes / Particles (Cyan + Emerald + Violet)
      const particleCount = 420;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const cyanColor = new THREE.Color(0x00f0ff);
      const emeraldColor = new THREE.Color(0x10b981);
      const violetColor = new THREE.Color(0x8b5cf6);

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 58;
        positions[i3 + 1] = (Math.random() - 0.5) * 44;
        positions[i3 + 2] = (Math.random() - 0.5) * 36;

        const r = Math.random();
        const chosen =
          r > 0.45 ? cyanColor : r > 0.18 ? emeraldColor : violetColor;
        colors[i3] = chosen.r;
        colors[i3 + 1] = chosen.g;
        colors[i3 + 2] = chosen.b;
      }

      particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      particleMat = new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
      });

      const particleSystem = new THREE.Points(particleGeo, particleMat);
      scene.add(particleSystem);

      updateGroupOffset();

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("resize", onResize);

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (!renderer || !camera || !mainGroup) return;

        const speedFactor = reducedMotion ? 0 : high3DRef.current ? 1 : 0.25;
        const parallaxFactor = reducedMotion
          ? 0
          : high3DRef.current
            ? 1
            : 0.2;

        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        const scrollableHeight =
          document.body.scrollHeight - window.innerHeight || 1;
        const scrollRatio = window.scrollY / scrollableHeight;

        outerWireframe.rotation.x += 0.0022 * speedFactor;
        outerWireframe.rotation.y += 0.0032 * speedFactor;

        innerCore.rotation.x -= 0.003 * speedFactor;
        innerCore.rotation.y += 0.004 * speedFactor;

        mainGroup.rotation.y =
          currentMouseX * 0.45 * parallaxFactor + scrollRatio * 1.4;
        mainGroup.rotation.x =
          -currentMouseY * 0.35 * parallaxFactor + scrollRatio * 0.8;

        particleSystem.rotation.y += 0.0008 * speedFactor;
        particleSystem.position.x = currentMouseX * 1.2 * parallaxFactor;
        particleSystem.position.y = currentMouseY * 1.2 * parallaxFactor;

        renderer.render(scene, camera);
      };

      animate();
    } catch {
      // Fallback cleanly if WebGL context is unavailable
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);

      icoGeo?.dispose();
      icoMat?.dispose();
      knotGeo?.dispose();
      knotMat?.dispose();
      particleGeo?.dispose();
      particleMat?.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04070d]"
    >
      {/* Tactical Grid */}
      <div className="bg-hud-grid absolute inset-0 opacity-65" />

      {/* Three.js 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Ambient Orbital Glows */}
      <div className="absolute -top-56 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute right-[-12%] top-[28%] h-[420px] w-[420px] rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="absolute -bottom-48 left-[-8%] h-[420px] w-[520px] rounded-full bg-emerald-500/8 blur-[130px]" />

      {/* Interactive Cursor Radial Field */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-80 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 25%), rgba(0, 240, 255, 0.08), transparent 65%)",
        }}
      />

      {/* Horizon Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#04070d]/90" />
    </div>
  );
}
