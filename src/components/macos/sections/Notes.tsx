"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";

const quotes = [
  ["Make it work, then make it clean.", "Ship rule #1"],
  ["Clear code beats clever code.", "Every code review"],
  ["Own the full slice: UI, API, and data.", "How I ship"],
  ["Edge cases are the product.", "Production lesson"],
  ["Make the right path easy and the wrong path hard.", "API & UX rule"],
] as const;

const stickyColors = ["#fff59a", "#bfe5ff", "#cdf5b8", "#ffc9df", "#e4ccff"];
const stickyRots = [-2.5, 3, -4, 2, -1.5];

function SwissClockHands() {
  const hhRef = useRef<HTMLElement | null>(null);
  const mhRef = useRef<HTMLElement | null>(null);
  const shRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const s = d.getSeconds() + d.getMilliseconds() / 1000;
      const m = d.getMinutes();
      const h = d.getHours() % 12;
      if (shRef.current) {
        shRef.current.style.transform = `rotate(${Math.min(360, (s / 58.5) * 360)}deg)`;
      }
      if (mhRef.current) mhRef.current.style.transform = `rotate(${m * 6}deg)`;
      if (hhRef.current) {
        hhRef.current.style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
      }
    };
    tick();
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <i className="hh" id="hh" ref={hhRef} />
      <i className="mh" id="mh" ref={mhRef} />
      <i className="sh" id="sh" ref={shRef} />
    </>
  );
}

function StickyStack() {
  const [order, setOrder] = useState(() => quotes.map((_, i) => i));
  const [busy, setBusy] = useState(false);
  const noteRefs = useRef<(HTMLElement | null)[]>([]);

  const layout = useCallback(() => {
    order.forEach((idx, k) => {
      const n = noteRefs.current[idx];
      if (!n) return;
      n.style.zIndex = String(quotes.length - k);
      n.style.setProperty("--k", String(k));
      n.classList.toggle("top", k === 0);
      n.setAttribute("aria-hidden", k === 0 ? "false" : "true");
    });
  }, [order]);

  useEffect(() => {
    layout();
  }, [layout]);

  const reset = (n: HTMLElement) => {
    n.style.translate = "";
    n.style.rotate = "";
  };

  const toss = useCallback(
    (dir = 1) => {
      if (busy) return;
      setBusy(true);
      const topIdx = order[0];
      const n = noteRefs.current[topIdx];
      if (!n) {
        setBusy(false);
        return;
      }
      const a = n.animate(
        [
          {
            translate: n.style.translate || "0px 0px",
            rotate: n.style.rotate || "0deg",
            opacity: 1,
          },
          {
            translate: `${dir * 135}% -12%`,
            rotate: `${dir * 24}deg`,
            opacity: 0,
          },
        ],
        { duration: 420, easing: "cubic-bezier(.4,0,.7,1)" },
      );
      a.onfinish = () => {
        reset(n);
        setOrder((prev) => {
          const next = [...prev.slice(1), prev[0]];
          return next;
        });
        n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
        setBusy(false);
      };
    },
    [busy, order],
  );

  const back = useCallback(() => {
    if (busy) return;
    setBusy(true);
    setOrder((prev) => {
      const popped = prev[prev.length - 1];
      const next = [popped, ...prev.slice(0, -1)];
      requestAnimationFrame(() => {
        const n = noteRefs.current[popped];
        if (n) {
          n.animate(
            [
              { translate: "-135% -12%", rotate: "-24deg", opacity: 0 },
              { translate: "0px 0px", rotate: "0deg", opacity: 1 },
            ],
            { duration: 520, easing: "cubic-bezier(.34,1.3,.64,1)" },
          ).onfinish = () => setBusy(false);
        } else {
          setBusy(false);
        }
      });
      return next;
    });
  }, [busy]);

  const onPointerDown = (idx: number) => (e: PointerEvent<HTMLElement>) => {
    const n = noteRefs.current[idx];
    if (!n || !n.classList.contains("top") || busy) return;
    const sx = e.clientX;
    const sy = e.clientY;
    let dx = 0;
    let down = true;

    const onMove = (ev: Event) => {
      if (!down) return;
      const pev = ev as globalThis.PointerEvent;
      dx = pev.clientX - sx;
      n.style.translate = `${dx}px ${(pev.clientY - sy) * 0.35}px`;
      n.style.rotate = `${dx / 18}deg`;
    };

    const up = () => {
      if (!down) return;
      down = false;
      n.classList.remove("dragging");
      n.releasePointerCapture(e.pointerId);
      n.removeEventListener("pointermove", onMove);
      n.removeEventListener("pointerup", up);
      n.removeEventListener("pointercancel", up);
      if (Math.abs(dx) > 90) {
        toss(Math.sign(dx));
        return;
      }
      if (Math.abs(dx) < 5) {
        reset(n);
        toss(1);
        return;
      }
      n.animate(
        [
          { translate: n.style.translate, rotate: n.style.rotate },
          { translate: "0px 0px", rotate: "0deg" },
        ],
        { duration: 500, easing: "cubic-bezier(.34,1.56,.64,1)" },
      );
      reset(n);
    };

    n.setPointerCapture(e.pointerId);
    n.classList.add("dragging");
    n.addEventListener("pointermove", onMove);
    n.addEventListener("pointerup", up);
    n.addEventListener("pointercancel", up);
  };

  return (
    <>
      <div
        className="st-stack"
        id="stStack"
        aria-live="polite"
        aria-label="Quotes that keep me shipping"
      >
        {quotes.map(([q, by], i) => (
          <figure
            key={q}
            className={`sticky${order[0] === i ? " top" : ""}`}
            ref={(el) => {
              noteRefs.current[i] = el;
            }}
            style={
              {
                "--c": stickyColors[i],
                "--r": `${stickyRots[i]}deg`,
              } as CSSProperties
            }
            onPointerDown={onPointerDown(i)}
          >
            <span className="sticky-bar" />
            <blockquote>{q}</blockquote>
            <figcaption>— {by}</figcaption>
          </figure>
        ))}
      </div>
      <div className="st-ctl">
        <button type="button" id="qPrev" aria-label="Previous quote" onClick={back}>
          <svg viewBox="0 0 24 24">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>
        <span className="st-count" id="qCount">
          {order[0] + 1} / {quotes.length}
        </span>
        <button type="button" id="qNext" onClick={() => toss(1)}>
          Next note
          <svg viewBox="0 0 24 24">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  );
}

