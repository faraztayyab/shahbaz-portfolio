"use client";

import { useRef } from "react";
import {
  Cable,
  Gauge,
  GitBranch,
  MonitorSmartphone,
  Route,
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { useGSAP } from "@/lib/gsap";
import { prefersReducedMotion, revealOnScroll } from "@/lib/scroll-reveal";
import { cn } from "@/lib/utils";

const icons = {
  route: Route,
  structure: GitBranch,
  plug: Cable,
  gauge: Gauge,
} as const;

function WorkspaceVisual() {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative"
    >
      <div
        aria-hidden
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-electric/20 via-violet/10 to-transparent opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative overflow-hidden rounded-2xl border border-electric/20 bg-navy-surface/60 shadow-[0_0_50px_rgb(59_130_246_/0.12)]">
        {/* Placeholder workspace visual. Swap for a real photo later. */}
        <div className="relative aspect-[4/5] sm:aspect-[5/6] min-[900px]:aspect-[5/6] lg:aspect-[4/5] xl:min-h-[34rem]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgb(59_130_246_/0.28),transparent_45%),radial-gradient(ellipse_at_80%_70%,rgb(168_85_247_/0.3),transparent_50%),linear-gradient(160deg,#0b1020_0%,#070b16_55%,#10182a_100%)]" />

          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,130,246,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="absolute inset-x-[12%] top-[18%] bottom-[22%]">
            <div className="absolute inset-x-[8%] top-0 h-[58%] rounded-xl border border-electric/25 bg-navy-deep/80 shadow-[0_0_40px_rgb(139_92_246_/0.25)] backdrop-blur-sm">
              <div className="absolute inset-[8%] grid grid-cols-2 gap-2">
                <div className="rounded-md border border-cyan/20 bg-gradient-to-br from-electric/20 to-transparent" />
                <div className="rounded-md border border-violet/20 bg-gradient-to-br from-violet/25 to-transparent" />
                <div className="col-span-2 rounded-md border border-electric/15 bg-navy-surface/70 p-2">
                  <div className="mb-2 h-1.5 w-1/3 rounded-full bg-electric/40" />
                  <div className="space-y-1.5">
                    <div className="h-1 w-full rounded-full bg-white/10" />
                    <div className="h-1 w-4/5 rounded-full bg-white/10" />
                    <div className="h-1 w-2/3 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute right-[2%] top-[12%] h-[42%] w-[28%] rounded-lg border border-violet/30 bg-navy-deep/75 shadow-[0_0_30px_rgb(168_85_247_/0.2)]">
              <div className="absolute inset-[10%] rounded-md border border-purple/20 bg-gradient-to-b from-purple/20 to-transparent" />
            </div>

            <div className="absolute inset-x-[4%] bottom-0 h-[28%] rounded-2xl border border-white/10 bg-gradient-to-t from-navy-deep via-navy-surface/80 to-navy-surface/40 backdrop-blur-md">
              <div className="absolute top-3 left-4 flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg border border-electric/25 bg-electric/10 text-electric">
                  <MonitorSmartphone className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-medium text-foreground">{site.name}</p>
                  <p className="text-[0.65rem] text-text-muted">{site.title}</p>
                </div>
              </div>
              <div className="absolute right-4 bottom-3 rounded-full border border-electric/20 bg-navy-deep/60 px-2.5 py-1 text-[0.65rem] text-text-secondary">
                {site.location}
              </div>
            </div>
          </div>

          <div className="absolute top-4 right-4 rounded-full border border-white/10 bg-navy-deep/55 px-3 py-1 text-[0.65rem] tracking-wide text-text-muted uppercase backdrop-blur-sm">
            Workspace visual
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-cyan/25 bg-navy-deep/80 px-3 py-2 text-xs text-cyan shadow-[0_0_24px_rgb(34_211_238_/0.15)] backdrop-blur-md sm:block">
        Frontend + Backend
      </div>
      <div className="absolute -top-3 -right-2 hidden rounded-xl border border-violet/25 bg-navy-deep/80 px-3 py-2 text-xs text-violet shadow-[0_0_24px_rgb(139_92_246_/0.15)] backdrop-blur-md sm:block">
        Product-minded
      </div>
    </motion.div>
  );
}

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealOnScroll(root.current, "[data-about='item']", {
        y: 24,
        refreshPriority: 20,
      });
    },
    { scope: root }
  );

  return (
    <section
      id="about"
      ref={root}
      className="section-pad relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-32 right-0 size-[28rem] rounded-full bg-electric/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-0 size-[24rem] rounded-full bg-violet/10 blur-[120px]"
      />

      <div className="site-container relative z-10 grid items-center gap-12 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[900px]:gap-16 lg:gap-20 xl:gap-24">
        <div>
          <div data-about="item">
            <SectionHeading label={about.label} title={about.title} />
          </div>

          <div data-about="item" className="mt-7 space-y-5 lg:mt-8">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg lg:max-w-2xl lg:text-xl lg:leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-5">
            {about.principles.map((item) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.title}
                  data-about="item"
                  className={cn(
                    "rounded-2xl border border-electric/12 bg-navy-surface/35 p-5 transition-colors lg:p-6",
                    "hover:border-electric/30 hover:bg-navy-surface/55"
                  )}
                >
                  <span className="mb-4 flex size-10 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 text-electric">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-about="item" className="mx-auto w-full max-w-lg min-[900px]:max-w-none">
          <WorkspaceVisual />
        </div>
      </div>
    </section>
  );
}
