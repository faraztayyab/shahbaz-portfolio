"use client";

import { MacOSMarkup } from "./MacOSMarkup";
import { MacOSProvider } from "./MacOSContext";

export function MacOSPortfolio() {
  return (
    <MacOSProvider>
      <div id="macos-portfolio">
        <MacOSMarkup />
      </div>
    </MacOSProvider>
  );
}