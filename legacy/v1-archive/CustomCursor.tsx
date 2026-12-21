"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CustomCursor() {
  const { prefersReducedMotion } = useTheme();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!isFine) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='tab'], [role='button'], input, textarea"
      );
      setHovered(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    >
      {/* Subtle trailing luminous ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? (hovered ? 0.9 : 0.42) : 0,
          scale: hovered ? 1.65 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[var(--accent)]"
      />
      {/* Precise center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 0.9 : 0,
          scale: hovered ? 0.55 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-ice)]"
      />
    </div>
  );
}
