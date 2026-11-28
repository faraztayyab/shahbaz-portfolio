"use client";

export function Work() {
  return (
    <>
{/* ============ Work ============ */}
<section id="work" data-sec="work">
  <div className="wrap">
    <div className="sec-head">
      <div>
        <p className="eyebrow">Selected work</p>
        <h2 className="title">Things I've shipped<sup id="workCount">(06)</sup></h2>
        <p className="sub">Each project opens in its own window. Use the traffic lights the way you would on a Mac.</p>
      </div>
      <div className="seg" id="filter" role="group" aria-label="Filter by platform">
        <span className="thumb" aria-hidden="true"></span>
        <button aria-pressed="true" data-f="all">All</button>
        <button aria-pressed="false" data-f="Web">Web</button>
        <button aria-pressed="false" data-f="Mobile">Mobile</button>
        <button aria-pressed="false" data-f="Backend">Backend</button>
        <button aria-pressed="false" data-f="AI">AI</button>
      </div>
    </div>
    <div className="grid" id="grid"></div>
  </div>
</section>


    </>
  );
}
