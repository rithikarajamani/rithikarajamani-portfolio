"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, sectionViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export default function SectionWrapper({
  id,
  className,
  children,
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = prefersReducedMotion ? {} : fadeUp;

  return (
    <motion.section
      id={id}
      className={cn("mx-auto max-w-6xl px-4 py-10 md:py-12", className)}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      variants={variants}
      viewport={sectionViewport}
    >
      {children}
    </motion.section>
  );
}
