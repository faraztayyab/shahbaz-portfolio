"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProjectPlaceholder } from "@/components/projects/ProjectPlaceholder";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className={cn("group h-full", className)}
    >
      <Link
        href={`/work/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-electric/12 bg-navy-surface/40 shadow-[0_0_0_1px_rgb(59_130_246_/0.04)] transition-all duration-300 hover:border-electric/35 hover:shadow-[0_0_40px_rgb(59_130_246_/0.12)] lg:rounded-3xl"
      >
        <div className="relative overflow-hidden p-4 pb-0 sm:p-5 sm:pb-0">
          <div className="overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.03] lg:rounded-2xl">
            <ProjectPlaceholder project={project} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 p-5 pt-5 sm:gap-4 sm:p-6 sm:pt-5 lg:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-[1.35rem]">
                {project.name}
              </h3>
              {project.shortName ? (
                <p className="mt-1 text-xs text-text-muted sm:text-sm">
                  {project.shortName}
                </p>
              ) : null}
            </div>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-electric/20 bg-electric/10 text-electric transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem] sm:leading-relaxed">
            {project.description}
          </p>

          <ul className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.technologies.slice(0, 3).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-electric/15 bg-navy-deep/50 px-3 py-1.5 text-[0.7rem] text-text-secondary sm:text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.article>
  );
}
