"use client";

import { registerGsap } from "@/lib/gsap";

registerGsap();

export function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
