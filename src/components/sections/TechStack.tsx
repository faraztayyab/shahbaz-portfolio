"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  techCategories,
  technologies,
  type TechCategory,
} from "@/data/technologies";
import { useGSAP } from "@/lib/gsap";
import { prefersReducedMotion, revealOnScroll } from "@/lib/scroll-reveal";
import { cn } from "@/lib/utils";

type ActiveCategory = TechCategory | "all";

export function TechStack() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<ActiveCategory>("all");

  const visible = useMemo(() => {
    if (active === "all") return technologies;
    return technologies.filter((tech) => tech.category === active);
  }, [active]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealOnScroll(root.current, "[data-tech='intro']", {
        y: 22,
        duration: 0.65,
        refreshPriority: 30,
      });
    },
    { scope: root }
  );

  return (
    <section
      id="tech"
      ref={root}
      className="section-pad relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 left-1/3 size-[30rem] -translate-x-1/2 rounded-full bg-cyan/10 blur-[140px]"
      />

      <div className="site-container relative z-10">
        <div data-tech="intro" className="mb-10 sm:mb-12 lg:mb-14">
          <SectionHeading
            label="Tech Stack"
            title="Tools and technologies"
            description="Languages, frameworks, and tools I use to build and ship production software."
          />
        </div>

        <LayoutGroup id="tech-tabs">
          <div
            data-tech="intro"
            role="tablist"
            aria-label="Technology categories"
            className="mb-8 flex flex-wrap gap-2.5 sm:mb-10 lg:gap-3"
          >
            {techCategories.map((category) => {
              const isActive = active === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(category.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-5 sm:text-[0.95rem]",
                    isActive
                      ? "text-foreground"
                      : "text-text-secondary hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tech-tab-active"
                      className="absolute inset-0 rounded-full border border-electric/35 bg-electric/15 shadow-[0_0_24px_rgb(59_130_246_/0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((tech) => (
              <motion.article
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.22 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-electric/12 bg-navy-surface/40 p-5 transition-colors hover:border-electric/35 hover:bg-navy-surface/65 hover:shadow-[0_0_36px_rgb(59_130_246_/0.12)] sm:p-6 lg:rounded-3xl"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-8 -right-8 size-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: tech.accent }}
                />

                <div
                  className="relative mb-5 flex size-12 items-center justify-center rounded-xl border border-white/10 bg-navy-deep/70 text-sm font-semibold tracking-wide sm:size-14 sm:text-base"
                  style={{
                    color: tech.accent,
                    boxShadow: `inset 0 0 0 1px ${tech.accent}33`,
                  }}
                >
                  {tech.mark}
                </div>

                <h3 className="relative text-sm font-semibold text-foreground sm:text-base lg:text-lg">
                  {tech.name}
                </h3>
                <p className="relative mt-1.5 text-[0.7rem] tracking-wide text-text-muted uppercase">
                  {tech.category === "tools" ? "Tools" : tech.category}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
