"use client";

export function Contact() {
  return (
    <>
{/* ============ Contact ============ */}
<section id="contact" data-sec="contact">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 className="title">Let's build something that ships.</h2>
      </div>
    </div>
    <div className="contact">
      <div className="msgs">
        <div className="convos" aria-hidden="true">
          <span className="tl3"><i></i><i></i><i></i></span>
          <div className="cv on"><span className="av">ST</span><div><b>Shahbaz Tayyab</b><span>Type something below.</span></div></div>
          <div className="cv"><span className="av" style={{background: "linear-gradient(180deg,#ffb340,#ff8a00)"}}>PM</span><div><b>Product team</b><span>Can we ship it Friday?</span></div></div>
          <div className="cv"><span className="av" style={{background: "linear-gradient(180deg,#64d2ff,#0a84ff)"}}>EN</span><div><b>Engineering</b><span>API is ready for review.</span></div></div>
          <div className="cv"><span className="av" style={{background: "linear-gradient(180deg,#bf5af2,#8944ab)"}}>HR</span><div><b>Recruiter</b><span>Saw your portfolio!</span></div></div>
        </div>
        <div className="chat">
          <div className="chat-h"><span className="to">To:</span><b>Shahbaz Tayyab</b><span className="live"><i></i>Usually replies within a day</span></div>
          <div className="thread" id="thread" aria-live="polite">
            <span className="stamp" id="stamp">Today</span>
          </div>
          <div>
            <div className="chips" id="chips">
              <button>Are you available?</button>
              <button>What's your stack?</button>
              <button>Can I see your CV?</button>
              <button>Tell me a joke</button>
            </div>
            <form className="compose" id="compose">
              <label className="sr" htmlFor="msgIn">Message</label>
              <input id="msgIn" placeholder="iMessage" autoComplete="off" maxLength={300} />
              <button className="send" id="sendBtn" aria-label="Send" disabled={true}><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
            </form>
            <p className="demo-note">Demo chat with pre-written replies. Nothing leaves your browser.</p>
          </div>
        </div>
      </div>
      <div className="vcard">
        <div className="mono" aria-hidden="true">ST</div>
        <h3>Shahbaz Tayyab</h3>
        <p className="role">Full-Stack Developer</p>
        <div className="qa">
          <button id="copyMail"><svg viewBox="0 0 24 24"><rect x="3" y="5" width={18} height={14} rx="2.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>Copy email</button>
          <a href="https://www.linkedin.com/in/shahbaz-tayyab/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><rect x="3" y="3" width={18} height={18} rx="4" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>LinkedIn</a>
          <a href="https://github.com/faraztayyab" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-2.8 17.6c.4.1.6-.2.6-.4v-1.4c-2.5.5-3-1.2-3-1.2-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.7 1.3 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.9-.2-4-1-4-4.3 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.1 2.5-.9 2.5-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.3-2.1 4.1-4 4.3.3.3.6.8.6 1.6v2.3c0 .2.2.5.6.4A9 9 0 0 0 12 3Z" /></svg>GitHub</a>
        </div>
        <ul className="list">
          <li><div className="row"><small>email</small><span className="val" id="mailText">shahbaztayyab1386@gmail.com</span></div></li>
          <li><div className="row"><small>based in</small><span className="val" style={{color: "var(--fg)", userSelect: "text"}}>Lahore, Pakistan</span></div></li>
          <li><div className="row"><small>CV</small><span className="val" style={{color: "var(--fg)", userSelect: "text"}}><a href="/Shahbaz-Tayyab-CV.pdf" target="_blank" rel="noopener" style={{color: "var(--accent)"}}>Download PDF</a></span></div></li>
        </ul>
      </div>
    </div>
  </div>
</section>

    </>
  );
}
