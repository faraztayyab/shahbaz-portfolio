"use client";

import { gsap, registerGsap } from "@/lib/gsap";

type RevealOptions = {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  refreshPriority?: number;
  once?: boolean;
};

/**
 * Fade and rise elements when the section enters the viewport.
 * Pass refreshPriority in page order (lower = higher on the page).
 */
export function revealOnScroll(
  root: Element | null,
  selector: string,
  {
    y = 28,
    duration = 0.7,
    stagger = 0.08,
    start = "top 80%",
    refreshPriority = 0,
    once = true,
  }: RevealOptions = {}
) {
  if (!root) return;
  registerGsap();

  const targets = gsap.utils.toArray<HTMLElement>(
    root.querySelectorAll(selector)
  );
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
      clearProps: "opacity,transform",
      scrollTrigger: {
        trigger: root,
        start,
        once,
        refreshPriority,
      },
    }
  );
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
