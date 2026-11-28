"use client";

export function Island() {
  return (
    <>
{/* ============ Dynamic Island ============ */}
<button className="island" id="island" aria-expanded="false" aria-label="Status: tap for details">
  <span className="isl-row" id="islRow"><span className="isl-ico" id="islIco"><span className="isl-dot"></span></span><span id="islText">Available for new opportunities</span></span>
  <span className="isl-more" aria-hidden="true">
    <span className="k">Currently building</span><br />
    <span>Full-stack web apps and SaaS products</span>
    <span className="isl-bar"><i></i></span>
    <span className="isl-meta"><span>Shipping end to end</span><span>Lahore, Pakistan</span></span>
  </span>
</button>


    </>
  );
}
