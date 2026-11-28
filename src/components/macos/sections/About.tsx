"use client";

export function About() {
  return (
    <>
{/* ============ About ============ */}
<section id="about" data-sec="about">
  <div className="wrap">
    <div className="about">
      <div className="about-intro">
        <p className="eyebrow">About</p>
        <div className="mono" aria-hidden="true">ST</div>
        <div className="bio">
          <p>I'm Shahbaz Tayyab, a full-stack developer. I take complex product work and turn it into software people can use.</p>
          <p>I build on both the frontend and the backend, including interfaces, APIs, data, and the workflows that connect them.</p>
          <p>I write maintainable code and ship products that hold up in production.</p>
          <p>I care about the unglamorous parts: edge cases, clear APIs, and the path from a requirement to a release.</p>
        </div>
      </div>
      <div className="groups">
        <div>
          <p className="ghead">General</p>
          <ul className="list">
            <li><div className="row"><span className="k">Name</span><span className="v">Shahbaz Tayyab</span></div></li>
            <li><div className="row"><span className="k">Model</span><span className="v">Full-Stack Developer</span></div></li>
            <li><div className="row"><span className="k">Focus</span><span className="v">Web apps &amp; SaaS</span></div></li>
            <li><div className="row"><span className="k">Location</span><span className="v">Lahore, Pakistan</span></div></li>
            <li><div className="row"><span className="k">Stack</span><span className="v">React, Next.js, Node.js</span></div></li>
            <li><div className="row"><span className="k">Capacity</span><span className="v">Open to opportunities</span></div></li>
          </ul>
        </div>
        <div>
          <p className="ghead">Capabilities</p>
          <ul className="list ico" id="caps"></ul>
        </div>
        <div>
          <p className="ghead">Experience</p>
          <ul className="list" id="jobs"></ul>
        </div>
      </div>
    </div>
  </div>
  <div className="marq" aria-label="Products I've shipped with">
    <p className="marq-label">Products I've shipped on</p>
    <div className="track" id="marq"></div>
  </div>
</section>


    </>
  );
}
