"use client";

import { useMacOS } from "@/components/macos/MacOSContext";

export function GridOverlay() {
  const { gridVisible } = useMacOS();

  return (
    <div
      className={`gridov${gridVisible ? " on" : ""}`}
      id="gridov"
      aria-hidden="true"
    >
      <div className="wrap">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
      <b id="gridLabel">12 col · 20px gutter</b>
    </div>
  );
}