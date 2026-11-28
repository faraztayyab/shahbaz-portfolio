"use client";

import { useRef } from "react";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProject, getGridProjects } from "@/data/projects";
import { useGSAP } from "@/lib/gsap";
import { prefersReducedMotion, revealOnScroll } from "@/lib/scroll-reveal";

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const featured = getFeaturedProject();
  const gridProjects = getGridProjects();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealOnScroll(root.current, "[data-projects='item']", {
        refreshPriority: 10,
      });
    },
    { scope: root }
  );

  return (
    <section
      id="work"
      ref={root}
      className="section-pad relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[140px]"
      />

      <div className="site-container relative z-10">
        <div
          data-projects="item"
          className="mb-12 flex flex-col gap-4 sm:mb-14 lg:mb-16 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading
            label="Featured Work"
            title="Projects I've built"
            description="Production apps I've shipped, including SaaS platforms and custom business products."
          />
        </div>

        <div data-projects="item" className="mb-8 sm:mb-10 lg:mb-12">
          <FeaturedProject project={featured} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3 xl:gap-8">
          {gridProjects.map((project) => (
            <div key={project.slug} data-projects="item">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
