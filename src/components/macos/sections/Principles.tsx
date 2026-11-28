"use client";

import type React from "react";

export function Principles() {
  return (
    <>
{/* ============ How I work ============ */}
<section id="reviews" data-sec="reviews">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="eyebrow">How I work</p>
        <h2 className="title">Principles I bring to every build.</h2>
      </div>
      <div className="rv-nav">
        <button id="rvPrev" aria-label="Previous principles"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg></button>
        <button id="rvNext" aria-label="More principles"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
    </div>
    <div className="rv-hero">
    <figure className="rv-feature">
      <span className="sticker" aria-label="Ship-ready"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="circ" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" /></defs><circle cx="50" cy="50" r="48" style={{fill: "var(--star)"}} /><circle cx="50" cy="50" r="44" fill="none" stroke="#fff" strokeWidth={1} strokeDasharray="2 3" opacity={.7} /><text fontSize="10" fontWeight="800" letterSpacing="1.6" fill="#fff" fontFamily="-apple-system,system-ui,sans-serif"><textPath href="#circ">END TO END · SHIP READY · </textPath></text><text x="50" y="61" textAnchor="middle" fontSize="30" fill="#fff">★</text></svg></span>
      <blockquote>“I take a feature through requirements, UI, API, and data into a workflow that ships.”</blockquote>
      <figcaption><span className="av" style={{"--a": "linear-gradient(180deg,#5ac8fa,#007aff)"} as React.CSSProperties}>ST</span><span><b>End-to-end product development</b><small>From requirements to production</small></span></figcaption>
    </figure>
    <div className="rv-side">
    <div className="rv-top">
      <div className="rv-score"><b>4</b><span>core principles</span></div>
      <div className="hist" aria-label="Focus areas">
        <div><span className="st">End-to-end</span><i><b style={{width: "100%"}}></b></i></div>
        <div><span className="st">Scalable</span><i><b style={{width: "92%"}}></b></i></div>
        <div><span className="st">Integrations</span><i><b style={{width: "88%"}}></b></i></div>
        <div><span className="st">Reliability</span><i><b style={{width: "95%"}}></b></i></div>
        <div><span className="st">Polish</span><i><b style={{width: "80%"}}></b></i></div>
        <small>How I approach product work</small>
      </div>
    </div>
    <div className="rate">
      <span>Tap to rate this portfolio</span>
      <div className="rate-stars" id="rate" role="radiogroup" aria-label="Your rating">
        <button role="radio" aria-checked="false" aria-label="1 star">☆</button><button role="radio" aria-checked="false" aria-label="2 stars">☆</button><button role="radio" aria-checked="false" aria-label="3 stars">☆</button><button role="radio" aria-checked="false" aria-label="4 stars">☆</button><button role="radio" aria-checked="false" aria-label="5 stars">☆</button>
      </div>
    </div>
    </div>
    </div>
    <div className="rv-row" id="rvRow" tabIndex={0} aria-label="Principles, scroll sideways for more"></div>
  </div>
</section>


    </>
  );
}
