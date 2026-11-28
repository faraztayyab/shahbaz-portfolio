"use client";

import { useRef } from "react";
import { Briefcase, CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/scroll-reveal";

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();

      const tl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "opacity,transform" },
        scrollTrigger: {
          trigger: root.current,
          start: "top 80%",
          once: true,
          refreshPriority: 40,
        },
      });

      tl.fromTo(
        "[data-exp='heading']",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          "[data-exp='line']",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.8,
            transformOrigin: "top",
            clearProps: "transform",
          },
          "-=0.25"
        )
        .fromTo(
          "[data-exp='dot']",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            clearProps: "opacity,transform",
          },
          "-=0.45"
        )
        .fromTo(
          "[data-exp='card']",
          { opacity: 0, x: 28 },
          { opacity: 1, x: 0, duration: 0.7 },
          "-=0.25"
        )
        .fromTo(
          "[data-exp='item']",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 },
          "-=0.3"
        );
    },
    { scope: root }
  );

  return (
    <section
      id="experience"
      ref={root}
      className="section-pad relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 right-10 size-[26rem] rounded-full bg-violet/10 blur-[130px]"
      />

      <div className="site-container relative z-10">
        <div data-exp="heading" className="mb-12 max-w-3xl sm:mb-16 lg:mb-20">
          <SectionHeading label="Experience" title="Where I've worked" />
        </div>

        <div className="relative">
          {experience.map((entry) => (
            <div
              key={`${entry.company}-${entry.duration}`}
              className="grid gap-8 min-[900px]:grid-cols-[14rem_minmax(0,1fr)] min-[900px]:gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14"
            >
              <div className="relative hidden min-[900px]:block">
                <div
                  data-exp="line"
                  className="absolute top-3 bottom-3 left-[1.35rem] w-px origin-top bg-gradient-to-b from-electric via-violet/70 to-transparent"
                />
                <div
                  data-exp="dot"
                  className="absolute top-3 left-2.5 size-6 rounded-full border-2 border-electric bg-navy-deep shadow-[0_0_20px_rgb(59_130_246_/0.55)]"
                />
                <div className="pt-2 pl-12">
                  <p className="text-xs tracking-[0.16em] text-text-muted uppercase">
                    Duration
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-text-secondary lg:text-base">
                    {entry.duration}
                  </p>
                </div>
              </div>

              <article
                data-exp="card"
                className="relative overflow-hidden rounded-2xl border border-electric/15 bg-navy-surface/45 p-6 shadow-[0_0_50px_rgb(59_130_246_/0.08)] sm:p-8 lg:rounded-3xl lg:p-10 xl:p-12"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-electric/15 blur-3xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-20 left-10 size-40 rounded-full bg-violet/15 blur-3xl"
                />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl border border-electric/25 bg-electric/10 text-electric">
                      <Briefcase className="size-5" aria-hidden />
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2.15rem]">
                      {entry.company}
                    </h3>
                    <p className="mt-2 text-base text-electric sm:text-lg">
                      {entry.role}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-electric/20 bg-navy-deep/55 px-3 py-1.5 text-xs text-text-secondary min-[900px]:hidden">
                    <CalendarDays className="size-3.5 text-electric" aria-hidden />
                    {entry.duration}
                  </div>
                </div>

                <p
                  data-exp="item"
                  className="relative mt-6 max-w-3xl text-sm leading-relaxed text-text-secondary sm:mt-7 sm:text-base lg:max-w-4xl lg:text-lg lg:leading-relaxed"
                >
                  {entry.description}
                </p>

                <div className="relative mt-9 lg:mt-10">
                  <h4 className="mb-4 text-xs font-semibold tracking-[0.18em] text-text-muted uppercase">
                    Key responsibilities
                  </h4>
                  <ul className="space-y-3.5 lg:space-y-4">
                    {entry.highlights.map((item) => (
                      <li
                        key={item}
                        data-exp="item"
                        className="flex gap-3.5 text-sm leading-relaxed text-text-secondary before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-electric before:content-[''] sm:text-[0.95rem] lg:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-9 lg:mt-10">
                  <h4 className="mb-4 text-xs font-semibold tracking-[0.18em] text-text-muted uppercase">
                    Technologies
                  </h4>
                  <ul className="flex flex-wrap gap-2.5">
                    {entry.technologies.map((tech) => (
                      <li
                        key={tech}
                        data-exp="item"
                        className="rounded-full border border-electric/20 bg-navy-deep/55 px-3.5 py-1.5 text-xs text-text-secondary sm:text-sm"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