export function Notes() {
  return (
    <section id="inspo" data-sec="inspo">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Notes</p>
            <h2 className="title">What keeps me shipping.</h2>
            <p className="sub">
              A few lines I come back to, and the things pinned above the editor.
            </p>
          </div>
        </div>
        <div className="st-desk">
          <span className="st-hint">Drag a note to toss it</span>
          <StickyStack />
        </div>
        <div className="board" aria-label="Notes board">
          <article
            className="pin"
            style={{ "--rot": "-2.5deg" } as CSSProperties}
          >
            <div className="pa a-book">
              <i>Make it work, then make it clean.</i>
            </div>
            <small>Rule</small>
            <b>Ship, then refine</b>
            <p>
              A working path beats a perfect plan. Polish after the feature is
              real.
            </p>
          </article>
          <article className="pin" style={{ "--rot": "2deg" } as CSSProperties}>
            <div className="pa a-metro">
              <span style={{ "--l": "#f39700" } as CSSProperties}>N</span>
              <span style={{ "--l": "#e60012" } as CSSProperties}>R</span>
              <span style={{ "--l": "#9caeb7" } as CSSProperties}>N</span>
              <span style={{ "--l": "#00a7db" } as CSSProperties}>M</span>
              <span style={{ "--l": "#009944" } as CSSProperties}>G</span>
            </div>
            <small>Stack</small>
            <b>Next · React · Node · Mongo · Git</b>
            <p>
              A short alphabet I use every week. Clear labels beat clever ones.
            </p>
          </article>
          <article
            className="pin"
            style={{ "--rot": "-1.5deg" } as CSSProperties}
          >
            <div className="pa a-clock">
              <div className="sbb" aria-label="Live clock">
                <SwissClockHands />
              </div>
            </div>
            <small>Object · live</small>
            <b>Deadline clocks</b>
            <p>
              Good shipping has a beat. Know when to cut scope so the train still
              leaves.
            </p>
          </article>
          <article
            className="pin"
            style={{ "--rot": "2.5deg" } as CSSProperties}
          >
            <div className="pa a-vinyl">
              <div className="rec" />
            </div>
            <small>Habit</small>
            <b>Read the error twice</b>
            <p>
              Most bugs hide in the second reading. Logs first, guesses second.
            </p>
          </article>
          <article className="pin" style={{ "--rot": "-2deg" } as CSSProperties}>
            <div className="pa a-photo" />
            <small>Practice</small>
            <b>Own the full slice</b>
            <p>
              UI, API, data, and the glue between them. End-to-end ownership catches
              gaps early.
            </p>
          </article>
          <article
            className="pin"
            style={{ "--rot": "1.5deg" } as CSSProperties}
          >
            <div className="pa a-tile" />
            <small>Pattern</small>
            <b>Reusable pieces</b>
            <p>
              Clear components and shared patterns keep a codebase readable as it
              grows.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}