"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import type { PointerEvent } from "react";

/**
 * A product jar that turns toward the pointer in 3D, with a moving specular
 * highlight masked to the jar's own silhouette.
 */
export function TiltJar({
  src,
  alt,
  width,
  height,
  sizes,
  preload = false,
  maxTilt = 14,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  preload?: boolean;
  maxTilt?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 120, damping: 16, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt * 0.6, -maxTilt * 0.6]), spring);
  const glareX = useTransform(px, [0, 1], ["-30%", "70%"]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const mask = { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" };

  return (
    <div className={`[perspective:1100px] ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative will-change-transform">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} preload={preload} className="h-auto w-full" />
        {/* Shading so the evenly-lit studio photos sit in a darker scene */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            ...mask,
            background:
              "linear-gradient(98deg, rgba(2,6,30,0.5) 0%, rgba(2,6,30,0.1) 35%, transparent 60%, rgba(2,6,30,0.35) 100%), linear-gradient(to bottom, transparent 55%, rgba(2,6,30,0.4) 100%)",
          }}
        />
        {/* Glass glare follows the pointer */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={mask}>
          <motion.div
            style={{ x: glareX }}
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </div>
      </motion.div>
    </div>
  );
}
