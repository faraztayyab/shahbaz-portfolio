"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";
import { macosPrinciples } from "@/data/macos";

const avColors = [
  "#5ac8fa,#007aff",
  "#65e07a,#28b446",
  "#bf5af2,#8944ab",
  "#ff8a65,#ff3b30",
];
const tints = ["#007aff", "#30c552", "#a550e0", "#ff3b30"];
const tilts = [-1.6, 1.4, -1.1, 1.8];
const helpfulBase = [12, 10, 9, 11];

function burst(el: HTMLElement, count = 14, glyph = "★") {
  const html = document.documentElement;
  if (
    html.classList.contains("calm") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const cols = [
    "var(--star)",
    "var(--accent)",
    "#ff2d78",
    "#30c552",
    "#a550e0",
  ];
  for (let i = 0; i < count; i++) {
    const sp = document.createElement("span");
    sp.className = "spark";
    sp.textContent = glyph;
    sp.style.left = `${cx}px`;
    sp.style.top = `${cy}px`;
    sp.style.color = cols[i % cols.length];
    document.body.append(sp);
    const a = Math.random() * Math.PI * 2;
    const d = 40 + Math.random() * 80;
    sp.animate(
      [
        { transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 20}px)) scale(${0.7 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 650 + Math.random() * 400,
        easing: "cubic-bezier(.2,.8,.3,1)",
      },
    ).onfinish = () => sp.remove();
  }
}

export function Principles() {
  const { flashIsland } = useMacOS();
  const rowRef = useRef<HTMLDivElement>(null);
  const [helpful, setHelpful] = useState<Record<number, { on: boolean; n: number }>>({});
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [popStars, setPopStars] = useState<number | null>(null);

  const scrollStep = () => {
    const card = rowRef.current?.querySelector(".rv") as HTMLElement | null;
    return (card?.offsetWidth ?? 340) + 16;
  };

  const displayRating = hoverRating || rating;

  return (
    <section id="reviews" data-sec="reviews">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">How I work</p>
            <h2 className="title">Principles I bring to every build.</h2>
          </div>
          <div className="rv-nav">
            <button
              type="button"
              id="rvPrev"
              aria-label="Previous principles"
              onClick={() =>
                rowRef.current?.scrollBy({
                  left: -scrollStep(),
                  behavior: "smooth",
                })
              }
            >
              <svg viewBox="0 0 24 24">
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              id="rvNext"
              aria-label="More principles"
              onClick={() =>
                rowRef.current?.scrollBy({
                  left: scrollStep(),
                  behavior: "smooth",
                })
              }
            >
              <svg viewBox="0 0 24 24">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="rv-hero">
          <figure className="rv-feature">
            <span className="sticker" aria-label="Ship-ready">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path
                    id="circ"
                    d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
                  />
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  style={{ fill: "var(--star)" }}
                />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={1}
                  strokeDasharray="2 3"
                  opacity={0.7}
                />
                <text
                  fontSize="10"
                  fontWeight="800"
                  letterSpacing="1.6"
                  fill="#fff"
                  fontFamily="-apple-system,system-ui,sans-serif"
                >
                  <textPath href="#circ">END TO END · SHIP READY · </textPath>
                </text>
                <text x="50" y="61" textAnchor="middle" fontSize="30" fill="#fff">
                  ★
                </text>
              </svg>
            </span>
            <blockquote>
              &ldquo;I take a feature through requirements, UI, API, and data into
              a workflow that ships.&rdquo;
            </blockquote>
            <figcaption>
              <span
                className="av"
                style={
                  {
                    "--a": "linear-gradient(180deg,#5ac8fa,#007aff)",
                  } as CSSProperties
                }
              >
                ST
              </span>
              <span>
                <b>End-to-end product development</b>
                <small>From requirements to production</small>
              </span>
            </figcaption>
          </figure>
          <div className="rv-side">
            <div className="rv-top">
              <div className="rv-score">
                <b>4</b>
                <span>core principles</span>
              </div>
              <div className="hist" aria-label="Focus areas">
                <div>
                  <span className="st">End-to-end</span>
                  <i>
                    <b style={{ width: "100%" }}></b>
                  </i>
                </div>
                <div>
                  <span className="st">Scalable</span>
                  <i>
                    <b style={{ width: "92%" }}></b>
                  </i>
                </div>
                <div>
                  <span className="st">Integrations</span>
                  <i>
                    <b style={{ width: "88%" }}></b>
                  </i>
                </div>
                <div>
                  <span className="st">Reliability</span>
                  <i>
                    <b style={{ width: "95%" }}></b>
                  </i>
                </div>
                <div>
                  <span className="st">Polish</span>
                  <i>
                    <b style={{ width: "80%" }}></b>
                  </i>
                </div>
                <small>How I approach product work</small>
              </div>
            </div>
            <div
              className="rate"
              onMouseLeave={() => setHoverRating(0)}
            >
              <span>Tap to rate this portfolio</span>
              <div
                className="rate-stars"
                id="rate"
                role="radiogroup"
                aria-label="Your rating"
                data-k={rating || undefined}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={rating === i + 1}
                    aria-label={`${i + 1} star${i ? "s" : ""}`}
                    className={popStars != null && i <= popStars ? "pop" : undefined}
                    style={
                      popStars != null && i <= popStars
                        ? { animationDelay: `${i * 60}ms` }
                        : undefined
                    }
                    onMouseEnter={() => setHoverRating(i + 1)}
                    onClick={(e) => {
                      const k = i + 1;
                      setRating(k);
                      setPopStars(i);
                      requestAnimationFrame(() => {
                        setPopStars(null);
                        void (e.currentTarget as HTMLButtonElement).offsetWidth;
                        setPopStars(i);
                      });
                      burst(e.currentTarget, 6 + i * 3);
                      flashIsland(
                        k >= 4
                          ? "Five stars. You just made my week"
                          : k >= 2
                            ? "Thanks! Noted, I'll keep improving"
                            : "Ouch. Tell me why in Messages below",
                      );
                    }}
                  >
                    {i < displayRating ? "★" : "☆"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div
          className="rv-row"
          id="rvRow"
          ref={rowRef}
          tabIndex={0}
          aria-label="Principles, scroll sideways for more"
        >
          {macosPrinciples.map(([t, n, r, d, b], i) => {
            const base = helpfulBase[i % 4];
            const h = helpful[i] ?? { on: false, n: base };
            return (
              <article
                key={t}
                className="rv"
                style={
                  {
                    "--tint": tints[i % 4],
                    "--rot": `${tilts[i % 4]}deg`,
                  } as CSSProperties
                }
              >
                <div className="rv-who">
                  <span
                    className="av"
                    style={
                      {
                        "--a": `linear-gradient(180deg,${avColors[i % 4]})`,
                      } as CSSProperties
                    }
                  >
                    {n}
                  </span>
                  <span>
                    <b>{n}</b>
                    <small>{r}</small>
                  </span>
                </div>
                <h4>
                  {t}
                  <time>{d}</time>
                </h4>
                <span className="stars" aria-label="Principle">
                  {"★".repeat(5)}
                </span>
                <p>{b}</p>
                <div className="rv-foot">
                  <span>How I work</span>
                  <button
                    type="button"
                    className="helpful"
                    aria-pressed={h.on}
                    data-n={base}
                    onClick={(e) => {
                      const on = !h.on;
                      const nextN = base + (on ? 1 : 0);
                      setHelpful((prev) => ({
                        ...prev,
                        [i]: { on, n: nextN },
                      }));
                      if (on) burst(e.currentTarget, 7, "♥");
                    }}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7" />
                    </svg>
                    <span>Helpful ({h.n})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}