"use client";

import { useEffect, useRef } from "react";
import { useChromeEffects } from "./hooks/useChromeEffects";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useSectionReveal } from "./hooks/useSectionReveal";
import { useMacOS } from "./MacOSContext";

export function MacOSChrome() {
  useChromeEffects();
  useScrollSpy();
  useSectionReveal();

  const { notify } = useMacOS();
  const tipSent = useRef(false);

  useEffect(() => {
    if (tipSent.current) return;
    tipSent.current = true;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const t = setTimeout(
      () =>
        notify(
          "Shahbaz",
          fine
            ? "Psst. The widgets on the desktop are draggable. Try throwing one."
            : "Psst. Scroll down to the Playground and change how this site looks.",
        ),
      4500,
    );
    return () => clearTimeout(t);
  }, [notify]);

  return null;
}