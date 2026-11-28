"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { tracks } from "@/data/macos";
import { useMacOS } from "@/components/macos/MacOSContext";
import { useHeroMotion } from "@/components/macos/hooks/useHeroMotion";
import { useWidgetDrag } from "@/components/macos/hooks/useWidgetDrag";

const TRACK_TOTAL = 232;

const fmtTime = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function Hero() {
  const { wallIndex, jiggle, whimsy, calm, macosSite } = useMacOS();
  const heroRef = useRef<HTMLElement>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [t, setT] = useState(64);

  const [cal, setCal] = useState({ dow: "", day: "" as number | string });

  useHeroMotion(heroRef, whimsy, calm);
  useWidgetDrag(heroRef, whimsy);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setCal({
        dow: d.toLocaleDateString("en-US", { weekday: "long" }),
        day: d.getDate(),
      });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setT((prev) => {
        if (prev + 1 >= TRACK_TOTAL) {
          setTrackIndex((ti) => (ti + 1) % tracks.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);

  const setTrack = useCallback((dir: number) => {
    setTrackIndex((ti) => (ti + dir + tracks.length) % tracks.length);
    setT(0);
  }, []);

  const [title, artist] = tracks[trackIndex];

  return (
    <section
      className="hero"
      id="home"
      data-sec="home"
      data-wall={wallIndex}
      ref={heroRef}
    >
      <div className="wallpaper" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="wrap">
        <p className="eyebrow">
          Full-Stack Developer · Lahore, Pakistan
        </p>
        <h1 className="name" id="name" aria-label={macosSite.name}>
          {macosSite.name}
        </h1>
        <div className="hero-grid">
          <div>
            <p className="lede">
              I build web apps, SaaS products, and production systems that ship.{" "}
              <em>
                I turn product requirements into working software people can use.
              </em>
            </p>
            <div className="ctas">
              <a className="btn primary" href="#work">
                Explore my work
              </a>
              <a className="btn" href="#contact">
                Let&apos;s talk
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Lahore, PKT
              </span>
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M4 12.5 9 17 20 6" />
                </svg>
                Frontend, backend, integrations
              </span>
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16" />
                </svg>
                BugMonks · Full-Stack Developer
              </span>
            </div>
          </div>
          <div
            className={`widgets${jiggle ? " jiggle" : ""}`}
            id="widgets"
            aria-label="Desktop widgets, drag them around"
          >
            <div className="widget w-s w-rings" data-name="Activity">
              <div className="rings-wrap">
                <span className="wl">This week</span>
                <div className="rings">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="bg" cx="50" cy="50" r="44" stroke="#fa114f" />
                    <circle
                      className="fg"
                      cx="50"
                      cy="50"
                      r="44"
                      stroke="#fa114f"
                      style={{ "--c": "276.5", "--p": ".92" } as CSSProperties}
                    />
                    <circle className="bg" cx="50" cy="50" r="31" stroke="#a6ff00" />
                    <circle
                      className="fg"
                      cx="50"
                      cy="50"
                      r="31"
                      stroke="#92e82a"
                      style={{ "--c": "194.8", "--p": ".8" } as CSSProperties}
                    />
                    <circle className="bg" cx="50" cy="50" r="18" stroke="#00d8ff" />
                    <circle
                      className="fg"
                      cx="50"
                      cy="50"
                      r="18"
                      stroke="#00c7f0"
                      style={{ "--c": "113.1", "--p": "1" } as CSSProperties}
                    />
                  </svg>
                  <div className="ring-legend">
                    <span style={{ color: "#fa114f" }}>
                      Build<b>92%</b>
                    </span>
                    <span style={{ color: "#76c41c" }}>
                      Integrate<b>80%</b>
                    </span>
                    <span style={{ color: "#00b3dc" }}>
                      Ship<b>100%</b>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`widget w-m w-music${playing ? "" : " paused"}`}
              data-name="Now Playing"
              id="music"
            >
              <div className="music">
                <div className="art" aria-hidden="true" />
                <div>
                  <span
                    className="wl"
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    Now building to{" "}
                    <span className="eq" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <h4>{title}</h4>
                  <p>{artist}</p>
                  <div className="prog">
                    <i
                      id="progBar"
                      style={{ width: `${(t / TRACK_TOTAL) * 100}%` }}
                    />
                  </div>
                  <div className="ptimes">
                    <span id="tNow">{fmtTime(t)}</span>
                    <span>{fmtTime(TRACK_TOTAL)}</span>
                  </div>
                  <div className="mctl">
                    <button
                      type="button"
                      id="prevTrack"
                      aria-label="Previous track"
                      onClick={() => setTrack(-1)}
                    >
                      <svg viewBox="0 0 24 24">
                        <path d="M11 12 20 6v12zM3 12l8-6v12z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      id="playBtn"
                      aria-label={playing ? "Pause" : "Play"}
                      onClick={() => setPlaying((p) => !p)}
                    >
                      <svg viewBox="0 0 24 24" id="playIco">
                        {playing ? (
                          <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                        ) : (
                          <path d="M7 4.5v15l12-7.5z" />
                        )}
                      </svg>
                    </button>
                    <button
                      type="button"
                      id="nextTrack"
                      aria-label="Next track"
                      onClick={() => setTrack(1)}
                    >
                      <svg viewBox="0 0 24 24">
                        <path d="m13 12-9 6V6zm8 0-8 6V6z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="widget w-s w-cal cal" data-name="Calendar">
              <div className="dow" id="calDow">
                {cal.dow}
              </div>
              <div className="day" id="calDay">
                {cal.day}
              </div>
              <div className="ev">
                <b>Open to opportunities</b>
                <span>with you · now</span>
              </div>
            </div>
            <div className="widget w-s w-exp" data-name="Experience">
              <div className="exp">
                <span className="wl">Lahore</span>
                <div className="big">
                  FS<small>dev</small>
                </div>
                <p>
                  Mostly sunny, high chance of shipping.
                  <span className="hl">
                    <br />
                    H: Next.js · L: Legacy CSS
                  </span>
                </p>
              </div>
            </div>
            <div className="widget w-sticky" data-name="Sticky">
              <p>Ship the boring path first. Polish comes after it works.</p>
              <small>RULE #1 · DRAG ME</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}