import { Suspense } from "react";
import { MacOSPortfolio } from "@/components/macos/MacOSPortfolio";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <MacOSPortfolio />
    </Suspense>
  );
}
