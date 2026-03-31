"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/utils";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const ids = useMemo(() => links.map((item) => item.id), []);
  const activeId = useScrollSpy(ids, 140);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrolled(top > 60);
      setProgress(Math.min((top / height) * 100, 100));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[60] h-0.5 bg-accent"
        style={{ width: `${progress}%` }}
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all",
          scrolled && "border-glass-border bg-bg/70 backdrop-blur-md",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#home" className="flex items-center gap-2" aria-label="Go to Home">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent/10 font-display text-sm text-accent">
              RR
            </span>
            <span className="font-display text-sm text-text-primary sm:text-base">
              Rithika Rajamani
            </span>
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {links.map((link) => {
              const active = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={cn(
                      "relative text-sm text-text-secondary transition hover:text-text-primary",
                      active && "text-accent",
                    )}
                    aria-label={`Go to ${link.label}`}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all",
                        active ? "w-full" : "w-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="inline-flex rounded-md border border-glass-border p-2 text-text-primary md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
              animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -10 }}
              className="border-t border-glass-border bg-surface px-4 py-4 md:hidden"
            >
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={cn(
                      "rounded-md px-2 py-2 text-sm text-text-secondary",
                      activeId === link.id && "text-accent",
                    )}
                    onClick={() => setMenuOpen(false)}
                    aria-label={`Go to ${link.label}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
