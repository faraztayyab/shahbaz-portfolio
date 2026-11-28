"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Code2,
  Layers3,
  Link2,
  MessageCircle,
} from "lucide-react";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/data/site";
import { prefersReducedMotion } from "@/lib/scroll-reveal";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative size-[min(70%,18rem)]">
        <div className="absolute inset-0 animate-pulse rounded-full bg-violet/20 blur-3xl" />
        <div className="absolute inset-[18%] rotate-12 rounded-3xl border border-electric/25 bg-electric/10 shadow-[0_0_70px_rgb(59_130_246_/0.3)]" />
      </div>
    </div>
  ),
});

const icons = {
  layers: Layers3,
  code: Code2,
  link: Link2,
  chart: BarChart3,
} as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "opacity,transform" },
      });

      tl.fromTo(
        "[data-hero='badge']",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          "[data-hero='headline']",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.25"
        )
        .fromTo(
          "[data-hero='description']",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero='cta']",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.09 },
          "-=0.35"
        )
        .fromTo(
          "[data-hero='capability']",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 },
          "-=0.25"
        )
        .fromTo(
          "[data-hero='scene']",
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 1.15, ease: "power2.out" },
          "-=0.95"
        )
        .fromTo(
          "[data-hero='scroll']",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.35"
        );

      gsap.to("[data-hero='scene']", {
        y: 70,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          refreshPriority: 0,
        },
      });

      gsap.to("[data-hero='scroll']", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=180",
          scrub: true,
          refreshPriority: 1,
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-svh flex-col overflow-x-clip pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dot-grid opacity-[0.4]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-16 left-0 size-[28rem] -translate-x-1/4 rounded-full bg-electric/20 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 size-[30rem] translate-x-[20%] rounded-full bg-violet/25 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-10 size-[22rem] rounded-full bg-cyan/10 blur-[120px]"
      />

      <div className="site-container relative z-10 grid w-full flex-1 items-center gap-10 py-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[900px]:gap-8 lg:gap-12 lg:py-12 xl:gap-16">
        <div className="relative z-20 flex flex-col items-start">
          <div
            data-hero="badge"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-sm text-emerald-300 shadow-[0_0_24px_rgb(52_211_153_/0.12)] sm:mb-8"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {hero.availability}
          </div>

          <h1
            data-hero="headline"
            className="max-w-[12ch] text-[2.75rem] font-semibold tracking-[-0.035em] text-balance text-foreground sm:max-w-xl sm:text-5xl sm:leading-[1.04] lg:max-w-[11ch] lg:text-[4rem] lg:leading-[1.02] xl:text-[4.5rem]"
          >
            {hero.headlineBefore}
            <span className="text-gradient-accent">{hero.headlineAccent}</span>
            {hero.headlineAfter}
          </h1>

          <p
            data-hero="description"
            className="mt-6 max-w-md text-[1.05rem] leading-[1.7] text-text-secondary sm:mt-7 sm:max-w-lg sm:text-lg sm:leading-[1.75] lg:max-w-xl lg:text-xl lg:leading-[1.7]"
          >
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:mt-10">
            <a
              data-hero="cta"
              href={hero.primaryCta.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-sm font-semibold text-white sm:px-8 sm:py-4 sm:text-base",
                "shadow-[0_0_40px_rgb(59_130_246_/0.45)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
              )}
            >
              {hero.primaryCta.label}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              data-hero="cta"
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-electric/35 bg-navy-surface/50 px-7 py-3.5 text-sm font-semibold text-foreground shadow-[inset_0_1px_0_rgb(255_255_255_/0.04)] transition-all hover:border-electric/60 hover:bg-electric/12 hover:shadow-[0_0_28px_rgb(59_130_246_/0.18)] sm:px-8 sm:py-4 sm:text-base"
            >
              <MessageCircle className="size-4" aria-hidden />
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-11 grid w-full grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-4">
            {hero.capabilities.map((item) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.label}
                  data-hero="capability"
                  className="group flex items-center gap-3.5 rounded-2xl border border-electric/15 bg-navy-surface/40 px-4 py-4 text-sm text-text-secondary shadow-[0_0_0_1px_rgb(59_130_246_/0.03)] backdrop-blur-md transition-colors hover:border-electric/30 hover:bg-navy-surface/60 sm:px-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-electric/10 text-electric shadow-[0_0_20px_rgb(59_130_246_/0.15)] transition-shadow group-hover:shadow-[0_0_28px_rgb(59_130_246_/0.28)]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-medium leading-snug text-foreground/90 sm:text-[0.95rem]">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          data-hero="scene"
          className="relative mx-auto aspect-square w-full max-w-[26rem] min-w-0 overflow-visible min-[900px]:max-w-none min-[900px]:min-h-[30rem] min-[900px]:justify-self-stretch sm:max-w-[30rem] lg:min-h-[34rem] xl:min-h-[38rem]"
        >
          {/* Canvas larger than the layout cell so orbital rings are not hard-clipped */}
          <div className="absolute top-1/2 left-1/2 h-[122%] w-[122%] -translate-x-1/2 -translate-y-1/2 sm:h-[124%] sm:w-[124%] lg:h-[126%] lg:w-[126%]">
            <HeroScene />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex w-full justify-center pb-8">
        <a
          data-hero="scroll"
          href="#work"
          className="flex flex-col items-center gap-2.5 text-[0.7rem] tracking-[0.2em] text-text-muted uppercase transition-colors hover:text-text-secondary"
        >
          <span className="flex size-9 items-center justify-center rounded-full border border-electric/30 bg-navy-surface/40 shadow-[0_0_20px_rgb(59_130_246_/0.15)]">
            <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}
