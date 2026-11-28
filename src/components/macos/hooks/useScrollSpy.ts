"use client";

import { useEffect } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";

export function useScrollSpy() {
  const { setCurrentSection } = useMacOS();

  useEffect(() => {
    const sections = document.querySelectorAll("[data-sec]");
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const sec = (en.target as HTMLElement).dataset.sec;
          if (sec) setCurrentSection(sec);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setCurrentSection]);
}