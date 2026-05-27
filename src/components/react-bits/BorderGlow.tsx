"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

type BorderGlowProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  glowClassName?: string;
};

export default function BorderGlow({
  children,
  className = "",
  glowClassName = "from-gold/55 via-white/20 to-transparent",
  ...props
}: BorderGlowProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const mask = useMotionTemplate`radial-gradient(220px circle at ${mouseX}% ${mouseY}%, black, transparent 72%)`;

  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] ${className}`}
      onMouseMove={(event) => {
        if (shouldReduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
        mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
      }}
      {...props}
    >
      <motion.div
        aria-hidden
        className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${glowClassName}`}
        style={shouldReduceMotion ? undefined : { WebkitMaskImage: mask, maskImage: mask }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
