"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { useMacOS, type ThemeMode } from "@/components/macos/MacOSContext";

export function Playground() {
  const {
    theme,
    setTheme,
    whimsy,
    setWhimsy,
    gridVisible,
    toggleGrid,
    accent,
    setAccent,
    accents,
    focusMode,
    setFocusMode,
    calm,
    setCalm,
    wallIndex,
    cycleWallpaper,
    jiggle,
    setJiggle,
  } = useMacOS();

  const sliderRef = useRef<HTMLDivElement>(null);
  const whimsyPct = Math.round(whimsy * 100);

  const applyWhimsyPct = useCallback(
    (pct: number) => {
      const v = Math.max(0, Math.min(100, Math.round(pct)));
      setWhimsy(v / 100);
      if (v >= 90 !== jiggle) setJiggle(v >= 90);
    },
    [setWhimsy, setJiggle, jiggle],
  );

  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const s = sliderRef.current;
    if (!s) return;
    const r = s.getBoundingClientRect();
    applyWhimsyPct((1 - (e.clientY - r.top) / r.height) * 100);
  };

  return (
    <section id="playground" data-sec="playground">
      <div className="wrap play">
        <div>
          <p className="eyebrow">Playground</p>
          <h2 className="title">
            Make this site <span className="grad">yours.</span>
          </h2>
          <p className="sub">
            A portfolio about building software should let you touch the
            interface. Every control in this Control Center really changes the
            page you&apos;re on.
          </p>
          <ul className="play-notes">
            <li>
              <kbd>⌘</kbd>
              <kbd>K</kbd> Spotlight. Jump anywhere or run a command.
            </li>
            <li>
              <kbd>Right-click</kbd> A desktop menu. Hold <kbd>⇧</kbd> for the
              browser&apos;s own.
            </li>
            <li>
              <kbd>← →</kbd> Flip between projects while a window is open.
            </li>
          </ul>
        </div>
        <div className="cc" id="cc">
          <div className="mod m-appear">
            <h5>Appearance</h5>
            <div className="appear" id="appear">
              {(["light", "dark", "auto"] as ThemeMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  data-mode={mode}
                  aria-pressed={theme === mode}
                  onClick={() => setTheme(mode)}
                >
                  <span
                    className={`pv ${mode === "light" ? "l" : mode === "dark" ? "d" : "a"}`}
                  />
                  {mode === "light"
                    ? "Light"
                    : mode === "dark"
                      ? "Dark"
                      : "Auto"}
                </button>
              ))}
            </div>
          </div>
          <div className="mod m-slider">
            <h5>Whimsy</h5>
            <div
              className="vslider"
              id="whimsy"
              role="slider"
              tabIndex={0}
              aria-label="Whimsy level"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={whimsyPct}
              aria-valuetext={`${whimsyPct} percent`}
              ref={sliderRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                fromPointer(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId))
                  fromPointer(e);
              }}
              onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
                if (["ArrowUp", "ArrowRight"].includes(e.key)) {
                  applyWhimsyPct(whimsyPct + 10);
                  e.preventDefault();
                }
                if (["ArrowDown", "ArrowLeft"].includes(e.key)) {
                  applyWhimsyPct(whimsyPct - 10);
                  e.preventDefault();
                }
                if (e.key === "Home") applyWhimsyPct(0);
                if (e.key === "End") applyWhimsyPct(100);
              }}
            >
              <div
                className="fill"
                id="whimsyFill"
                style={{ height: `${whimsyPct}%` }}
              />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" />
              </svg>
            </div>
            <span className="val" id="whimsyVal">
              {whimsyPct}%
            </span>
          </div>
          <button
            type="button"
            className="mod toggle"
            id="tGrid"
            aria-pressed={gridVisible}
            onClick={() => toggleGrid()}
          >
            <span className="knob">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width={18} height={18} rx="3" />
                <path d="M9 3v18M15 3v18" />
              </svg>
            </span>
            Layout grid
          </button>
          <div className="mod m-accent">
            <h5>Accent color</h5>
            <div className="dots" id="dots">
              {accents.map(([n, c]) => (
                <button
                  key={c}
                  type="button"
                  className="dot"
                  style={{ "--c": c } as CSSProperties}
                  aria-label={n}
                  aria-pressed={accent === c}
                  data-c={c}
                  onClick={() => setAccent(c)}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            className="mod toggle"
            id="tFocus"
            aria-pressed={focusMode}
            onClick={() => setFocusMode(!focusMode)}
          >
            <span className="knob">
              <svg viewBox="0 0 24 24">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            </span>
            Focus
          </button>
          <button
            type="button"
            className="mod toggle"
            id="tMotion"
            aria-pressed={calm}
            onClick={() => setCalm(!calm)}
          >
            <span className="knob">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l2.5 2.5" />
              </svg>
            </span>
            Reduce motion
          </button>
          <button
            type="button"
            className="mod toggle"
            id="tWall"
            aria-pressed={wallIndex !== 0}
            onClick={() => cycleWallpaper()}
          >
            <span className="knob">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width={18} height={14} rx="2.5" />
                <path d="m3 16 5-5 4 4 3-3 6 6" />
              </svg>
            </span>
            Wallpaper
          </button>
          <button
            type="button"
            className="mod toggle"
            id="tJiggle"
            aria-pressed={jiggle}
            onClick={() => setJiggle(!jiggle)}
          >
            <span className="knob">
              <svg viewBox="0 0 24 24">
                <rect
                  x="4"
                  y="4"
                  width={7}
                  height={7}
                  rx="2"
                  transform="rotate(-8 7.5 7.5)"
                />
                <rect
                  x="13"
                  y="4"
                  width={7}
                  height={7}
                  rx="2"
                  transform="rotate(8 16.5 7.5)"
                />
                <rect
                  x="4"
                  y="13"
                  width={7}
                  height={7}
                  rx="2"
                  transform="rotate(6 7.5 16.5)"
                />
                <rect
                  x="13"
                  y="13"
                  width={7}
                  height={7}
                  rx="2"
                  transform="rotate(-6 16.5 16.5)"
                />
              </svg>
            </span>
            Jiggle mode
          </button>
        </div>
      </div>
    </section>
  );
}