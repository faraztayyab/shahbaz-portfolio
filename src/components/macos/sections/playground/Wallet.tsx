"use client";

import { useCallback, useState, type CSSProperties } from "react";

const trips = [
  {
    to: "ELL",
    city: "Elliott",
    year: 2025,
    g: "linear-gradient(150deg,#4fb0ff,#1c3faa)",
    note: "Legal and estate-planning platform — onboarding, forms, and document generation end to end.",
  },
  {
    to: "BEN",
    city: "Benaa",
    year: 2025,
    g: "linear-gradient(150deg,#3fd08a,#0b7a5a)",
    note: "Healthcare SaaS with AI clinical documentation and subscription-driven modules.",
  },
  {
    to: "RIA",
    city: "Riayah",
    year: 2024,
    g: "linear-gradient(150deg,#ff6f9b,#b0175a)",
    note: "React Native mobile app owned end to end on a healthcare platform.",
  },
  {
    to: "REN",
    city: "Rentcomp",
    year: 2024,
    g: "linear-gradient(150deg,#ffb347,#e8553c)",
    note: "Property comparison with scraping and market-context workflows.",
  },
] as const;

const plane = (
  <svg className="plane" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M21 15.5v-1.8l-8-5V3.5a1.5 1.5 0 0 0-3 0v5.2l-8 5v1.8l8-2.5v5.2l-2 1.5V21l3.5-1 3.5 1v-1.3l-2-1.5V13z"
      transform="rotate(90 12 12)"
    />
  </svg>
);

export function Wallet() {
  const [order, setOrder] = useState(() => trips.map((_, i) => i));

  const onPassClick = useCallback((i: number) => {
    setOrder((prev) => {
      if (prev[prev.length - 1] === i) return prev;
      return [...prev.filter((x) => x !== i), i];
    });
  }, []);

  return (
    <div className="wallet" id="wallet">
      {trips.map((tr, i) => {
        const k = order.indexOf(i);
        return (
          <button
            key={tr.to}
            type="button"
            className="pass"
            data-i={i}
            style={
              {
                "--pg": tr.g,
                "--k": k,
                zIndex: k + 1,
              } as CSSProperties
            }
            aria-label={`${tr.city}, ${tr.year}`}
            aria-current={k === order.length - 1 ? "true" : undefined}
            onClick={() => onPassClick(i)}
          >
            <span className="top">
              <span>LHE → {tr.to}</span>
              <span>
                {tr.city} · {tr.year}
              </span>
            </span>
            <span className="rt">
              <span>
                <span className="city">Lahore</span>
                <span className="code">LHE</span>
              </span>
              {plane}
              <span style={{ textAlign: "right" }}>
                <span className="city">{tr.city}</span>
                <span className="code">{tr.to}</span>
              </span>
            </span>
            <span className="pnote">{tr.note}</span>
          </button>
        );
      })}
    </div>
  );
}