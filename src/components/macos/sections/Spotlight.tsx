"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useMacOS } from "@/components/macos/MacOSContext";
import { macosSite } from "@/data/macos";

type SpotItem = {
  grp: string;
  label: string;
  sub: string;
  color: string;
  ico: string;
  run: () => void;
};

const SECTION_LABELS: Record<string, string> = {
  home: "Home",
  work: "Work",
  reviews: "How I work",
  playground: "Playground",
  about: "About",
  life: "Stack: tools and habits",
  inspo: "Notes: what keeps me shipping",
  contact: "Contact",
};

export function Spotlight() {
  const {
    spotlight,
    projects,
    openProject,
    scrollToSection,
    toggleTheme,
    cycleWallpaper,
    toggleGrid,
    copyEmail,
    openAbout,
    setJiggle,
    jiggle,
    closeSpotlight,
    setSpotlightQuery,
    setSpotlightSelected,
  } = useMacOS();

  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<SpotItem[]>(() => {
    const projectItems: SpotItem[] = projects.map((p, i) => ({
      grp: "Projects",
      label: p.name,
      sub: `${p.platforms.join(", ")} · ${p.year}`,
      color: p.c1,
      ico: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
      run: () => {
        scrollToSection("work");
        setTimeout(() => openProject(i), 450);
      },
    }));

    const sectionItems: SpotItem[] = Object.entries(SECTION_LABELS).map(
      ([id, label]) => ({
        grp: "Sections",
        label,
        sub: "Jump to section",
        color: "#8e8e93",
        ico: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        run: () => scrollToSection(id),
      }),
    );

    const commandItems: SpotItem[] = [
      {
        grp: "Commands",
        label: "Toggle dark mode",
        sub: "Appearance",
        color: "#1c1c1e",
        ico: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
        run: () => toggleTheme(),
      },
      {
        grp: "Commands",
        label: "Change wallpaper",
        sub: "Desktop",
        color: "#ff2d78",
        ico: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 16 5-5 4 4 3-3 6 6"/>',
        run: () => {
          scrollToSection("home");
          cycleWallpaper();
        },
      },
      {
        grp: "Commands",
        label: "Show layout grid",
        sub: "Layout overlay",
        color: "#ff375f",
        ico: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18"/>',
        run: () => toggleGrid(),
      },
      {
        grp: "Commands",
        label: "Copy email address",
        sub: macosSite.email,
        color: "#0a7cff",
        ico: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
        run: () => void copyEmail(),
      },
      {
        grp: "Commands",
        label: "About this developer",
        sub: "Get Info",
        color: "#5e5ce6",
        ico: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
        run: () => openAbout(),
      },
      {
        grp: "Commands",
        label: "Jiggle mode",
        sub: "Make the widgets nervous",
        color: "#ff9500",
        ico: '<path d="M3 12c3-6 6-6 9 0s6 6 9 0"/>',
        run: () => {
          scrollToSection("home");
          setJiggle(!jiggle);
        },
      },
    ];

    return [...projectItems, ...sectionItems, ...commandItems];
  }, [
    projects,
    scrollToSection,
    openProject,
    toggleTheme,
    cycleWallpaper,
    toggleGrid,
    copyEmail,
    openAbout,
    setJiggle,
    jiggle,
  ]);

  const spotList = useMemo(() => {
    const q = spotlight.query.trim().toLowerCase();
    if (q) {
      return allItems.filter((it) =>
        `${it.label} ${it.sub} ${it.grp}`.toLowerCase().includes(q),
      );
    }
    return allItems.filter((it) => it.grp !== "Sections").slice(0, 9);
  }, [allItems, spotlight.query]);

  const selectedIndex = Math.min(
    spotlight.selectedIndex,
    Math.max(0, spotList.length - 1),
  );

  const runSpot = useCallback(
    (index: number) => {
      const it = spotList[index];
      if (!it) return;
      closeSpotlight();
      it.run();
    },
    [spotList, closeSpotlight],
  );

  useEffect(() => {
    if (spotlight.open) {
      const t = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(t);
    }
  }, [spotlight.open]);

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!spotList.length) return;
    if (e.key === "ArrowDown") {
      setSpotlightSelected((selectedIndex + 1) % spotList.length);
      e.preventDefault();
    }
    if (e.key === "ArrowUp") {
      setSpotlightSelected(
        (selectedIndex - 1 + spotList.length) % spotList.length,
      );
      e.preventDefault();
    }
    if (e.key === "Enter") runSpot(selectedIndex);
  };

  let groupHtml = "";
  const resultNodes: ReactNode[] = [];

  if (!spotList.length) {
    resultNodes.push(
      <li key="empty" className="spot-empty">
        No results for &quot;
        {spotlight.query.replace(/[<>&]/g, "")}&quot;. Try &quot;dark&quot;,
        &quot;grid&quot; or a project name.
      </li>,
    );
  } else {
    spotList.forEach((it, i) => {
      if (it.grp !== groupHtml) {
        groupHtml = it.grp;
        resultNodes.push(
          <li key={`grp-${it.grp}`} className="grp" role="presentation">
            {it.grp}
          </li>,
        );
      }
      resultNodes.push(
        <li key={`${it.grp}-${it.label}`}>
          <button
            type="button"
            role="option"
            aria-selected={i === selectedIndex}
            className={i === selectedIndex ? "sel" : undefined}
            data-i={i}
            onClick={() => runSpot(i)}
            onMouseEnter={() => {
              if (i !== selectedIndex) setSpotlightSelected(i);
            }}
          >
            <span className="sq" style={{ background: it.color }}>
              <svg
                viewBox="0 0 24 24"
                dangerouslySetInnerHTML={{ __html: it.ico }}
              />
            </span>
            <b>{it.label}</b>
            <small>{it.sub}</small>
          </button>
        </li>,
      );
    });
  }

  return (
    <div className="spot-layer" id="spotLayer" hidden={!spotlight.open}>
      <div
        className="scrim"
        data-spot-close
        onClick={() => closeSpotlight()}
      ></div>
      <div
        className="spot"
        role="dialog"
        aria-modal="true"
        aria-label="Spotlight search"
      >
        <div className="spot-in">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
          <input
            ref={inputRef}
            id="spotIn"
            placeholder="Spotlight Search"
            autoComplete="off"
            aria-label="Search projects, sections and commands"
            aria-controls="spotRes"
            value={spotlight.query}
            onChange={(e) => setSpotlightQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
          />
        </div>
        <ul className="spot-res" id="spotRes" role="listbox">
          {resultNodes}
        </ul>
      </div>
    </div>
  );
}