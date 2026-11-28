"use client";

export function Playground() {
  return (
    <>
{/* ============ Playground ============ */}
<section id="playground" data-sec="playground">
  <div className="wrap play">
    <div>
      <p className="eyebrow">Playground</p>
      <h2 className="title">Make this site <span className="grad">yours.</span></h2>
      <p className="sub">A portfolio about building software should let you touch the interface. Every control in this Control Center really changes the page you're on.</p>
      <ul className="play-notes">
        <li><kbd>⌘</kbd><kbd>K</kbd> Spotlight. Jump anywhere or run a command.</li>
        <li><kbd>Right-click</kbd> A desktop menu. Hold <kbd>⇧</kbd> for the browser's own.</li>
        <li><kbd>← →</kbd> Flip between projects while a window is open.</li>
      </ul>
    </div>
    <div className="cc" id="cc">
      <div className="mod m-appear">
        <h5>Appearance</h5>
        <div className="appear" id="appear">
          <button data-mode="light" aria-pressed="false"><span className="pv l"></span>Light</button>
          <button data-mode="dark" aria-pressed="false"><span className="pv d"></span>Dark</button>
          <button data-mode="auto" aria-pressed="true"><span className="pv a"></span>Auto</button>
        </div>
      </div>
      <div className="mod m-slider">
        <h5>Whimsy</h5>
        <div className="vslider" id="whimsy" role="slider" tabIndex={0} aria-label="Whimsy level" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} aria-valuetext="50 percent">
          <div className="fill" id="whimsyFill"></div>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" /></svg>
        </div>
        <span className="val" id="whimsyVal">50%</span>
      </div>
      <button className="mod toggle" id="tGrid" aria-pressed="false">
        <span className="knob"><svg viewBox="0 0 24 24"><rect x="3" y="3" width={18} height={18} rx="3" /><path d="M9 3v18M15 3v18" /></svg></span>Layout grid
      </button>
      <div className="mod m-accent">
        <h5>Accent color</h5>
        <div className="dots" id="dots"></div>
      </div>
      <button className="mod toggle" id="tFocus" aria-pressed="false">
        <span className="knob"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg></span>Focus
      </button>
      <button className="mod toggle" id="tMotion" aria-pressed="false">
        <span className="knob"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 2.5" /></svg></span>Reduce motion
      </button>
      <button className="mod toggle" id="tWall" aria-pressed="false">
        <span className="knob"><svg viewBox="0 0 24 24"><rect x="3" y="5" width={18} height={14} rx="2.5" /><path d="m3 16 5-5 4 4 3-3 6 6" /></svg></span>Wallpaper
      </button>
      <button className="mod toggle" id="tJiggle" aria-pressed="false">
        <span className="knob"><svg viewBox="0 0 24 24"><rect x="4" y="4" width={7} height={7} rx="2" transform="rotate(-8 7.5 7.5)" /><rect x="13" y="4" width={7} height={7} rx="2" transform="rotate(8 16.5 7.5)" /><rect x="4" y="13" width={7} height={7} rx="2" transform="rotate(6 7.5 16.5)" /><rect x="13" y="13" width={7} height={7} rx="2" transform="rotate(-6 16.5 16.5)" /></svg></span>Jiggle mode
      </button>
    </div>
  </div>
</section>


    </>
  );
}
