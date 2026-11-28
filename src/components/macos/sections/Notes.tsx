"use client";

import type React from "react";

export function Notes() {
  return (
    <>
{/* ============ Notes ============ */}
<section id="inspo" data-sec="inspo">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="eyebrow">Notes</p>
        <h2 className="title">What keeps me shipping.</h2>
        <p className="sub">A few lines I come back to, and the things pinned above the editor.</p>
      </div>
    </div>
    <div className="st-desk">
      <span className="st-hint">Drag a note to toss it</span>
      <div className="st-stack" id="stStack" aria-live="polite" aria-label="Quotes that keep me shipping"></div>
      <div className="st-ctl">
        <button id="qPrev" aria-label="Previous quote"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg></button>
        <span className="st-count" id="qCount">1 / 5</span>
        <button id="qNext">Next note<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
    </div>
    <div className="board" aria-label="Notes board">
      <article className="pin" style={{"--rot": "-2.5deg"} as React.CSSProperties}><div className="pa a-book"><i>Make it work, then make it clean.</i></div><small>Rule</small><b>Ship, then refine</b><p>A working path beats a perfect plan. Polish after the feature is real.</p></article>
      <article className="pin" style={{"--rot": "2deg"} as React.CSSProperties}><div className="pa a-metro"><span style={{"--l": "#f39700"} as React.CSSProperties}>N</span><span style={{"--l": "#e60012"} as React.CSSProperties}>R</span><span style={{"--l": "#9caeb7"} as React.CSSProperties}>N</span><span style={{"--l": "#00a7db"} as React.CSSProperties}>M</span><span style={{"--l": "#009944"} as React.CSSProperties}>G</span></div><small>Stack</small><b>Next · React · Node · Mongo · Git</b><p>A short alphabet I use every week. Clear labels beat clever ones.</p></article>
      <article className="pin" style={{"--rot": "-1.5deg"} as React.CSSProperties}><div className="pa a-clock"><div className="sbb" aria-label="Live clock"><i className="hh" id="hh"></i><i className="mh" id="mh"></i><i className="sh" id="sh"></i></div></div><small>Object · live</small><b>Deadline clocks</b><p>Good shipping has a beat. Know when to cut scope so the train still leaves.</p></article>
      <article className="pin" style={{"--rot": "2.5deg"} as React.CSSProperties}><div className="pa a-vinyl"><div className="rec"></div></div><small>Habit</small><b>Read the error twice</b><p>Most bugs hide in the second reading. Logs first, guesses second.</p></article>
      <article className="pin" style={{"--rot": "-2deg"} as React.CSSProperties}><div className="pa a-photo"></div><small>Practice</small><b>Own the full slice</b><p>UI, API, data, and the glue between them. End-to-end ownership catches gaps early.</p></article>
      <article className="pin" style={{"--rot": "1.5deg"} as React.CSSProperties}><div className="pa a-tile"></div><small>Pattern</small><b>Reusable pieces</b><p>Clear components and shared patterns keep a codebase readable as it grows.</p></article>
    </div>
  </div>
</section>


    </>
  );
}
