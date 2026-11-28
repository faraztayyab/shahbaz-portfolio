"use client";

export function MenuBar() {
  return (
    <>
{/* ============ Menu bar ============ */}
<header className="menubar" id="menubar">
  <button className="mb-item mb-logo" id="logoBtn" aria-haspopup="menu" aria-expanded="false" aria-label="Developer menu">
    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="10" cy="8" r="5" fill="currentColor" opacity={.85} /></svg>
  </button>
  <a className="mb-item app" href="#home">Shahbaz Tayyab</a>
  <a className="mb-item" href="#work" data-nav="work">Work</a>
  <a className="mb-item" href="#playground" data-nav="playground">Playground</a>
  <a className="mb-item" href="#about" data-nav="about">About</a>
  <a className="mb-item" href="#life" data-nav="life">Stack</a>
  <a className="mb-item" href="#contact" data-nav="contact">Contact</a>
  <span className="mb-spacer"></span>
  <div className="mb-right">
    <button className="mb-item" id="spotBtnTop" aria-label="Open Spotlight search">
      <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
    </button>
    <span className="mb-item batt" title="Ship readiness">
      <span>100%</span>
      <svg viewBox="0 0 25 12" aria-hidden="true"><rect x=".5" y=".5" width={21} height={11} rx="3" fill="none" stroke="currentColor" opacity={.5} /><rect x="2" y="2" width={18} height={8} rx="1.6" fill="currentColor" /><path d="M23 4v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity={.5} /></svg>
    </span>
    <span className="mb-item" id="clock" aria-label="Current time"></span>
  </div>
  <div className="menu" id="logoMenu" role="menu" hidden={true}>
    <button role="menuitem" data-cmd="aboutWin">About This Developer</button>
    <hr />
    <button role="menuitem" data-cmd="settings">System Settings…</button>
    <button role="menuitem" data-cmd="spotlight">Spotlight <kbd>⌘K</kbd></button>
    <hr />
    <button role="menuitem" data-cmd="wallpaper">Change Wallpaper</button>
    <button role="menuitem" data-cmd="theme">Toggle Appearance</button>
    <hr />
    <button role="menuitem" data-cmd="copy">Copy Email Address</button>
    <button role="menuitem" data-cmd="contact">Say Hello…</button>
  </div>
</header>


    </>
  );
}
