"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export default function GlowCard({
  children,
  className,
  color = "var(--accent)",
}: GlowCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className={cn(
        "rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-xl",
        className,
      )}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              y: -4,
              borderColor: color,
              boxShadow: `0 14px 32px ${color}4D`,
              willChange: "transform, box-shadow, border-color",
            }
      }
      style={
        {
          backgroundColor: "var(--glass)",
          borderColor: "var(--glass-border)",
        } as CSSProperties
      }
    >
      {children}
    </motion.article>
  );
}
