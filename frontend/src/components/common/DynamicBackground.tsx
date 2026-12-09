'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

export function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const count = Math.min(60, Math.max(24, Math.floor((width * height) / 24000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.5 + 1,
      accent: idx % 3 === 0 ? 'amber' : 'blue',
      phase: Math.random() * Math.PI * 2,
    }));

    let tick = 0;

    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current !== 'light';
      const primaryRgb = isDark ? '59, 130, 246' : '29, 78, 216';
      const secondaryRgb = isDark ? '245, 158, 11' : '217, 119, 6';

      // Subtle coordinate grid
      ctx.fillStyle = isDark
        ? 'rgba(148, 163, 184, 0.055)'
        : 'rgba(15, 23, 42, 0.055)';
      const step = 48;
      for (let gx = 0; gx < width; gx += step) {
        for (let gy = 0; gy < height; gy += step) {
          ctx.fillRect(gx, gy, 1.1, 1.1);
        }
      }

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxm = mx - n.x;
        const dym = my - n.y;
        const distM = Math.hypot(dxm, dym);
        if (distM > 1 && distM < 170) {
          const pull = (170 - distM) / 170;
          n.x += (dxm / distM) * pull * 0.28;
          n.y += (dym / distM) * pull * 0.28;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]!;
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 140) {
            const alpha = (1 - dist / 140) * (isDark ? 0.2 : 0.12);
            const rgb = n.accent === 'blue' ? primaryRgb : secondaryRgb;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();

            if ((i + j) % 10 === 0) {
              const t = (tick * 0.4 + (i % 4) * 0.25) % 1;
              ctx.fillStyle = `rgba(${primaryRgb}, ${alpha * 2.5})`;
              ctx.beginPath();
              ctx.arc(n.x + (m.x - n.x) * t, n.y + (m.y - n.y) * t, 1.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        const pulse = 0.65 + 0.35 * Math.sin(tick * 2 + n.phase);
        const rgb = n.accent === 'blue' ? primaryRgb : secondaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${(isDark ? 0.5 : 0.35) * pulse})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="aurora-orb-blue absolute -top-44 -left-36 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-3xl dark:bg-blue-500/15" />
      <div className="aurora-orb-amber absolute -bottom-44 -right-28 h-[480px] w-[480px] rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/10" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
