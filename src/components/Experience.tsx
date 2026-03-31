"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { sectionViewport, slideInLeft } from "@/lib/motion";
import SectionWrapper from "./ui/SectionWrapper";
import Tag from "./ui/Tag";

interface ExperienceProps {
  id: string;
}

export default function Experience({ id }: ExperienceProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id={id}>
      <h2 className="font-display text-3xl">Experience</h2>
      <div className="relative mt-10 space-y-8 pl-8">
        <div className="absolute left-2 top-0 h-full w-0.5 bg-gradient-to-b from-accent to-accent-2" />
        {experiences.map((item) => (
          <motion.article
            key={item.id}
            className="relative rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-xl"
            variants={prefersReducedMotion ? {} : slideInLeft}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={sectionViewport}
          >
            <span className="absolute -left-[2.1rem] top-7 h-3 w-3 rounded-full bg-accent shadow-[0_0_14px_rgba(0,255,136,0.8)]" />
            <h3 className="font-display text-2xl">{item.company}</h3>
            <p className="mt-1 text-accent">{item.role}</p>
            <p className="text-sm text-text-muted">{item.period}</p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-text-secondary">
              {item.focus.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {item.projects.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {item.projects.map((project) => (
                  <Tag key={project} label={project} />
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
