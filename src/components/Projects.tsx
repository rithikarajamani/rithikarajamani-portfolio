"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import type { ProjectItem } from "@/types";
import SectionWrapper from "./ui/SectionWrapper";
import GlowCard from "./ui/GlowCard";
import Tag from "./ui/Tag";

interface ProjectsProps {
  id: string;
}

export default function Projects({ id }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id={id}>
      <h2 className="font-display text-3xl">Projects</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className="text-left"
            onClick={() => setSelectedProject(project)}
            aria-label={`View detailed project: ${project.title}`}
          >
            <GlowCard color={project.color} className="overflow-hidden p-0">
              <div className="h-[3px] w-full" style={{ backgroundColor: project.color }} />
              <div className="p-6">
                <h3 className="font-display text-2xl">{project.title}</h3>
                <p className="text-sm text-text-muted">{project.subtitle}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech) => (
                    <Tag key={tech} label={tech} />
                  ))}
                </div>

                <p className="mt-4 text-text-secondary">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.highlights.slice(0, 3).map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-surface-2 px-3 py-1 text-xs text-text-secondary"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm font-medium text-accent">Click for detailed view →</p>
              </div>
            </GlowCard>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={prefersReducedMotion ? {} : { opacity: 1 }}
            exit={prefersReducedMotion ? {} : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-glass-border bg-surface p-6"
              initial={prefersReducedMotion ? false : { y: 20, opacity: 0 }}
              animate={prefersReducedMotion ? {} : { y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? {} : { y: 20, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className="mb-5 h-1 w-full rounded-full"
                style={{ backgroundColor: selectedProject.color }}
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl">{selectedProject.title}</h3>
                  <p className="text-sm text-text-muted">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="rounded-md border border-glass-border px-3 py-1 text-sm text-text-secondary"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  Close
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <Tag key={tech} label={tech} />
                ))}
              </div>

              <p className="mt-5 leading-7 text-text-secondary">
                {selectedProject.detailedDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full bg-surface-2 px-3 py-1 text-xs text-text-secondary"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
