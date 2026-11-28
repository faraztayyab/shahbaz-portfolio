import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

const accentMap = {
  blue: "from-electric/30 via-electric/10 to-transparent",
  violet: "from-violet/30 via-violet/10 to-transparent",
  cyan: "from-cyan/30 via-cyan/10 to-transparent",
  purple: "from-purple/30 via-purple/10 to-transparent",
} as const;

type ProjectPlaceholderProps = {
  project: Pick<
    Project,
    "name" | "tagline" | "accent" | "technologies" | "screenshot"
  >;
  className?: string;
  featured?: boolean;
};

export function ProjectPlaceholder({
  project,
  className,
  featured = false,
}: ProjectPlaceholderProps) {
  const accent = accentMap[project.accent ?? "blue"];

  if (project.screenshot) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-electric/15 bg-navy-deep",
          featured ? "min-h-[18rem] sm:min-h-[22rem] lg:min-h-[26rem]" : "min-h-[11rem] sm:min-h-[13rem]",
          className
        )}
      >
        <Image
          src={project.screenshot}
          alt={`${project.name} screenshot`}
          fill
          className="object-cover object-top"
          sizes={
            featured
              ? "(max-width: 900px) 100vw, 55vw"
              : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          }
          priority={featured}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-electric/15 bg-navy-surface/80",
        featured
          ? "min-h-[18rem] p-6 sm:min-h-[22rem] sm:p-8 lg:min-h-[26rem] lg:p-9"
          : "min-h-[11rem] p-5 sm:min-h-[13rem] sm:p-6",
        className
      )}
      aria-label={`${project.name} screenshot placeholder`}
    >
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br", accent)}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <p className="text-[0.65rem] tracking-[0.18em] text-text-muted uppercase">
            Screenshot placeholder
          </p>
          <p
            className={cn(
              "mt-2 font-semibold text-foreground",
              featured ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            {project.name}
          </p>
          <p
            className={cn(
              "mt-1 text-text-secondary",
              featured ? "max-w-md text-sm sm:text-base" : "max-w-xs text-sm"
            )}
          >
            {project.tagline}
          </p>
        </div>
        <span className="rounded-full border border-electric/25 bg-navy-deep/50 px-2.5 py-1 text-[0.65rem] text-text-secondary">
          Replace later
        </span>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, featured ? 5 : 3).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/10 bg-navy-deep/55 px-2.5 py-1 text-[0.7rem] text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      {featured ? (
        <div
          aria-hidden
          className="relative z-10 mt-8 grid flex-1 grid-cols-12 gap-3 opacity-80"
        >
          <div className="col-span-3 hidden rounded-lg border border-white/10 bg-navy-deep/50 sm:block" />
          <div className="col-span-12 grid grid-rows-[auto_1fr] gap-3 sm:col-span-9">
            <div className="h-10 rounded-lg border border-white/10 bg-navy-deep/45" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="min-h-[4.5rem] rounded-lg border border-white/10 bg-navy-deep/40 sm:min-h-[5.5rem] lg:min-h-[6.5rem]"
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
