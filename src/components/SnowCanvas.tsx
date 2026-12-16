import React, { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  enabled: boolean;
  darkMode: boolean;
  paused?: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  depth: number; // 0.35 (far) to 1.0 (near)
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  kind: 'crystal' | 'soft';
  variant: number;
}

function createCrystalSprite(size: number, darkMode: boolean, variant: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const px = Math.ceil(size * 2.4);
  canvas.width = px;
  canvas.height = px;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const cx = px / 2;
  const cy = px / 2;
  const r = size;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Crisp luminous frost in dark mode, visible cool ice-crystal in light mode
  const strokeColor = darkMode ? 'rgba(236, 252, 255, 0.95)' : 'rgba(56, 140, 195, 0.72)';
  const innerGlow = darkMode ? 'rgba(186, 230, 253, 0.45)' : 'rgba(255, 255, 255, 0.95)';

  ctx.shadowColor = innerGlow;
  ctx.shadowBlur = darkMode ? 5 : 3;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(1, size * 0.095);

  // 6-fold hexagonal crystal arms with dendritic branches
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);

    // Main arm
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.stroke();

    // Primary pair of branches
    const b1 = r * (variant === 0 ? 0.46 : 0.42);
    const l1 = r * (variant === 0 ? 0.36 : 0.32);
    ctx.beginPath();
    ctx.moveTo(0, -b1);
    ctx.lineTo(-l1 * 0.72, -b1 - l1 * 0.62);
    ctx.moveTo(0, -b1);
    ctx.lineTo(l1 * 0.72, -b1 - l1 * 0.62);
    ctx.stroke();

    // Secondary tip branches
    const b2 = r * 0.74;
    const l2 = r * 0.24;
    ctx.beginPath();
    ctx.moveTo(0, -b2);
    ctx.lineTo(-l2 * 0.68, -b2 - l2 * 0.64);
    ctx.moveTo(0, -b2);
    ctx.lineTo(l2 * 0.68, -b2 - l2 * 0.64);
    ctx.stroke();

    ctx.restore();
  }

  // Delicate hexagonal core ring
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const hx = Math.cos(a) * r * 0.24;
    const hy = Math.sin(a) * r * 0.24;
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.closePath();
  ctx.fillStyle = darkMode ? 'rgba(240, 249, 255, 0.55)' : 'rgba(255, 255, 255, 0.85)';
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  return canvas;
}

function createSoftFlakeSprite(size: number, darkMode: boolean): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const px = Math.ceil(size * 2.6);
  canvas.width = px;
  canvas.height = px;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const cx = px / 2;
  const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, size);
  if (darkMode) {
    grad.addColorStop(0, 'rgba(248, 252, 255, 0.92)');
    grad.addColorStop(0.5, 'rgba(207, 244, 254, 0.45)');
    grad.addColorStop(1, 'rgba(207, 244, 254, 0)');
  } else {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.55, 'rgba(125, 196, 232, 0.42)');
    grad.addColorStop(1, 'rgba(125, 196, 232, 0)');
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cx, size, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
}

