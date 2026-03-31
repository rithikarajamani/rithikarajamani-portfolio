"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { fadeUp, staggerContainer } from "@/lib/motion";
import SectionWrapper from "./ui/SectionWrapper";
import Tag from "./ui/Tag";

interface SkillsProps {
  id: string;
}

export default function Skills({ id }: SkillsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id={id}>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl">Skills & Technologies</h2>
        <p className="mt-2 text-sm text-text-muted">
          Core stack, architecture practices, and tools I use in production.
        </p>
      </motion.div>
      <motion.div
        className="mt-6 grid gap-4 md:grid-cols-2"
        variants={prefersReducedMotion ? {} : staggerContainer}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
      >
        {skills.map((group) => (
          <motion.div
            key={group.category}
            variants={prefersReducedMotion ? {} : fadeUp}
            whileHover={
              prefersReducedMotion
                ? {}
                : {
                    y: -4,
                    boxShadow: "0 10px 30px rgba(0, 255, 136, 0.15)",
                    borderColor: "var(--accent)",
                    willChange: "transform, box-shadow",
                  }
            }
            className="relative overflow-hidden rounded-xl border border-glass-border bg-glass p-4 backdrop-blur-xl"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.08, 1] }}
              transition={prefersReducedMotion ? undefined : { repeat: Infinity, duration: 3.2 }}
            />
            <p className="mb-3 font-display text-sm uppercase tracking-wider text-accent">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item} label={item} />
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
