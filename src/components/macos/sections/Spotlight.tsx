"use client";

export function Spotlight() {
  return (
    <>
{/* ============ Spotlight ============ */}
<div className="spot-layer" id="spotLayer" hidden={true}>
  <div className="scrim" data-spot-close></div>
  <div className="spot" role="dialog" aria-modal="true" aria-label="Spotlight search">
    <div className="spot-in">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
      <input id="spotIn" placeholder="Spotlight Search" autoComplete="off" aria-label="Search projects, sections and commands" aria-controls="spotRes" />
    </div>
    <ul className="spot-res" id="spotRes" role="listbox"></ul>
  </div>
</div>


    </>
  );
}
