"use client";

import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { ProjectPlaceholder } from "@/components/projects/ProjectPlaceholder";
import type { Project } from "@/types/project";

type FeaturedProjectProps = {
  project: Project;
};

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className="group"
    >
      <Link
        href={`/work/${project.slug}`}
        className="grid overflow-hidden rounded-2xl border border-electric/15 bg-navy-surface/45 shadow-[0_0_50px_rgb(59_130_246_/0.08)] transition-all duration-300 hover:border-electric/40 hover:shadow-[0_0_60px_rgb(59_130_246_/0.16)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:rounded-3xl"
      >
        <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:gap-10 lg:p-10 xl:p-12">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <Star className="size-3.5 fill-current" aria-hidden />
              Featured
            </div>

            <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              {project.name}
            </h3>
            <p className="mt-3 text-sm text-electric/90 sm:text-base">
              {project.tagline}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.description}
            </p>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-electric/20 bg-navy-deep/55 px-3.5 py-1.5 text-xs text-text-secondary sm:text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-electric sm:text-base">
              View case study
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden p-4 sm:p-6 lg:p-8 lg:pl-0">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-8 size-56 rounded-full bg-electric/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-8 size-48 rounded-full bg-violet/20 blur-3xl"
          />
          <div className="relative h-full min-h-[18rem] overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.015] sm:min-h-[22rem] lg:min-h-full lg:rounded-2xl">
            <ProjectPlaceholder project={project} featured />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
