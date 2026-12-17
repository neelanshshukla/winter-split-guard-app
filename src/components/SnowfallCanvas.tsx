import React, { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  icyTint: boolean;
}

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  const depth = Math.random(); // 0 = far/small/slow, 1 = near/larger/slightly faster
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -8,
    radius: 0.9 + depth * 2.3,
    speedY: 12 + depth * 24, // px per second — very gentle
    driftAmp: 6 + depth * 12,
    driftFreq: 0.35 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.14 + depth * 0.38,
    icyTint: Math.random() > 0.55,
  };
}

export const SnowfallCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const setupSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(
        90,
        Math.max(36, Math.floor((width * height) / 18000))
      );

      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < targetCount) {
        const needed = targetCount - flakes.length;
        for (let i = 0; i < needed; i++) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsedSec = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          f.y += f.speedY * dt;
          if (f.y - f.radius > height) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }
        }

        const swayX =
          f.x + Math.sin(elapsedSec * f.driftFreq + f.phase) * f.driftAmp;
        const wrappedX = ((swayX % width) + width) % width;

        ctx.beginPath();
        ctx.arc(wrappedX, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.icyTint
          ? `rgba(248, 249, 250, ${f.opacity})`
          : `rgba(241, 245, 243, ${f.opacity})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(drawFrame);
    };

    setupSize();
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(drawFrame);

    window.addEventListener('resize', setupSize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setupSize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ pointerEvents: 'none', zIndex: 0 }}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
