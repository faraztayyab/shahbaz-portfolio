"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMacOS, type IslandIcon } from "@/components/macos/MacOSContext";

function IslandIco({ icon }: { icon: IslandIcon }) {
  if (icon === "moon") {
    return (
      <svg viewBox="0 0 24 24" width={15} height={15} fill="#bf5af2">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    );
  }
  if (icon === "check") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={15}
        height={15}
        fill="none"
        stroke="#30d158"
        strokeWidth={3}
        strokeLinecap="round"
      >
        <path d="M5 12.5 10 17l9-10" />
      </svg>
    );
  }
  return <span className="isl-dot" />;
}

export function Island() {
  const { island, setIslandExpanded } = useMacOS();
  const islandRef = useRef<HTMLButtonElement>(null);
  const rowRef = useRef<HTMLSpanElement>(null);
  const [swap, setSwap] = useState(false);
  const prevText = useRef(island.text);
  const fine = useRef(
    typeof window !== "undefined"
      ? matchMedia("(hover:hover) and (pointer:fine)").matches
      : false,
  );

  const sizeIsland = useCallback(() => {
    const el = islandRef.current;
    const row = rowRef.current;
    if (!el || !row) return;
    const w = island.expanded
      ? Math.min(360, window.innerWidth - 32)
      : row.scrollWidth + 2;
    el.style.width = `${w}px`;
  }, [island.expanded]);

  useEffect(() => {
    if (prevText.current !== island.text) {
      setSwap(true);
      const t = setTimeout(() => {
        setSwap(false);
        sizeIsland();
      }, 180);
      prevText.current = island.text;
      return () => clearTimeout(t);
    }
    sizeIsland();
  }, [island.text, sizeIsland]);

  useEffect(() => {
    sizeIsland();
    const onResize = () => sizeIsland();
    window.addEventListener("resize", onResize);
    requestAnimationFrame(sizeIsland);
    return () => window.removeEventListener("resize", onResize);
  }, [island.expanded, sizeIsland]);

  const toggleExpanded = () => {
    setIslandExpanded(!island.expanded);
  };

  return (
    <button
      type="button"
      ref={islandRef}
      className={`island${island.expanded ? " open" : ""}`}
      id="island"
      aria-expanded={island.expanded}
      aria-label="Status: tap for details"
      onClick={toggleExpanded}
      onMouseEnter={() => {
        if (fine.current) setIslandExpanded(true);
      }}
      onMouseLeave={() => {
        if (fine.current) setIslandExpanded(false);
      }}
    >
      <span
        className={`isl-row${swap ? " swap" : ""}`}
        id="islRow"
        ref={rowRef}
      >
        <span className="isl-ico" id="islIco">
          <IslandIco icon={island.icon} />
        </span>
        <span id="islText">{island.text}</span>
      </span>
      <span className="isl-more" aria-hidden="true">
        <span className="k">Currently building</span>
        <br />
        <span>Full-stack web apps and SaaS products</span>
        <span className="isl-bar">
          <i></i>
        </span>
        <span className="isl-meta">
          <span>Shipping end to end</span>
          <span>Lahore, Pakistan</span>
        </span>
      </span>
    </button>
  );
}