export const SnowCanvas: React.FC<SnowCanvasProps> = ({
  enabled,
  darkMode,
  paused = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedPropRef = useRef(paused);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pausedPropRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    if (!enabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const applySize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const resize = () => {
      // Ignore small mobile browser URL-bar height-only changes during scroll
      if (Math.abs(window.innerWidth - width) < 4 && Math.abs(window.innerHeight - height) < 120) {
        return;
      }
      applySize();
    };

    applySize();
    window.addEventListener('resize', resize);

    // Pre-render high-quality offscreen sprites for crisp 60fps hexagonal crystals & soft flakes
    const crystalSprites = [
      createCrystalSprite(12, darkMode, 0),
      createCrystalSprite(15, darkMode, 1),
    ];
    const softSprite = createSoftFlakeSprite(10, darkMode);

    const flakeCount = width < 640 ? 52 : 76;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, idx) => {
      const layer = idx % 3; // 0 = far, 1 = mid, 2 = near
      const depth = layer === 0 ? 0.42 : layer === 1 ? 0.72 : 1.0;
      const isCrystal = idx % 5 === 0 || (layer === 2 && idx % 3 === 0);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isCrystal
          ? (5.5 + Math.random() * 6.5) * depth
          : (2.2 + Math.random() * 4.4) * depth,
        depth,
        speedY: (0.28 + Math.random() * 0.55) * depth,
        driftAmp: (0.25 + Math.random() * 0.55) * depth,
        driftFreq: 0.0007 + Math.random() * 0.001,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        opacity: (0.34 + Math.random() * 0.48) * (0.65 + depth * 0.35),
        kind: isCrystal ? 'crystal' : 'soft',
        variant: idx % 2,
      };
    });

    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollBreezeX = 0;
    let scrollBreezeY = 0;

    const shouldPause = () => document.hidden || pausedPropRef.current;

    const onScroll = () => {
      if (shouldPause()) return;
      const currY = window.scrollY;
      const dy = currY - lastScrollY;
      lastScrollY = currY;
      // Gentle damped breeze when scrolling
      scrollBreezeX = Math.max(-2.4, Math.min(2.4, scrollBreezeX + dy * 0.012));
      scrollBreezeY = Math.max(-1.6, Math.min(2.2, scrollBreezeY - dy * 0.015));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (shouldPause()) return;
      // Soft directional puff relative to tap side of viewport
      const side = e.clientX < width / 2 ? 1 : -1;
      scrollBreezeX = Math.max(-2.2, Math.min(2.2, scrollBreezeX + side * 0.65));
    };

    const render = (now: number) => {
      if (shouldPause()) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(render);

      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      // Smoothly decay interactive breeze impulses
      scrollBreezeX *= Math.pow(0.94, dt);
      scrollBreezeY *= Math.pow(0.92, dt);

      ctx.clearRect(0, 0, width, height);

      // Gentle ambient breeze across the whole viewport
      const globalWind = Math.sin(now * 0.00028) * 0.42 + Math.sin(now * 0.00013) * 0.24;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const localSway = Math.sin(now * f.driftFreq + f.phase) * f.driftAmp;

        f.y += (f.speedY + scrollBreezeY * f.depth * 0.35) * dt;
        f.x += ((globalWind + scrollBreezeX) * f.depth + localSway * 0.45) * dt;
        f.rotation += (f.rotationSpeed + scrollBreezeX * 0.004) * dt;

        // Seamless wrapping
        if (f.y > height + 24) {
          f.y = -24;
          f.x = Math.random() * width;
        } else if (f.y < -28) {
          f.y = height + 20;
        }
        if (f.x > width + 24) f.x = -24;
        if (f.x < -24) f.x = width + 24;

        ctx.save();
        // Subtle crystalline twinkle in dark mode for near crystals
        const twinkle =
          darkMode && f.kind === 'crystal'
            ? 0.85 + 0.15 * Math.sin(now * 0.003 + f.phase * 2)
            : 1;
        ctx.globalAlpha = Math.min(1, f.opacity * twinkle);

        if (f.kind === 'crystal') {
          const sprite = crystalSprites[f.variant];
          const drawSize = f.radius * 2.4;
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        } else {
          const drawSize = f.radius * 2.5;
          ctx.drawImage(softSprite, f.x - drawSize / 2, f.y - drawSize / 2, drawSize, drawSize);
        }

        ctx.restore();
      }
    };

    const syncLoop = () => {
      if (shouldPause()) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    syncLoopRef.current = syncLoop;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', syncLoop);

    syncLoop();

    return () => {
      syncLoopRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', syncLoop);
    };
  }, [enabled, darkMode]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-snow-paused={paused ? 'true' : 'false'}
      className="fixed inset-0 z-0 pointer-events-none select-none will-change-transform"
    />
  );
};
