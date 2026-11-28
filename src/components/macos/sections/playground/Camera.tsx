"use client";

import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";

const scenes = [
  {
    name: "Lahore · Desk",
    s1: "#ff9a8b",
    s2: "#ffd3a5",
    sun: "#fff4d6",
    g1: "#7a4b6b",
    g2: "#3d2a4a",
    h: "#5a3654",
  },
  {
    name: "Commit · Late night",
    s1: "#8fc3ff",
    s2: "#e6f2ff",
    sun: "#ffffff",
    g1: "#2d5f7a",
    g2: "#12324a",
    h: "#3c4b5a",
  },
  {
    name: "Deploy · Staging, 2am",
    s1: "#0d0f2b",
    s2: "#4a2a6b",
    sun: "#ffe9a8",
    g1: "#1b1440",
    g2: "#070514",
    h: "#1a1238",
  },
  {
    name: "Review · PR daylight",
    s1: "#4aa8ff",
    s2: "#ffe0a3",
    sun: "#fffbe6",
    g1: "#e0a060",
    g2: "#b46a36",
    h: "#c9844a",
  },
] as const;

const camModes = {
  NOIR: "grayscale(1) contrast(1.25)",
  NIGHT: "brightness(.72) saturate(.7) hue-rotate(-15deg) contrast(1.1)",
  PHOTO: "none",
  PORTRAIT: "saturate(1.25) contrast(1.08)",
} as const;

type CamMode = keyof typeof camModes;

const INITIAL_ROLL: [number, CamMode][] = [
  [0, "PHOTO"],
  [2, "NIGHT"],
  [1, "NOIR"],
  [3, "PORTRAIT"],
  [1, "PHOTO"],
  [2, "PHOTO"],
  [0, "NOIR"],
  [3, "PHOTO"],
];

function sceneStyle(
  s: (typeof scenes)[number],
  mode: CamMode,
): CSSProperties {
  return {
    "--s1": s.s1,
    "--s2": s.s2,
    "--sun": s.sun,
    "--g1": s.g1,
    "--g2": s.g2,
    "--h": s.h,
    filter: camModes[mode],
  } as CSSProperties;
}

function ShotThumb({
  sceneIndex,
  mode,
  className = "",
}: {
  sceneIndex: number;
  mode: CamMode;
  className?: string;
}) {
  const s = scenes[sceneIndex];
  return (
    <span className={`th ${className}`} title={s.name}>
      <span className="scene" style={sceneStyle(s, mode)} />
    </span>
  );
}

const MODE_BUTTONS: CamMode[] = ["NOIR", "NIGHT", "PHOTO", "PORTRAIT"];

export function Camera() {
  const actxRef = useRef<AudioContext | null>(null);
  const [sceneI, setSceneI] = useState(0);
  const [camMode, setCamMode] = useState<CamMode>("PHOTO");
  const [shots, setShots] = useState(6);
  const [switching, setSwitching] = useState(false);
  const [roll, setRoll] = useState(() =>
    INITIAL_ROLL.map(([si, m]) => ({ si, m, isNew: false })),
  );
  const [flashGo, setFlashGo] = useState(false);
  const fsqRef = useRef<HTMLSpanElement>(null);

  const ensureAudio = useCallback(() => {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!actxRef.current) actxRef.current = new AC();
    if (actxRef.current.state === "suspended") void actxRef.current.resume();
    return actxRef.current;
  }, []);

  const shutterSound = useCallback(() => {
    const actx = ensureAudio();
    if (!actx) return;
    const len = actx.sampleRate * 0.06;
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    }
    const src = actx.createBufferSource();
    const g = actx.createGain();
    g.gain.value = 0.35;
    src.buffer = buf;
    src.connect(g);
    g.connect(actx.destination);
    src.start();
  }, [ensureAudio]);

  const onVfClick = (e: MouseEvent<HTMLDivElement>) => {
    const vf = e.currentTarget;
    const r = vf.getBoundingClientRect();
    const fsq = fsqRef.current;
    if (!fsq) return;
    fsq.style.left = `${e.clientX - r.left}px`;
    fsq.style.top = `${e.clientY - r.top}px`;
    fsq.classList.remove("on");
    void fsq.offsetWidth;
    fsq.classList.add("on");
  };

  const onFlip = () => {
    setSwitching(true);
    setTimeout(() => {
      setSceneI((i) => (i + 1) % scenes.length);
      setSwitching(false);
    }, 220);
  };

  const onShutter = () => {
    setFlashGo(false);
    requestAnimationFrame(() => {
      setFlashGo(true);
    });
    shutterSound();
    setRoll((prev) =>
      [{ si: sceneI, m: camMode, isNew: true }, ...prev.map((x) => ({ ...x, isNew: false }))].slice(
        0,
        8,
      ),
    );
    setShots((n) => n + 1);
  };

  const scene = scenes[sceneI];

  return (
  <>
      <div
        className={`vf${switching ? " switching" : ""}`}
        id="vf"
        data-mode={camMode}
        role="img"
        aria-label="Camera viewfinder"
        onClick={onVfClick}
      >
        <div
          className="scene"
          id="scene"
          style={sceneStyle(scene, camMode)}
        />
        <div className="g3" />
        <span className="tag-l" id="vfName">
          {scene.name}
        </span>
        <span className="tag-b">28 mm · ƒ1.8 · ISO 100</span>
        <span className="fsq" id="fsq" ref={fsqRef} />
        <div className={`flash${flashGo ? " go" : ""}`} id="flash" />
      </div>
      <div className="cmodes" id="cmodes" role="group" aria-label="Camera mode">
        {MODE_BUTTONS.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={camMode === m}
            onClick={() => setCamMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="cam-row">
        <span className="last" id="lastShot" aria-hidden="true">
          <span
            className="scene"
            style={sceneStyle(scenes[sceneI], camMode)}
          />
        </span>
        <button
          type="button"
          className="shutter"
          id="shutter"
          aria-label="Take photo"
          onClick={onShutter}
        />
        <button
          type="button"
          className="flip"
          id="flipScene"
          aria-label="Switch location"
          onClick={onFlip}
        >
          <svg viewBox="0 0 24 24">
            <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1" />
            <path d="M18.5 3v4.5H14M5.5 21v-4.5H10" />
          </svg>
        </button>
      </div>
      <div className="roll-h">
        Recents{" "}
        <span id="rollCount">{shots.toLocaleString("en-US")} photos</span>
      </div>
      <div className="roll" id="roll">
        {roll.map((item, i) => (
          <ShotThumb
            key={`${item.si}-${item.m}-${i}`}
            sceneIndex={item.si}
            mode={item.m}
            className={item.isNew ? "new" : ""}
          />
        ))}
      </div>
  </>
  );
}