"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { personal } from "@/data/portfolio";
import { fadeUp, sectionViewport, staggerContainer } from "@/lib/motion";
import SectionWrapper from "./ui/SectionWrapper";

interface HeroProps {
  id: string;
}

export default function Hero({ id }: HeroProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id={id} className="relative flex min-h-[72vh] items-center overflow-hidden pb-4">
      <motion.div
        className="relative z-10 w-full"
        variants={prefersReducedMotion ? {} : staggerContainer}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={sectionViewport}
      >
        <motion.p
          variants={prefersReducedMotion ? {} : fadeUp}
          className="font-display text-sm text-text-muted"
        >
          {"// React & Flutter Developer"}
          <span className="ml-1 inline-block h-4 w-2 translate-y-1 bg-accent align-middle animate-blink-cursor" />
        </motion.p>

        <motion.h1
          variants={prefersReducedMotion ? {} : fadeUp}
          transition={prefersReducedMotion ? undefined : { delay: 0.15 }}
          className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-tight"
        >
          {personal.name}
          <motion.span
            className="mt-2 block h-1 origin-left rounded bg-accent"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={prefersReducedMotion ? {} : { scaleX: 1 }}
            transition={prefersReducedMotion ? undefined : { delay: 0.35, duration: 0.5 }}
          />
        </motion.h1>

        <motion.p
          variants={prefersReducedMotion ? {} : fadeUp}
          transition={prefersReducedMotion ? undefined : { delay: 0.3 }}
          className="mt-5 max-w-2xl text-lg text-text-secondary"
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          variants={prefersReducedMotion ? {} : fadeUp}
          transition={prefersReducedMotion ? undefined : { delay: 0.45 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-medium text-bg"
            aria-label="View projects section"
          >
            View Projects
          </a>
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-accent px-6 py-3 font-medium text-accent"
            aria-label="Open resume link"
          >
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      <motion.pre
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden max-w-md rounded-xl border border-glass-border bg-surface/40 p-4 font-display text-xs text-text-muted lg:block"
        onMouseMove={(event) => {
          if (!prefersReducedMotion) {
            setMouse({ x: event.clientX, y: event.clientY });
          }
        }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `translate(${mouse.x * 0.005}px, ${mouse.y * 0.005}px)`,
                willChange: "transform",
              }
        }
      >
        {`const app = {
  stack: ["React", "Next.js", "Flutter"],
  architecture: "Clean",
  mission: "Build delightful products"
};`}
      </motion.pre>

      <div className="absolute right-4 top-24 rounded-full border border-accent/30 bg-surface px-4 py-2 text-xs text-text-secondary">
        <span className="mr-2 inline-flex h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
        Currently at Aaludra Technologies
      </div>
    </SectionWrapper>
  );
}
