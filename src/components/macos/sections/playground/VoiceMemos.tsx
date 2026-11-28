"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const memos = [
  {
    name: "Deploy checklist, take 4",
    date: "Oct 12",
    notes: [60, 64, 67, 72, 71, 67, 64, 65, 69, 72, 74, 72],
    d: 0.34,
  },
  {
    name: "API contract walkthrough",
    date: "Sep 30",
    notes: [72, 67, 69, 64, 65, 60, 62, 67, 64, 60],
    d: 0.46,
  },
  {
    name: "Greenfield scaffold riff",
    date: "Sep 2",
    notes: [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60],
    d: 0.22,
  },
] as const;

const fmtT = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const playSvg = (
  <svg viewBox="0 0 24 24">
    <path d="M7 4.5v15l12-7.5z" />
  </svg>
);
const pauseSvg = (
  <svg viewBox="0 0 24 24">
    <path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" />
  </svg>
);

export function VoiceMemos() {
  const waveRef = useRef<HTMLCanvasElement>(null);
  const actxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const memoStartRef = useRef(0);
  const waveRafRef = useRef(0);
  const memoStopRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playingMemo, setPlayingMemo] = useState(-1);
  const [vmTime, setVmTime] = useState("0:00");

  const ensureAudio = useCallback(() => {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!actxRef.current) {
      actxRef.current = new AC();
      analyserRef.current = actxRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.connect(actxRef.current.destination);
    }
    if (actxRef.current.state === "suspended") void actxRef.current.resume();
    return actxRef.current;
  }, []);

  const drawWave = useCallback(() => {
    const wave = waveRef.current;
    const actx = actxRef.current;
    const analyser = analyserRef.current;
    if (!wave) return;
    const wctx = wave.getContext("2d");
    if (!wctx) return;

    cancelAnimationFrame(waveRafRef.current);
    const W = wave.width;
    const H = wave.height;
    const n = 44;
    const bw = W / n;
    wctx.clearRect(0, 0, W, H);
    const html = document.documentElement;
    const cs = getComputedStyle(html);
    const live = playingMemo >= 0 && analyser;
    const freq = new Uint8Array(128);
    if (live) analyser.getByteFrequencyData(freq);
    wctx.fillStyle = live
      ? cs.getPropertyValue("--rec").trim()
      : cs.getPropertyValue("--fg3").trim();

    for (let i = 0; i < n; i++) {
      const v = live
        ? freq[Math.floor(i * 1.4) + 2] / 255
        : 0.16 + 0.12 * Math.abs(Math.sin(i * 1.7) + Math.sin(i * 0.63));
      const h = Math.max(H * 0.06, v * H * 0.84);
      const x = i * bw + bw * 0.22;
      const w = bw * 0.56;
      wctx.beginPath();
      if (wctx.roundRect) wctx.roundRect(x, (H - h) / 2, w, h, w / 2);
      else wctx.rect(x, (H - h) / 2, w, h);
      wctx.fill();
    }

    if (live) {
      setVmTime(fmtT((performance.now() - memoStartRef.current) / 1000));
      waveRafRef.current = requestAnimationFrame(drawWave);
    } else {
      setVmTime("0:00");
    }
  }, [playingMemo]);

  const stopMemo = useCallback(() => {
    const actx = actxRef.current;
    const master = masterRef.current;
    if (master && actx) {
      master.gain.setTargetAtTime(0, actx.currentTime, 0.04);
      setTimeout(() => master.disconnect(), 300);
      masterRef.current = null;
    }
    if (memoStopRef.current) clearTimeout(memoStopRef.current);
    memoStopRef.current = null;
    setPlayingMemo(-1);
    drawWave();
  }, [drawWave]);

  const playMemo = useCallback(
    (i: number) => {
      const was = playingMemo;
      stopMemo();
      if (was === i) return;
      const actx = ensureAudio();
      if (!actx || !analyserRef.current) return;

      const m = memos[i];
      const master = actx.createGain();
      master.gain.value = 0.9;
      master.connect(analyserRef.current);
      masterRef.current = master;

      const t0 = actx.currentTime + 0.05;
      m.notes.forEach((note, k) => {
        const fq = 440 * 2 ** ((note - 69) / 12);
        const s = t0 + k * m.d;
        const e = s + m.d * 0.95;
        const o = actx.createOscillator();
        const o2 = actx.createOscillator();
        const g = actx.createGain();
        const g2 = actx.createGain();
        const lfo = actx.createOscillator();
        const lg = actx.createGain();
        o.type = "triangle";
        o.frequency.value = fq;
        o2.type = "sine";
        o2.frequency.value = fq * 2;
        g2.gain.value = 0.22;
        lfo.frequency.value = 5.5;
        lg.gain.value = fq * 0.007;
        lfo.connect(lg);
        lg.connect(o.frequency);
        o.connect(g);
        o2.connect(g2);
        g2.connect(g);
        g.connect(master);
        g.gain.setValueAtTime(0, s);
        g.gain.linearRampToValueAtTime(0.22, s + 0.035);
        g.gain.exponentialRampToValueAtTime(0.12, s + m.d * 0.55);
        g.gain.linearRampToValueAtTime(0, e);
        [o, o2, lfo].forEach((x) => {
          x.start(s);
          x.stop(e + 0.05);
        });
      });

      setPlayingMemo(i);
      memoStartRef.current = performance.now();
      memoStopRef.current = setTimeout(
        stopMemo,
        (m.notes.length * m.d + 0.25) * 1000,
      );
      drawWave();
    },
    [playingMemo, stopMemo, ensureAudio, drawWave],
  );

  useEffect(() => {
    const wave = waveRef.current;
    if (!wave) return;

    const sizeWave = () => {
      const dpr = devicePixelRatio || 1;
      wave.width = Math.max(2, (wave.clientWidth * dpr) | 0);
      wave.height = Math.max(2, (wave.clientHeight * dpr) | 0);
      drawWave();
    };
    const ro = new ResizeObserver(sizeWave);
    ro.observe(wave);
    sizeWave();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(waveRafRef.current);
      stopMemo();
    };
  }, [drawWave, stopMemo]);

  useEffect(() => {
    drawWave();
  }, [drawWave]);

  return (
    <>
      <canvas className="wave" id="wave" ref={waveRef} aria-hidden="true" />
      <div className="vm-time" id="vmTime" aria-live="off">
        {vmTime}
      </div>
      <ul className="memos" id="memos">
        {memos.map((m, i) => {
          const on = i === playingMemo;
          return (
            <li key={m.name}>
              <button
                type="button"
                className="memo"
                data-i={i}
                aria-pressed={on}
                aria-label={`${on ? "Pause " : "Play "}${m.name}`}
                onClick={() => playMemo(i)}
              >
                <span className="mi">{on ? pauseSvg : playSvg}</span>
                <span>
                  <b>{m.name}</b>
                  <small>{m.date}</small>
                </span>
                <span className="md">{fmtT(m.notes.length * m.d)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}