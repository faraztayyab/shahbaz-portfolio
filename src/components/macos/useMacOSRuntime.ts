"use client";

import { useEffect, type RefObject } from "react";
import { initMacOS } from "./runtime/initMacOS";

export function useMacOSRuntime(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    return initMacOS(host);
  }, [ref]);
}
