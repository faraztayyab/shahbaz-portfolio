"use client";

import { useRef } from "react";
import { MacOSMarkup } from "./MacOSMarkup";
import { useMacOSRuntime } from "./useMacOSRuntime";

export function MacOSPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMacOSRuntime(rootRef);

  return (
    <div ref={rootRef} id="macos-portfolio">
      <MacOSMarkup />
    </div>
  );
}
