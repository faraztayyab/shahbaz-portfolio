"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";
import type { MacOSProject } from "@/data/macos";

function formatClock(d: Date): string {
  return (
    d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    }) +
    "  " +
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  );
}

const NAV = [
  { href: "#work", nav: "work", label: "Work" },
  { href: "#playground", nav: "playground", label: "Playground" },
  { href: "#about", nav: "about", label: "About" },
  { href: "#life", nav: "life", label: "Stack" },
  { href: "#contact", nav: "contact", label: "Contact" },
] as const;

export function MenuBar() {
  const {
    currentSection,
    logoMenuOpen,
    setLogoMenuOpen,
    openSpotlight,
    window: win,
    projects,
    restoreMinimized,
    scrollToSection,
  } = useMacOS();

  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const minimizedProject: MacOSProject | null =
    win.minimizedIndex != null ? projects[win.minimizedIndex] ?? null : null;

  return (
    <header className="menubar" id="menubar">
      <button
        type="button"
        className="mb-item mb-logo"
        id="logoBtn"
        aria-haspopup="menu"
        aria-expanded={logoMenuOpen}
        aria-label="Developer menu"
        onClick={(e) => {
          e.stopPropagation();
          setLogoMenuOpen(!logoMenuOpen);
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle
            cx="6"
            cy="8"
            r="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="10" cy="8" r="5" fill="currentColor" opacity={0.85} />
        </svg>
      </button>
      <a
        className="mb-item app"
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("home");
        }}
      >
        Shahbaz Tayyab
      </a>
      {NAV.map(({ href, nav, label }) => (
        <a
          key={nav}
          className={`mb-item${currentSection === nav ? " on" : ""}`}
          href={href}
          data-nav={nav}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(nav);
          }}
        >
          {label}
        </a>
      ))}
      <span className="mb-spacer"></span>
      <div className="mb-right">
        {minimizedProject ? (
          <button
            type="button"
            className="mb-item min-pill"
            style={
              {
                "--c1": minimizedProject.c1,
                "--c2": minimizedProject.c2,
              } as CSSProperties
            }
            aria-label={`Restore ${minimizedProject.name} window`}
            onClick={() => restoreMinimized()}
          >
            {minimizedProject.name}
          </button>
        ) : null}
        <button
          type="button"
          className="mb-item"
          id="spotBtnTop"
          aria-label="Open Spotlight search"
          onClick={() => openSpotlight()}
        >
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
        </button>
        <span className="mb-item batt" title="Ship readiness">
          <span>100%</span>
          <svg viewBox="0 0 25 12" aria-hidden="true">
            <rect
              x=".5"
              y=".5"
              width={21}
              height={11}
              rx="3"
              fill="none"
              stroke="currentColor"
              opacity={0.5}
            />
            <rect x="2" y="2" width={18} height={8} rx="1.6" fill="currentColor" />
            <path
              d="M23 4v4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity={0.5}
            />
          </svg>
        </span>
        <span className="mb-item" id="clock" aria-label="Current time">
          {clock}
        </span>
      </div>
      <div
        className="menu"
        id="logoMenu"
        role="menu"
        hidden={!logoMenuOpen}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" role="menuitem" data-cmd="aboutWin">
          About This Developer
        </button>
        <hr />
        <button type="button" role="menuitem" data-cmd="settings">
          System Settings…
        </button>
        <button type="button" role="menuitem" data-cmd="spotlight">
          Spotlight <kbd>⌘K</kbd>
        </button>
        <hr />
        <button type="button" role="menuitem" data-cmd="wallpaper">
          Change Wallpaper
        </button>
        <button type="button" role="menuitem" data-cmd="theme">
          Toggle Appearance
        </button>
        <hr />
        <button type="button" role="menuitem" data-cmd="copy">
          Copy Email Address
        </button>
        <button type="button" role="menuitem" data-cmd="contact">
          Say Hello…
        </button>
      </div>
    </header>
  );
}