"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { MacOSProject } from "@/data/macos/projects";
import { useMacOS } from "../MacOSContext";
import { ProjectMock } from "../ProjectMock";

function CaseStudyBody({
  project: p,
  projects,
  projectIndex,
  onPrev,
  onNext,
}: {
  project: MacOSProject;
  projects: MacOSProject[];
  projectIndex: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const prevName =
    projects[(projectIndex + projects.length - 1) % projects.length].name;
  const nextName = projects[(projectIndex + 1) % projects.length].name;

  return (
    <>
      <div
        className="stage cs-stage"
        style={{ "--c1": p.c1, "--c2": p.c2 } as CSSProperties}
      >
        <ProjectMock project={p} />
      </div>
      <div className="cs">
        <div>
          <p className="eyebrow">
            {p.client} · {p.year}
          </p>
          <h3>{p.tagline}</h3>
          <p className="sum">{p.summary}</p>
        </div>
        <dl className="meta">
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>{p.team}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{p.time}</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>{p.platforms.join(", ")}</dd>
          </div>
        </dl>
        <div>
          <h4>The problem</h4>
          <p className="body">{p.challenge}</p>
        </div>
        <div>
          <h4>How it was built</h4>
          <ol className="steps">
            {p.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h4>Stack &amp; scope</h4>
          <div className="metrics">
            {p.metrics.map(([b, span]) => (
              <div className="metric" key={b}>
                <b>{b}</b>
                <span>{span}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cs-foot">
          <button type="button" className="linkbtn" onClick={onPrev}>
            ‹ {prevName}
          </button>
          <button type="button" className="linkbtn" onClick={onNext}>
            {nextName} ›
          </button>
        </div>
      </div>
    </>
  );
}

function AboutBody({
  onMore,
}: {
  onMore: () => void;
}) {
  return (
    <div className="about-mac">
      <div className="mono">ST</div>
      <h3>Shahbaz Tayyab</h3>
      <p className="ver">Full-Stack Developer · Version 1.0</p>
      <dl>
        <dt>Chip</dt>
        <dd>Human, full-stack core</dd>
        <dt>Memory</dt>
        <dd>Remembers every edge case, forgets every password</dd>
        <dt>Startup disk</dt>
        <dd>Lahore, Pakistan</dd>
        <dt>Graphics</dt>
        <dd>React, Next.js, Node.js</dd>
        <dt>Serial number</dt>
        <dd>FS-2024-ST-0001</dd>
      </dl>
      <button type="button" className="btn" onClick={onMore}>
        More Info…
      </button>
      <p className="fine">© 2026 Shahbaz Tayyab. All rights reserved.</p>
    </div>
  );
}

export function WindowLayer() {
  const {
    window: winState,
    projects,
    closeWindow,
    minimizeWindow,
    navigateProject,
    toggleZoom,
    setWindowTranslate,
    scrollToSection,
  } = useMacOS();

  const layerRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLElement>(null);
  const wbodyRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    tx: number;
    ty: number;
  } | null>(null);
  const prevOpenRef = useRef(false);

  const project =
    winState.kind === "project" && winState.projectIndex >= 0
      ? projects[winState.projectIndex]
      : null;

  const winClass =
    winState.kind === "about"
      ? `window small${winState.zoomed ? " zoomed" : ""}`
      : `window${winState.zoomed ? " zoomed" : ""}`;

  useEffect(() => {
    const win = winRef.current;
    if (!win) return;
    if (winState.open && !prevOpenRef.current) {
      win.animate(
        [
          { transform: "scale(.92)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 380, easing: "cubic-bezier(.34,1.4,.64,1)" },
      );
    }
    prevOpenRef.current = winState.open;
  }, [winState.open]);

  useEffect(() => {
    if (winState.open && winState.kind === "project") {
      wbodyRef.current && (wbodyRef.current.scrollTop = 0);
    }
  }, [winState.open, winState.kind, winState.projectIndex]);

  const handleClose = useCallback(() => {
    const win = winRef.current;
    const layer = layerRef.current;
    if (!win || !layer) {
      closeWindow();
      return;
    }
    layer.classList.add("closing");
    const anim = win.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: "scale(.94)", opacity: 0 },
      ],
      { duration: 220, easing: "ease-in" },
    );
    anim.onfinish = () => {
      layer.classList.remove("closing");
      closeWindow();
    };
  }, [closeWindow]);

  const handleWinClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const target = e.target as HTMLElement;
      const act = target.closest("[data-act]")?.getAttribute("data-act");
      if (!act) return;
      switch (act) {
        case "close":
          handleClose();
          break;
        case "min":
          minimizeWindow();
          break;
        case "zoom":
          toggleZoom();
          break;
        case "next":
          if (winState.kind === "project") navigateProject(1);
          break;
        case "prev":
          if (winState.kind === "project") navigateProject(-1);
          break;
        default:
          break;
      }
    },
    [handleClose, minimizeWindow, toggleZoom, navigateProject, winState.kind],
  );

  const handleMoreInfo = useCallback(() => {
    handleClose();
    setTimeout(() => scrollToSection("about"), 240);
  }, [handleClose, scrollToSection]);

  const handleTitlebarDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (
        !matchMedia("(hover:hover) and (pointer:fine)").matches ||
        e.button !== 0 ||
        (e.target as HTMLElement).closest("button") ||
        winState.zoomed
      ) {
        return;
      }
      dragRef.current = {
        x: e.clientX,
        y: e.clientY,
        tx: winState.translate.x,
        ty: winState.translate.y,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [winState.zoomed, winState.translate.x, winState.translate.y],
  );

  const handleTitlebarMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d) return;
      setWindowTranslate(
        d.tx + e.clientX - d.x,
        d.ty + e.clientY - d.y,
      );
    },
    [setWindowTranslate],
  );

  const handleTitlebarUp = useCallback(() => {
    dragRef.current = null;
  }, []);

  const handleTitlebarDblClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest("button")) return;
      toggleZoom();
    },
    [toggleZoom],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!winState.open || winState.kind !== "project") return;
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") navigateProject(1);
      if (e.key === "ArrowLeft") navigateProject(-1);
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [winState.open, winState.kind, navigateProject, handleClose]);

  return (
    <div
      className="layer"
      id="layer"
      ref={layerRef}
      hidden={!winState.open}
    >
      <div
        className="scrim"
        id="scrim"
        onClick={handleClose}
        onKeyDown={() => {}}
        role="presentation"
      />
      <article
        className={winClass}
        id="win"
        ref={winRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wTitle"
        style={{
          translate: `${winState.translate.x}px ${winState.translate.y}px`,
        }}
        onClick={handleWinClick}
      >
        <div
          className="wbar"
          id="wbar"
          onPointerDown={handleTitlebarDown}
          onPointerMove={handleTitlebarMove}
          onPointerUp={handleTitlebarUp}
          onPointerCancel={handleTitlebarUp}
          onDoubleClick={handleTitlebarDblClick}
        >
          <div className="traffic">
            <button
              type="button"
              className="tl r"
              data-act="close"
              aria-label="Close window"
            >
              <svg viewBox="0 0 8 8">
                <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" />
              </svg>
            </button>
            <button
              type="button"
              className="tl y"
              data-act="min"
              aria-label="Minimize window"
            >
              <svg viewBox="0 0 8 8">
                <path d="M1 4h6" />
              </svg>
            </button>
            <button
              type="button"
              className="tl g"
              data-act="zoom"
              aria-label="Zoom window"
            >
              <svg viewBox="0 0 8 8">
                <path d="M2 2h3.5v.01M2 2v3.5M6 6H2.5M6 6V2.5" />
              </svg>
            </button>
          </div>
          <div className="wtitle" id="wTitle">
            {winState.kind === "project" && project ? project.file : ""}
          </div>
          <div className="wnav" id="wnav" hidden={winState.kind !== "project"}>
            <button
              type="button"
              data-act="prev"
              aria-label="Previous project"
            >
              <svg viewBox="0 0 24 24">
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <button type="button" data-act="next" aria-label="Next project">
              <svg viewBox="0 0 24 24">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="wbody" id="wbody" ref={wbodyRef}>
          {winState.kind === "project" && project ? (
            <CaseStudyBody
              project={project}
              projects={projects}
              projectIndex={winState.projectIndex}
              onPrev={() => navigateProject(-1)}
              onNext={() => navigateProject(1)}
            />
          ) : winState.kind === "about" ? (
            <AboutBody onMore={handleMoreInfo} />
          ) : null}
        </div>
      </article>
    </div>
  );
}