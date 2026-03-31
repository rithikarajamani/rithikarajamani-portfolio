"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TagProps {
  label: string;
  className?: string;
}

export default function Tag({ label, className }: TagProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      className={`inline-flex rounded-full border border-glass-border bg-surface-2 px-3 py-1 text-sm text-text-secondary ${className ?? ""}`}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              scale: 1.05,
              borderColor: "var(--accent)",
              boxShadow: "0 0 18px rgba(0, 255, 136, 0.28)",
              willChange: "transform, box-shadow, border-color",
            }
      }
    >
      {label}
    </motion.span>
  );
}
