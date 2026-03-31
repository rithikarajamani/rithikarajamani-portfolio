"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function AnimatedText({
  text,
  className,
  delay = 0,
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.p
      className={className}
      variants={prefersReducedMotion ? {} : fadeUp}
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion ? undefined : "visible"}
      transition={prefersReducedMotion ? undefined : { delay }}
    >
      {text}
    </motion.p>
  );
}
