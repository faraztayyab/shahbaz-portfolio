"use client";

export function Stack() {
  return (
    <>
{/* ============ Stack ============ */}
<section id="life" data-sec="life">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="eyebrow">Stack</p>
        <h2 className="title">What I build with, and how I think.</h2>
        <p className="sub">Interactive cards for the tools and habits behind the work. Press the buttons — the motion is part of the point.</p>
      </div>
    </div>
    <div className="life">
      <article className="app" aria-labelledby="walletT">
        <div className="app-h"><span className="sq" style={{background: "linear-gradient(180deg,#3a3a3c,#000)"}}><svg viewBox="0 0 24 24"><rect x="3" y="6" width={18} height={13} rx="2.5" /><path d="M3 10h18M6 3.5h12" /></svg></span><div><b id="walletT">Shipped lanes</b><small>Product passes · 4 builds</small></div></div>
        <div className="wallet" id="wallet"></div>
        <dl className="stats"><div><dt>Domains</dt><dd>Legal</dd></div><div><dt>Health</dt><dd>SaaS</dd></div><div><dt>Mobile</dt><dd>RN</dd></div></dl>
        <p className="love">Tap a pass to pull it forward. <b>Each lane is a product domain</b> I've shipped into — legal, healthcare, mortgage, and property.</p>
      </article>
      <article className="app" aria-labelledby="memoT">
        <div className="app-h"><span className="sq" style={{background: "linear-gradient(180deg,#2c2c2e,#000)"}}><svg viewBox="0 0 24 24" style={{stroke: "var(--rec)"}}><path d="M4 12h1M7 9v6M10 6v12M13 9v6M16 7v10M19 11v2" /></svg></span><div><b id="memoT">Build notes</b><small>Voice Memos · 3 clips</small></div></div>
        <canvas className="wave" id="wave" aria-hidden="true"></canvas>
        <div className="vm-time" id="vmTime" aria-live="off">0:00</div>
        <ul className="memos" id="memos"></ul>
        <p className="love">Turn your sound on and play one. <b>Rhythm matters in shipping too</b> — commit, review, deploy, repeat.</p>
      </article>
      <article className="app cam" aria-labelledby="camT">
        <div className="app-h"><span className="sq" style={{background: "linear-gradient(180deg,#d1d1d6,#8e8e93)"}}><svg viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg></span><div><b id="camT">Focus frames</b><small>Camera · ship views</small></div></div>
        <div className="vf" id="vf" data-mode="PHOTO" role="img" aria-label="Camera viewfinder">
          <div className="scene" id="scene"></div>
          <div className="g3"></div>
          <span className="tag-l" id="vfName">Lahore · Desk</span>
          <span className="tag-b">28 mm · ƒ1.8 · ISO 100</span>
          <span className="fsq" id="fsq"></span>
          <div className="flash" id="flash"></div>
        </div>
        <div className="cmodes" id="cmodes" role="group" aria-label="Camera mode">
          <button aria-pressed="false">NOIR</button><button aria-pressed="false">NIGHT</button><button aria-pressed="true">PHOTO</button><button aria-pressed="false">PORTRAIT</button>
        </div>
        <div className="cam-row">
          <span className="last" id="lastShot" aria-hidden="true"></span>
          <button className="shutter" id="shutter" aria-label="Take photo"></button>
          <button className="flip" id="flipScene" aria-label="Switch location"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1" /><path d="M18.5 3v4.5H14M5.5 21v-4.5H10" /></svg></button>
        </div>
        <div className="roll-h">Recents <span id="rollCount">6 shots</span></div>
        <div className="roll" id="roll"></div>
        <p className="love">Tap the viewfinder to focus, then shoot. <b>Framing a screen is the same skill:</b> decide what to leave out.</p>
      </article>
    </div>
    <div className="also"><span className="also-l">Also into</span><span className="chip">TypeScript</span><span className="chip">Clean APIs</span><span className="chip">MongoDB</span><span className="chip">React Native</span><span className="chip">GSAP</span><span className="chip">Shipping early</span></div>
  </div>
</section>


    </>
  );
}
