"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { useMacOS, type WorkFilter } from "../MacOSContext";
import { ProjectMock } from "../ProjectMock";

const FILTER_OPTIONS: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Web", label: "Web" },
  { value: "Mobile", label: "Mobile" },
  { value: "Backend", label: "Backend" },
  { value: "AI", label: "AI" },
];

function projectVisible(platforms: string[], filter: WorkFilter): boolean {
  return filter === "all" || platforms.includes(filter);
}

export function Work() {
  const { workFilter, setWorkFilter, openProject, projects, whimsy, calm } =
    useMacOS();
  const segRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const fineRef = useRef(
    typeof matchMedia !== "undefined" &&
      matchMedia("(hover:hover) and (pointer:fine)").matches,
  );

  const visibleCount = projects.filter((p) =>
    projectVisible(p.platforms, workFilter),
  ).length;

  const moveThumb = useCallback(() => {
    const seg = segRef.current;
    if (!seg) return;
    const thumb = seg.querySelector(".thumb") as HTMLElement | null;
    const btn = seg.querySelector(
      'button[aria-pressed="true"]',
    ) as HTMLElement | null;
    if (thumb && btn) {
      thumb.style.width = `${btn.offsetWidth}px`;
      thumb.style.transform = `translateX(${btn.offsetLeft}px)`;
    }
  }, []);

  useLayoutEffect(() => {
    moveThumb();
  }, [workFilter, moveThumb]);

  useEffect(() => {
    const onResize = () => moveThumb();
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, [moveThumb]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll(".card:not(.hide)").forEach((card) => {
      card.classList.remove("pop");
      void (card as HTMLElement).offsetWidth;
      card.classList.add("pop");
    });
  }, [workFilter]);

  const handleCardPointerMove = useCallback(
    (e: PointerEvent<HTMLButtonElement>) => {
      if (!fineRef.current || calm) return;
      const c = e.currentTarget;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const a = 10 * whimsy;
      c.style.transform = `rotateY(${x * a}deg) rotateX(${-y * a}deg) translateY(-4px)`;
    },
    [whimsy, calm],
  );

  const handleCardPointerLeave = useCallback(
    (e: PointerEvent<HTMLButtonElement>) => {
      e.currentTarget.style.transform = "";
    },
    [],
  );

  return (
    <section id="work" data-sec="work">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="title">
              Things I&apos;ve shipped
              <sup id="workCount">
                ({String(visibleCount).padStart(2, "0")})
              </sup>
            </h2>
            <p className="sub">
              Each project opens in its own window. Use the traffic lights the
              way you would on a Mac.
            </p>
          </div>
          <div
            className="seg"
            id="filter"
            ref={segRef}
            role="group"
            aria-label="Filter by platform"
          >
            <span className="thumb" aria-hidden="true" />
            {FILTER_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={workFilter === value}
                data-f={value}
                onClick={() => setWorkFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid" id="grid" ref={gridRef}>
          {projects.map((p, i) => {
            const show = projectVisible(p.platforms, workFilter);
            return (
              <button
                key={p.id}
                type="button"
                className={`card${show ? "" : " hide"}${show ? " pop" : ""}`}
                data-i={i}
                data-plat={p.platforms.join(" ")}
                style={
                  {
                    "--c1": p.c1,
                    "--c2": p.c2,
                    "--ci": i,
                  } as CSSProperties
                }
                aria-label={`Open ${p.name} case study`}
                onClick={() => openProject(i)}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <span className="tbar">
                  <span className="tl3">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{p.file}</span>
                </span>
                <span className="stage">
                  <ProjectMock project={p} />
                </span>
                <span className="cmeta">
                  <h3>
                    <span className="cmeta-mask">
                      <span className="cmeta-in">{p.name}</span>
                    </span>
                    <span className="cmeta-mask">
                      <span className="cmeta-in">{p.year}</span>
                    </span>
                  </h3>
                  <p>
                    <span className="cmeta-mask">
                      <span className="cmeta-in">{p.tagline}</span>
                    </span>
                  </p>
                  <span className="tags">
                    {p.platforms.map((t, ti) => (
                      <span className="tag" style={{ "--ti": ti } as CSSProperties} key={t}>
                        {t}
                      </span>
                    ))}
                    <span
                      className="tag"
                      style={{ "--ti": p.platforms.length } as CSSProperties}
                    >
                      {p.client}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}