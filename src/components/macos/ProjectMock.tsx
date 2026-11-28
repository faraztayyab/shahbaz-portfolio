import type { MacOSProject } from "@/data/macos/projects";

type ProjectMockProps = {
  project: MacOSProject;
};

function MockRows() {
  return (
    <>
      {Array.from({ length: 3 }, (_, i) => (
        <div className="m-row" key={i}>
          <span />
          <em />
          <b />
        </div>
      ))}
    </>
  );
}

export function ProjectMock({ project: p }: ProjectMockProps) {
  if (p.device === "phone") {
    return (
      <div className="dev phone">
        <div className="scr">
          <div className="m-big">{p.big}</div>
          <div className="m-sub">{p.small}</div>
          <div className="m-card" />
          <MockRows />
        </div>
      </div>
    );
  }

  if (p.device === "watch") {
    return (
      <div className="dev watch">
        <div className="scr">
          <span className="t">9:41</span>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" stroke={p.c1} opacity={0.25} />
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke={p.c1}
              strokeDasharray="264"
              strokeDashoffset="70"
            />
            <circle cx="50" cy="50" r="29" stroke="#fff" opacity={0.2} />
            <circle
              cx="50"
              cy="50"
              r="29"
              stroke="#fff"
              strokeDasharray="182"
              strokeDashoffset="80"
            />
          </svg>
        </div>
        <span className="crown" />
      </div>
    );
  }

  if (p.device === "mac") {
    return (
      <div className="dev mac">
        <div className="lid">
          <div className="scr">
            <div className="mbar" />
            <div className="pop">
              <b>Today · 3 calendars</b>
              <div className="slot" />
              <div className="slot" />
              <div className="slot" />
            </div>
          </div>
        </div>
        <div className="base" />
      </div>
    );
  }

  return (
    <div className="dev browser">
      <div className="bbar">
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className="scr">
        <div className="hdr">
          {p.name}
          <small>{p.tagline}</small>
        </div>
        <div className="pot" />
        <div className="pot" />
        <div className="pot" />
      </div>
    </div>
  );
}