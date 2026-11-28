"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";
import { macosSite } from "@/data/macos";

const EMAIL = macosSite.email;

const SEED = [
  "Hey, thanks for scrolling all the way down.",
  "This is the part where we talk.",
  "Type below or tap a suggestion. Replies here are pre-written — for anything real, email works best.",
];

const CHIPS = [
  "Are you available?",
  "What's your stack?",
  "Can I see your CV?",
  "Tell me a joke",
];

const replies: [RegExp, string[]][] = [
  [
    /avail|free|book|when|start|hire|opportunit/i,
    [
      "Yes — I'm available for new opportunities.",
      "I take on full-stack product work: web apps, SaaS features, APIs, and integrations. Tell me what you're building.",
    ],
  ],
  [
    /rate|price|cost|budget|charge|\$|stack/i,
    [
      "My day-to-day stack is React, Next.js, Node.js, and MongoDB, plus integrations when the product needs them.",
      `Send a few lines about the role or project to ${EMAIL} and I'll reply within a day.`,
    ],
  ],
  [
    /cv|resume|résumé|linkedin|experience|github/i,
    [
      "The short version is in the About section above.",
      "You can download the CV from the card on the right, or email me and I'll send it the same day.",
    ],
  ],
  [
    /joke|funny|laugh/i,
    [
      "I once spent two hours chasing a bug that was a missing await.",
      "The fix was one word. The lesson was not.",
    ],
  ],
  [
    /^(hi|hey|hello|yo|sup|hola)\b/i,
    ["Hey! Nice to meet you.", "What are you working on?"],
  ],
  [/thank|thx|cheers/i, ["Anytime. Thanks for looking around."]],
];

const fallback = [
  "Love that.",
  `This chat runs on pre-written replies, so for the real conversation write to ${EMAIL}. Tap "Copy email" on the card to grab it.`,
];

type Bubble = { id: string; text: string; side: "in" | "out" };

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

