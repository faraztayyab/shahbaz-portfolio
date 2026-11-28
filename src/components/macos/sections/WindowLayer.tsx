"use client";

export function WindowLayer() {
  return (
    <>
{/* ============ Window layer ============ */}
<div className="layer" id="layer" hidden={true}>
  <div className="scrim" id="scrim"></div>
  <article className="window" id="win" role="dialog" aria-modal="true" aria-labelledby="wTitle">
    <div className="wbar" id="wbar">
      <div className="traffic">
        <button className="tl r" data-act="close" aria-label="Close window"><svg viewBox="0 0 8 8"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5" /></svg></button>
        <button className="tl y" data-act="min" aria-label="Minimize window"><svg viewBox="0 0 8 8"><path d="M1 4h6" /></svg></button>
        <button className="tl g" data-act="zoom" aria-label="Zoom window"><svg viewBox="0 0 8 8"><path d="M2 2h3.5v.01M2 2v3.5M6 6H2.5M6 6V2.5" /></svg></button>
      </div>
      <div className="wtitle" id="wTitle"></div>
      <div className="wnav" id="wnav">
        <button data-act="prev" aria-label="Previous project"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg></button>
        <button data-act="next" aria-label="Next project"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
      </div>
    </div>
    <div className="wbody" id="wbody"></div>
  </article>
</div>


    </>
  );
}
