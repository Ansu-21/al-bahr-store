"use client";

import { useEffect, useRef } from "react";

type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; hue: number; depth: number; phase: number };

/**
 * Sparse, slow-drifting spice motes lit by the hero's key light.
 * Canvas 2D, capped particle count, paused when off-screen or for reduced motion.
 */
export function SpiceParticles({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let motes: Mote[] = [];

    const seed = () => {
      const count = Math.round(Math.min(70, (w * h) / 22000) * density);
      motes = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.4 + depth * 1.9,
          vx: (Math.random() - 0.3) * 0.12 * (0.4 + depth),
          vy: -(0.05 + Math.random() * 0.18) * (0.4 + depth),
          a: 0.15 + depth * 0.55,
          hue: Math.random() < 0.22 ? 12 : 38 + Math.random() * 10, // mostly gold, a few chilli-red
          depth,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        if (!reduce) {
          m.x += m.vx + Math.sin(t / 2600 + m.phase) * 0.06;
          m.y += m.vy;
          if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
          if (m.x > w + 10) m.x = -10;
          if (m.x < -10) m.x = w + 10;
        }
        // Brighter near the key light (upper right) to read as backlit dust.
        const lit = 0.55 + 0.45 * Math.max(0, 1 - Math.hypot(m.x / w - 0.68, m.y / h - 0.35) * 1.6);
        const flicker = 0.85 + 0.15 * Math.sin(t / 900 + m.phase);
        const alpha = m.a * lit * flicker;
        const sat = m.hue < 20 ? 70 : 55;
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3);
        g.addColorStop(0, `hsla(${m.hue} ${sat}% 72% / ${alpha})`);
        g.addColorStop(1, `hsla(${m.hue} ${sat}% 50% / 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(draw);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [density]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