export function Contact() {
  const { copyEmail } = useMacOS();
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const lastSide = useRef<"in" | "out" | null>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const seeded = useRef(false);
  const [stamp, setStamp] = useState("Today");

  useEffect(() => {
    const d = new Date();
    setStamp(
      "Today " +
        d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    );
  }, []);

  const scrollThread = useCallback(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  const addBubble = useCallback(
    (text: string, side: "in" | "out") => {
      setBubbles((prev) => {
        const updated = [...prev];
        if (updated.length && updated[updated.length - 1].side === side) {
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
          };
        }
        updated.push({
          id: `${Date.now()}-${Math.random()}`,
          text,
          side,
        });
        return updated;
      });
      lastSide.current = side;
      requestAnimationFrame(scrollThread);
    },
    [scrollThread],
  );

  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    SEED.forEach((t) => addBubble(t, "in"));
  }, [addBubble]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || busy) return;
      setBusy(true);
      addBubble(trimmed, "out");
      setInput("");

      const matched =
        replies.find(([re]) => re.test(trimmed))?.[1] ?? fallback;

      for (const line of matched) {
        await wait(450);
        setTyping(true);
        scrollThread();
        await wait(700 + line.length * 14);
        setTyping(false);
        addBubble(line, "in");
      }
      setBusy(false);
    },
    [busy, addBubble, scrollThread],
  );

  return (
    <section id="contact" data-sec="contact">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="title">Let&apos;s build something that ships.</h2>
          </div>
        </div>
        <div className="contact">
          <div className="msgs">
            <div className="convos" aria-hidden="true">
              <span className="tl3">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <div className="cv on">
                <span className="av">ST</span>
                <div>
                  <b>Shahbaz Tayyab</b>
                  <span>Type something below.</span>
                </div>
              </div>
              <div className="cv">
                <span
                  className="av"
                  style={{
                    background: "linear-gradient(180deg,#ffb340,#ff8a00)",
                  }}
                >
                  PM
                </span>
                <div>
                  <b>Product team</b>
                  <span>Can we ship it Friday?</span>
                </div>
              </div>
              <div className="cv">
                <span
                  className="av"
                  style={{
                    background: "linear-gradient(180deg,#64d2ff,#0a84ff)",
                  }}
                >
                  EN
                </span>
                <div>
                  <b>Engineering</b>
                  <span>API is ready for review.</span>
                </div>
              </div>
              <div className="cv">
                <span
                  className="av"
                  style={{
                    background: "linear-gradient(180deg,#bf5af2,#8944ab)",
                  }}
                >
                  HR
                </span>
                <div>
                  <b>Recruiter</b>
                  <span>Saw your portfolio!</span>
                </div>
              </div>
            </div>
            <div className="chat">
              <div className="chat-h">
                <span className="to">To:</span>
                <b>Shahbaz Tayyab</b>
                <span className="live">
                  <i></i>Usually replies within a day
                </span>
              </div>
              <div
                className="thread"
                id="thread"
                ref={threadRef}
                aria-live="polite"
              >
                <span className="stamp" id="stamp">
                  {stamp}
                </span>
                {bubbles.map((b, i) => {
                  const prev = bubbles[i - 1];
                  const tail = i === bubbles.length - 1 && !typing;
                  const gap = prev && prev.side !== b.side;
                  return (
                    <div
                      key={b.id}
                      className={`b ${b.side}${tail ? " tail" : ""}${gap ? " gap" : ""}`}
                    >
                      {b.text}
                    </div>
                  );
                })}
                {typing ? (
                  <div
                    className={`b in tail typing${lastSide.current === "out" ? " gap" : ""}`}
                    aria-label="Shahbaz is typing"
                  >
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                ) : null}
              </div>
              <div>
                <div className="chips" id="chips">
                  {CHIPS.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => void send(label)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <form
                  className="compose"
                  id="compose"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void send(input);
                  }}
                >
                  <label className="sr" htmlFor="msgIn">
                    Message
                  </label>
                  <input
                    id="msgIn"
                    placeholder="iMessage"
                    autoComplete="off"
                    maxLength={300}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <button
                    className="send"
                    id="sendBtn"
                    type="submit"
                    aria-label="Send"
                    disabled={!input.trim() || busy}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                  </button>
                </form>
                <p className="demo-note">
                  Demo chat with pre-written replies. Nothing leaves your
                  browser.
                </p>
              </div>
            </div>
          </div>
          <div className="vcard">
            <div className="mono" aria-hidden="true">
              ST
            </div>
            <h3>Shahbaz Tayyab</h3>
            <p className="role">Full-Stack Developer</p>
            <div className="qa">
              <button
                type="button"
                id="copyMail"
                onClick={() => void copyEmail()}
              >
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width={18} height={14} rx="2.5" />
                  <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
                </svg>
                Copy email
              </button>
              <a
                href={macosSite.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width={18} height={18} rx="4" />
                  <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                </svg>
                LinkedIn
              </a>
              <a
                href={macosSite.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 3a9 9 0 0 0-2.8 17.6c.4.1.6-.2.6-.4v-1.4c-2.5.5-3-1.2-3-1.2-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.7 1.3 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.9-.2-4-1-4-4.3 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.1 2.5-.9 2.5-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.3-2.1 4.1-4 4.3.3.3.6.8.6 1.6v2.3c0 .2.2.5.6.4A9 9 0 0 0 12 3Z" />
                </svg>
                GitHub
              </a>
            </div>
            <ul className="list">
              <li>
                <div className="row">
                  <small>email</small>
                  <span className="val" id="mailText">
                    {macosSite.email}
                  </span>
                </div>
              </li>
              <li>
                <div className="row">
                  <small>based in</small>
                  <span
                    className="val"
                    style={{ color: "var(--fg)", userSelect: "text" }}
                  >
                    Lahore, Pakistan
                  </span>
                </div>
              </li>
              <li>
                <div className="row">
                  <small>CV</small>
                  <span
                    className="val"
                    style={{ color: "var(--fg)", userSelect: "text" }}
                  >
                    <a
                      href={macosSite.cvPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent)" }}
                    >
                      Download PDF
                    </a>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}