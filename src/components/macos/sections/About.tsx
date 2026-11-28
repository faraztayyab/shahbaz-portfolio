"use client";

import { useState } from "react";
import {
  macosCapabilities,
  macosClients,
  macosJobs,
} from "@/data/macos";

export function About() {
  const [openCap, setOpenCap] = useState<Record<number, boolean>>({});

  const toggleCap = (i: number) => {
    setOpenCap((prev) => {
      const next = !prev[i];
      return { ...prev, [i]: next };
    });
  };

  return (
    <section id="about" data-sec="about">
      <div className="wrap">
        <div className="about">
          <div className="about-intro">
            <p className="eyebrow">About</p>
            <div className="mono" aria-hidden="true">
              ST
            </div>
            <div className="bio">
              <p>
                I&apos;m Shahbaz Tayyab, a full-stack developer. I take complex
                product work and turn it into software people can use.
              </p>
              <p>
                I build on both the frontend and the backend, including
                interfaces, APIs, data, and the workflows that connect them.
              </p>
              <p>
                I write maintainable code and ship products that hold up in
                production.
              </p>
              <p>
                I care about the unglamorous parts: edge cases, clear APIs, and
                the path from a requirement to a release.
              </p>
            </div>
          </div>
          <div className="groups">
            <div>
              <p className="ghead">General</p>
              <ul className="list">
                <li>
                  <div className="row">
                    <span className="k">Name</span>
                    <span className="v">Shahbaz Tayyab</span>
                  </div>
                </li>
                <li>
                  <div className="row">
                    <span className="k">Model</span>
                    <span className="v">Full-Stack Developer</span>
                  </div>
                </li>
                <li>
                  <div className="row">
                    <span className="k">Focus</span>
                    <span className="v">Web apps &amp; SaaS</span>
                  </div>
                </li>
                <li>
                  <div className="row">
                    <span className="k">Location</span>
                    <span className="v">Lahore, Pakistan</span>
                  </div>
                </li>
                <li>
                  <div className="row">
                    <span className="k">Stack</span>
                    <span className="v">React, Next.js, Node.js</span>
                  </div>
                </li>
                <li>
                  <div className="row">
                    <span className="k">Capacity</span>
                    <span className="v">Open to opportunities</span>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <p className="ghead">Capabilities</p>
              <ul className="list ico" id="caps">
                {macosCapabilities.map(([k, c, ico, d], i) => {
                  const open = !!openCap[i];
                  return (
                    <li key={k}>
                      <button
                        type="button"
                        className={`row${open ? " open" : ""}`}
                        aria-expanded={open}
                        aria-controls={`cap${i}`}
                        onClick={() => toggleCap(i)}
                      >
                        <span
                          className="sq"
                          style={{ background: c }}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            dangerouslySetInnerHTML={{ __html: ico }}
                          />
                        </span>
                        <span className="k">{k}</span>
                        <svg className="chev" viewBox="0 0 9 14">
                          <path d="m1.5 1.5 5.5 5.5-5.5 5.5" />
                        </svg>
                      </button>
                      <div className="detail" id={`cap${i}`}>
                        <div>
                          <p>{d}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <p className="ghead">Experience</p>
              <ul className="list" id="jobs">
                {macosJobs.map(([r, company, y]) => (
                  <li key={`${r}-${y}`}>
                    <div className="row exp-row">
                      <span className="k">
                        {r}
                        <small>{company}</small>
                      </span>
                      <span className="v">{y}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="marq" aria-label="Products I've shipped with">
        <p className="marq-label">Products I&apos;ve shipped on</p>
        <div className="track" id="marq">
          {[...macosClients, ...macosClients].map((client, i) => (
            <span key={`${client}-${i}`}>{client}</span>
          ))}
        </div>
      </div>
    </section>
  );
}