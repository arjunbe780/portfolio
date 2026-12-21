"use client";

import { useEffect, useRef, useState } from "react";
import type { Group, Mesh, Points } from "three";

const FALLBACK_ROWS = [
  { y: 74, text: "01101001" },
  { y: 90, text: "10010110" },
  { y: 106, text: "01001101" },
  { y: 122, text: "10110010" },
  { y: 138, text: "01100101" },
  { y: 154, text: "10011010" },
  { y: 170, text: "01010110" },
];

export function HeroOrbitCanvas({ theme }: { theme: "dark" | "light" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lowPower =
      !!navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;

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
        const [THREE, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
        if (cancelled) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const isLight = theme === "light";
        const accentColor = isLight ? 0x0284c7 : 0x38bdf8;
        const accent2Color = isLight ? 0x059669 : 0x34d399;

        // ---------- Renderer ----------
        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(
          Math.min(
            window.devicePixelRatio || 1,
            window.innerWidth < 768 ? 1.5 : 2,
          ),
        );
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = isLight ? 1.02 : 1.12;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;

        // ---------- Scene, camera, environment ----------
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0.35, 7.7);
        camera.lookAt(0, -0.05, 0);

        const pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        const envTarget = pmrem.fromScene(roomEnv, 0.04);
        scene.environment = envTarget.texture;
        scene.environmentIntensity = isLight ? 0.85 : 0.95;
        pmrem.dispose();

        // ---------- Lighting ----------
        const keyLight = new THREE.DirectionalLight(
          0xffffff,
          isLight ? 2.4 : 3,
        );
        keyLight.position.set(4.5, 6, 5.5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(512, 512);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 20;
        keyLight.shadow.camera.left = -4.5;
        keyLight.shadow.camera.right = 4.5;
        keyLight.shadow.camera.top = 4.5;
        keyLight.shadow.camera.bottom = -4.5;
        keyLight.shadow.bias = -0.0006;
        keyLight.shadow.radius = 4;
        scene.add(keyLight);

        const rimCyan = new THREE.PointLight(accentColor, 46, 16, 2);
        rimCyan.position.set(-4.2, 1.6, -2.4);
        scene.add(rimCyan);

        const rimEmerald = new THREE.PointLight(accent2Color, 38, 16, 2);
        rimEmerald.position.set(3.8, -2.2, 3.2);
        scene.add(rimEmerald);

        const fillLight = new THREE.PointLight(0xffffff, 12, 14, 2);
        fillLight.position.set(-1.5, 3.2, 4.5);
        scene.add(fillLight);

        const innerGlow = new THREE.PointLight(accentColor, 9, 6, 2);
        innerGlow.position.set(0, 0, 0);
        scene.add(innerGlow);

        // ---------- Disposal registry ----------
        const disposables: Array<{ dispose: () => void }> = [];
        const track = <T extends { dispose: () => void }>(item: T): T => {
          disposables.push(item);
          return item;
        };

        // ---------- Root groups ----------
        const root = new THREE.Group();
        scene.add(root);

        const sculpture = new THREE.Group();
        root.add(sculpture);

        // ---------- Wireframe binary globe ----------
        const globe = new THREE.Group();
        sculpture.add(globe);

        const globeGeo = track(new THREE.SphereGeometry(1.62, 36, 24));
        const globeMat = track(
          new THREE.MeshBasicMaterial({
            color: accentColor,
            wireframe: true,
            transparent: true,
            opacity: isLight ? 0.24 : 0.28,
          }),
        );
        const globeMesh = new THREE.Mesh(globeGeo, globeMat);
        globe.add(globeMesh);

        const latticeGeo = track(new THREE.IcosahedronGeometry(1.48, 1));
        const latticeMat = track(
          new THREE.MeshBasicMaterial({
            color: accent2Color,
            wireframe: true,
            transparent: true,
            opacity: isLight ? 0.45 : 0.5,
          }),
        );
        const lattice = new THREE.Mesh(latticeGeo, latticeMat);
        globe.add(lattice);

        // Inner glowing wireframe core
        const coreGeo = track(new THREE.OctahedronGeometry(0.42, 1));
        const coreMat = track(
          new THREE.MeshBasicMaterial({
            color: accentColor,
            wireframe: true,
            transparent: true,
            opacity: isLight ? 0.68 : 0.78,
          }),
        );
        const core = new THREE.Mesh(coreGeo, coreMat);
        globe.add(core);

        // Binary glyph sprites (0 / 1) mapped across the wireframe surface
        const makeBitTexture = (bit: "0" | "1") => {
          const glyphCanvas = document.createElement("canvas");
          glyphCanvas.width = 128;
          glyphCanvas.height = 128;
          const gctx = glyphCanvas.getContext("2d");
          if (!gctx) throw new Error("2D canvas context unavailable");
          gctx.clearRect(0, 0, 128, 128);
          gctx.font =
            "700 88px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          gctx.textAlign = "center";
          gctx.textBaseline = "middle";
          gctx.shadowColor = "rgba(125, 211, 252, 0.95)";
          gctx.shadowBlur = 10;
          gctx.fillStyle = "#ffffff";
          gctx.fillText(bit, 64, 68);
          gctx.fillText(bit, 64, 68);
          const tex = new THREE.CanvasTexture(glyphCanvas);
          tex.colorSpace = THREE.SRGBColorSpace;
          return tex;
        };
        const bitTex0 = track(makeBitTexture("0"));
        const bitTex1 = track(makeBitTexture("1"));
        const bitColors = [accentColor, accent2Color, 0xe0f2fe];
        const bitMaterials = bitColors.flatMap((color) => [
          track(
            new THREE.SpriteMaterial({
              map: bitTex0,
              color,
              transparent: true,
              opacity: isLight ? 0.85 : 0.96,
              depthWrite: false,
            }),
          ),
          track(
            new THREE.SpriteMaterial({
              map: bitTex1,
              color,
              transparent: true,
              opacity: isLight ? 0.85 : 0.96,
              depthWrite: false,
            }),
          ),
        ]);

        const glyphs = new THREE.Group();
        const glyphCount = 72;
        for (let i = 0; i < glyphCount; i += 1) {
          const y = 1 - (i / (glyphCount - 1)) * 2;
          const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = i * 2.399963229728653; // golden angle
          const r = 1.7 + (i % 3) * 0.055;
          const materialIndex = (i * 5 + 1) % bitMaterials.length;
          const sprite = new THREE.Sprite(bitMaterials[materialIndex]);
          sprite.position.set(
            Math.cos(theta) * radiusAtY * r,
            y * r,
            Math.sin(theta) * radiusAtY * r,
          );
          const scale = 0.2 + ((i * 37) % 10) * 0.014;
          sprite.scale.setScalar(scale);
          glyphs.add(sprite);
        }
        globe.add(glyphs);

        // ---------- Orbital rings ----------
        const chromeMat = track(
          new THREE.MeshPhysicalMaterial({
            color: isLight ? 0x64748b : 0xcbd5e1,
            metalness: 1,
            roughness: 0.22,
            envMapIntensity: 1.2,
          }),
        );
        const accentMetalMat = track(
          new THREE.MeshPhysicalMaterial({
            color: accentColor,
            metalness: 0.75,
            roughness: 0.24,
            emissive: accentColor,
            emissiveIntensity: 0.32,
            envMapIntensity: 1.1,
          }),
        );

        const orbitRig = new THREE.Group();
        root.add(orbitRig);

        const ring1Geo = track(new THREE.TorusGeometry(2.55, 0.018, 12, 180));
        const ring1 = new THREE.Mesh(ring1Geo, chromeMat);
        ring1.rotation.x = Math.PI / 2.35;
        ring1.rotation.y = 0.35;
        orbitRig.add(ring1);

        const ring2Geo = track(new THREE.TorusGeometry(2.82, 0.014, 12, 180));
        const ring2 = new THREE.Mesh(ring2Geo, accentMetalMat);
        ring2.rotation.x = Math.PI / 1.85;
        ring2.rotation.y = -0.55;
        orbitRig.add(ring2);

        // ---------- Satellites on orbital pivots ----------
        const satellites: Array<{ pivot: Group; speed: number }> = [];
        const satelliteDefs = [
          {
            radius: 2.55,
            size: 0.11,
            mat: accentMetalMat,
            tilt: 0.42,
            phase: 0.4,
            speed: 0.45,
          },
          {
            radius: 2.82,
            size: 0.085,
            mat: chromeMat,
            tilt: -0.55,
            phase: 2.1,
            speed: -0.32,
          },
          {
            radius: 2.55,
            size: 0.07,
            mat: chromeMat,
            tilt: 0.42,
            phase: 3.9,
            speed: 0.45,
          },
        ];
        for (const def of satelliteDefs) {
          const satGeo = track(new THREE.SphereGeometry(def.size, 24, 24));
          const sat = new THREE.Mesh(satGeo, def.mat);
          sat.castShadow = true;
          const pivot = new THREE.Group();
          pivot.rotation.x = def.tilt;
          pivot.rotation.y = def.phase;
          pivot.add(sat);
          sat.position.x = def.radius;
          root.add(pivot);
          satellites.push({ pivot, speed: def.speed });
        }

        // ---------- Floating crystal shards ----------
        const shardDefs = [
          { pos: [2.7, 1.75, -0.7], scale: 0.26, speed: 0.9, phase: 0.2 },
          { pos: [-2.85, -1.5, 0.8], scale: 0.22, speed: 1.15, phase: 1.7 },
          { pos: [-2.5, 2.05, -1.2], scale: 0.18, speed: 1.05, phase: 3.1 },
          { pos: [2.4, -2.1, 0.6], scale: 0.2, speed: 0.8, phase: 4.4 },
        ] as const;
        const shardGeo = track(new THREE.OctahedronGeometry(1, 0));
        const shards: Array<{
          mesh: Mesh;
          baseY: number;
          speed: number;
          phase: number;
        }> = [];
        for (let i = 0; i < shardDefs.length; i += 1) {
          const def = shardDefs[i];
          const mat = track(
            new THREE.MeshBasicMaterial({
              color: i % 2 === 0 ? accentColor : accent2Color,
              wireframe: true,
              transparent: true,
              opacity: isLight ? 0.62 : 0.74,
            }),
          );
          const mesh = new THREE.Mesh(shardGeo, mat);
          mesh.position.set(def.pos[0], def.pos[1], def.pos[2]);
          mesh.scale.setScalar(def.scale);
          root.add(mesh);
          shards.push({
            mesh,
            baseY: def.pos[1],
            speed: def.speed,
            phase: def.phase,
          });
        }

        // ---------- Particle field ----------
        const particleCount = 190;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i += 1) {
          const radius = 2.8 + Math.random() * 2.4;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
          positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
        }
        const particleGeo = track(new THREE.BufferGeometry());
        particleGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3),
        );
        const particleMat = track(
          new THREE.PointsMaterial({
            color: isLight ? accentColor : 0x7dd3fc,
            size: 0.032,
            sizeAttenuation: true,
            transparent: true,
            opacity: isLight ? 0.55 : 0.7,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        const particles: Points = new THREE.Points(particleGeo, particleMat);
        root.add(particles);

        // ---------- Soft contact shadow ----------
        const shadowGeo = track(new THREE.PlaneGeometry(12, 12));
        const shadowMat = track(
          new THREE.ShadowMaterial({
            opacity: isLight ? 0.14 : 0.3,
          }),
        );
        const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -2.72;
        shadowPlane.receiveShadow = true;
        root.add(shadowPlane);

        // ---------- Sizing ----------
        const updateSize = () => {
          const width = container.clientWidth || 340;
          const height = container.clientHeight || 340;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        updateSize();
        const resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(container);

        // ---------- Pointer parallax + drag-to-rotate ----------
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let dragging = false;
        let lastPointerX = 0;
        let lastPointerY = 0;
        let dragRotX = 0;
        let dragRotY = 0;
        let velocityX = 0;
        let velocityY = 0;
        let activePointerId: number | null = null;

        container.style.cursor = "grab";

        const onPointerDown = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          if ((e.target as Element | null)?.closest("button")) return;
          dragging = true;
          activePointerId = e.pointerId;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
          velocityX = 0;
          velocityY = 0;
          container.style.cursor = "grabbing";
          try {
            container.setPointerCapture(e.pointerId);
          } catch {
            // Pointer capture is best-effort.
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          if (dragging) {
            const dx = e.clientX - lastPointerX;
            const dy = e.clientY - lastPointerY;
            lastPointerX = e.clientX;
            lastPointerY = e.clientY;
            dragRotY += dx * 0.01;
            dragRotX = Math.max(-0.8, Math.min(0.8, dragRotX + dy * 0.008));
            velocityY = dx * 0.0018;
            velocityX = dy * 0.0014;
            return;
          }

          const rect = container.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          targetY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
        };

        const endDrag = (e: PointerEvent) => {
          if (
            !dragging ||
            (activePointerId !== null && e.pointerId !== activePointerId)
          ) {
            return;
          }
          dragging = false;
          activePointerId = null;
          container.style.cursor = "grab";
          try {
            container.releasePointerCapture(e.pointerId);
          } catch {
            // Ignore if capture was already released.
          }
        };

        container.addEventListener("pointerdown", onPointerDown);
        container.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });
        container.addEventListener("pointerup", endDrag);
        container.addEventListener("pointercancel", endDrag);

        // ---------- Visibility ----------
        const onVisibilityChange = () => {
          isTabVisible = !document.hidden;
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        const intersectionObserver = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 },
        );
        intersectionObserver.observe(container);

        // ---------- Animation loop ----------
        let elapsed = 0;
        let lastFrame = performance.now();

        const animate = (now: number) => {
          rafId = requestAnimationFrame(animate);
          const delta = Math.min((now - lastFrame) / 1000, 0.05);
          lastFrame = now;
          if (!isVisible || !isTabVisible) return;

          if (!pausedRef.current) {
            elapsed += delta;

            globe.rotation.y += delta * 0.22;
            globe.rotation.x = Math.sin(elapsed * 0.35) * 0.12;
            globe.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.018);

            lattice.rotation.y -= delta * 0.16;
            lattice.rotation.x = Math.cos(elapsed * 0.28) * 0.1;

            core.rotation.y += delta * 0.55;
            core.rotation.x -= delta * 0.4;
            glyphs.rotation.y += delta * 0.05;

            ring1.rotation.z += delta * 0.12;
            ring2.rotation.z -= delta * 0.09;

            for (const sat of satellites) {
              sat.pivot.rotation.y += delta * sat.speed;
            }

            for (const shard of shards) {
              shard.mesh.position.y =
                shard.baseY +
                Math.sin(elapsed * shard.speed + shard.phase) * 0.16;
              shard.mesh.rotation.x += delta * 0.35;
              shard.mesh.rotation.y += delta * 0.5;
            }

            particles.rotation.y += delta * 0.045;
            particles.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
          }

          if (!dragging) {
            dragRotY += velocityY;
            dragRotX = Math.max(-0.8, Math.min(0.8, dragRotX + velocityX));
            velocityY *= 0.94;
            velocityX *= 0.94;
            currentX += (targetX - currentX) * 0.055;
            currentY += (targetY - currentY) * 0.055;
          }

          root.rotation.y = dragRotY + currentX * 0.34;
          root.rotation.x = dragRotX - currentY * 0.26;
          root.position.y = pausedRef.current
            ? 0
            : Math.sin(elapsed * 0.8) * 0.05;

          renderer.render(scene, camera);
        };

        rafId = requestAnimationFrame(animate);

        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          resizeObserver.disconnect();
          container.removeEventListener("pointerdown", onPointerDown);
          container.removeEventListener("pointermove", onPointerMove);
          container.removeEventListener("pointerup", endDrag);
          container.removeEventListener("pointercancel", endDrag);
          container.style.cursor = "";
          document.removeEventListener("visibilitychange", onVisibilityChange);
          intersectionObserver.disconnect();
          for (const item of disposables) item.dispose();
          envTarget.dispose();
          scene.environment = null;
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
      role="group"
      aria-label="Interactive 3D wireframe binary globe with 0 and 1 digits. Drag to rotate."
      className="orbit-stage relative flex h-[320px] w-[320px] touch-pan-y items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] select-none sm:h-[380px] sm:w-[380px]"
    >
      {/* Soft ambient glow behind the 3D object */}
      <div aria-hidden="true" className="orbit-glow" />

      {fallbackMode ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="relative z-10 h-52 w-52"
          fill="none"
        >
          <defs>
            <radialGradient id="matrixCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
            <clipPath id="matrixClip">
              <circle cx="120" cy="120" r="64" />
            </clipPath>
          </defs>
          <circle cx="120" cy="120" r="86" fill="url(#matrixCore)" />
          <g
            clipPath="url(#matrixClip)"
            fill="var(--accent-2)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="13"
            fontWeight="600"
            textAnchor="middle"
            letterSpacing="2"
            opacity="0.85"
          >
            {FALLBACK_ROWS.map((row) => (
              <text key={row.y} x="120" y={row.y}>
                {row.text}
              </text>
            ))}
          </g>
          {/* Wireframe globe */}
          <g stroke="var(--accent)" fill="none">
            <circle cx="120" cy="120" r="64" strokeOpacity="0.6" />
            <ellipse cx="120" cy="120" rx="64" ry="22" strokeOpacity="0.35" />
            <ellipse cx="120" cy="120" rx="64" ry="44" strokeOpacity="0.3" />
            <ellipse cx="120" cy="120" rx="22" ry="64" strokeOpacity="0.35" />
            <ellipse cx="120" cy="120" rx="44" ry="64" strokeOpacity="0.3" />
          </g>
          <circle
            cx="120"
            cy="120"
            r="86"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.35"
          />
          <ellipse
            cx="120"
            cy="120"
            rx="112"
            ry="36"
            stroke="var(--accent)"
            strokeOpacity="0.5"
            transform="rotate(-22 120 120)"
          />
          <ellipse
            cx="120"
            cy="120"
            rx="104"
            ry="30"
            stroke="var(--accent-2)"
            strokeOpacity="0.55"
            transform="rotate(28 120 120)"
          />
        </svg>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="relative z-10 h-full w-full"
          />
          <span className="pointer-events-none absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/80 px-2.5 py-1 font-mono text-[10px] text-[var(--text-subtle)] backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
            />
            Drag to rotate
          </span>
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? "Resume 3D rotation" : "Pause 3D rotation"}
            aria-pressed={paused}
            title={paused ? "Resume rotation" : "Pause rotation"}
            className="focus-ring absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)]/80 text-[var(--text-muted)] backdrop-blur-sm transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {paused ? (
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
              </svg>
            )}
          </button>
        </>
      )}

      <span className="pointer-events-none absolute bottom-4 z-20 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/85 px-3 py-1 font-mono text-xs text-[var(--text-muted)] backdrop-blur-sm">
        React · RN · Angular
      </span>
      <div aria-hidden="true" className="orbit-scanlines" />
    </div>
  );
}
