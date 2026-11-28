"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";

function splitWordsIn(el: Element, startIdx = 0): number {
  let wIdx = startIdx;
  const walk = (node: Node) => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent?.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const outer = document.createElement("span");
          outer.className = "cin-word";
          const inner = document.createElement("span");
          inner.className = "cin-w";
          inner.style.setProperty("--wi", String(wIdx++));
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
      });
      (node as ChildNode).replaceWith(frag);
    } else if (
      node.nodeType === 1 &&
      !(node as Element).classList.contains("cin-word")
    ) {
      [...node.childNodes].forEach(walk);
    }
  };
  walk(el);
  return wIdx;
}

function wrapLineIn(el: Element | null, idx = 0) {
  if (!el || el.querySelector(".cin-line")) return;
  el.classList.add("cin-mask");
  el.innerHTML = `<span class="cin-line" style="--li:${idx}">${el.innerHTML}</span>`;
}

function attachTitleMotion(
  titleEl: HTMLElement,
  getWhimsy: () => number,
  isCalm: () => boolean,
) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const chars = [...titleEl.querySelectorAll<HTMLElement>(".char-mask")];

  const onPointerMove = (e: PointerEvent) => {
    if (!fine.matches || isCalm()) return;
    const whimsy = getWhimsy();
    chars.forEach((l) => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(
        e.clientX - (r.left + r.width / 2),
        e.clientY - (r.top + r.height / 2),
      );
      const t = Math.max(0, 1 - d / 200);
      l.style.transform = `translateY(${-t * 10 * whimsy * 2}px) scale(${1 + t * 0.05 * whimsy * 2})`;
    });
  };

  const onPointerLeave = () => {
    chars.forEach((l) => {
      l.style.transform = "";
    });
  };

  titleEl.addEventListener("pointermove", onPointerMove);
  titleEl.addEventListener("pointerleave", onPointerLeave);
  chars.forEach((l) => {
    l.addEventListener("click", () => {
      l.classList.remove("boing");
      void l.offsetWidth;
      l.classList.add("boing");
    });
  });

  return () => {
    titleEl.removeEventListener("pointermove", onPointerMove);
    titleEl.removeEventListener("pointerleave", onPointerLeave);
  };
}

function splitTitleIn(
  titleEl: HTMLElement,
  getWhimsy: () => number,
  isCalm: () => boolean,
) {
  if (titleEl.querySelector(".char-mask")) {
    return attachTitleMotion(titleEl, getWhimsy, isCalm);
  }
  let cIdx = 0;
  const fullText = titleEl.textContent?.trim() ?? "";
  titleEl.setAttribute("aria-label", fullText);
  const frag = document.createDocumentFragment();
  [...titleEl.childNodes].forEach((node) => {
    if (node.nodeType === 3) {
      node.textContent?.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          const sp = document.createElement("span");
          sp.className = "sp";
          sp.setAttribute("aria-hidden", "true");
          sp.textContent = " ";
          frag.appendChild(sp);
        } else {
          const wordSpan = document.createElement("span");
          wordSpan.className = "word-";
          [...part].forEach((ch) => {
            const mask = document.createElement("span");
            mask.className = "char-mask";
            mask.setAttribute("aria-hidden", "true");
            const inn = document.createElement("span");
            inn.className = "char-in";
            inn.style.setProperty("--i", String(cIdx++));
            inn.textContent = ch;
            mask.appendChild(inn);
            wordSpan.appendChild(mask);
          });
          frag.appendChild(wordSpan);
        }
      });
    } else if (node.nodeType === 1) {
      const mask = document.createElement("span");
      mask.className = "char-mask";
      mask.setAttribute("aria-hidden", "true");
      const inn = document.createElement("span");
      inn.className = "char-in";
      inn.style.setProperty("--i", String(cIdx++));
      inn.appendChild(node.cloneNode(true));
      mask.appendChild(inn);
      frag.appendChild(mask);
    }
  });
  titleEl.textContent = "";
  titleEl.appendChild(frag);
  return attachTitleMotion(titleEl, getWhimsy, isCalm);
}

function applyCinData(el: Element) {
  const kind = el.getAttribute("data-cin");
  if (!kind) return;
  if (kind === "line") wrapLineIn(el, 0);
  else if (kind === "words") splitWordsIn(el, 0);
  else if (kind === "title" && el instanceof HTMLElement) {
    splitTitleIn(el, () => 0.5, () => false);
  }
}

export function useSectionReveal(rootRef?: RefObject<HTMLElement | null>) {
  const { whimsy, calm } = useMacOS();
  const whimsyRef = useRef(whimsy);
  const calmRef = useRef(calm);
  const titleCleanupsRef = useRef<(() => void)[]>([]);
  whimsyRef.current = whimsy;
  calmRef.current = calm;

  useEffect(() => {
    const root =
      rootRef?.current ?? document.getElementById("macos-portfolio") ?? document;
    const scope = root instanceof HTMLElement ? root : document;

    const getWhimsy = () => whimsyRef.current;
    const isCalm = () => calmRef.current;

    titleCleanupsRef.current.forEach((fn) => fn());
    titleCleanupsRef.current = [];

    scope.querySelectorAll("[data-cin]").forEach(applyCinData);

    const secIds = [
      "work",
      "reviews",
      "playground",
      "about",
      "life",
      "inspo",
      "contact",
    ];
    secIds.forEach((id) => {
      const sec = scope.querySelector(`#${id}`);
      if (!sec) return;
      sec.querySelectorAll(".eyebrow").forEach((el, i) => wrapLineIn(el, i));
      sec.querySelectorAll("h2.title").forEach((el) => {
        if (el instanceof HTMLElement) {
          const cleanup = splitTitleIn(el, getWhimsy, isCalm);
          if (cleanup) titleCleanupsRef.current.push(cleanup);
        }
      });
      if (!sec.querySelector(".sub .cin-word")) {
        sec.querySelectorAll(".sub").forEach((el) => splitWordsIn(el, 0));
      }
    });

    const revSec = scope.querySelector("#reviews");
    if (revSec) {
      const bq = revSec.querySelector(".rv-feature blockquote");
      if (bq) splitWordsIn(bq, 0);
      wrapLineIn(
        revSec.querySelector(".rv-feature figcaption > span:last-child"),
        2,
      );
      revSec.querySelectorAll("#rvRow .rv").forEach((card, i) => {
        (card as HTMLElement).style.setProperty("--ri", String(i));
        const p = card.querySelector("p");
        if (p) splitWordsIn(p, 0);
      });
    }

    const playSec = scope.querySelector("#playground");
    if (playSec) {
      playSec.querySelectorAll(".play-notes li").forEach((li, i) => {
        (li as HTMLElement).style.setProperty("--li", String(i));
        if (!li.querySelector(".cin-line")) {
          li.innerHTML = `<span class="cin-line" style="--li:${i}">${li.innerHTML}</span>`;
        }
      });
      playSec.querySelectorAll("#cc .mod").forEach((m, i) => {
        (m as HTMLElement).style.setProperty("--mi", String(i));
      });
    }

    const aboutSec = scope.querySelector("#about");
    if (aboutSec) {
      let bioW = 0;
      aboutSec.querySelectorAll(".bio p").forEach((p) => {
        bioW = splitWordsIn(p, Math.min(bioW, 18));
      });
      aboutSec.querySelectorAll(".groups .ghead").forEach((g, i) =>
        wrapLineIn(g, i),
      );
      aboutSec.querySelectorAll(".groups .list > li").forEach((li, i) => {
        (li as HTMLElement).style.setProperty("--ri", String(i));
      });
      wrapLineIn(aboutSec.querySelector(".marq-label"), 0);
    }

    const lifeSec = scope.querySelector("#life");
    if (lifeSec) {
      lifeSec.querySelectorAll(".life .app").forEach((app, i) => {
        (app as HTMLElement).style.setProperty("--ai", String(i));
        wrapLineIn(app.querySelector(".app-h > div"), i);
        const love = app.querySelector(".love");
        if (love) splitWordsIn(love, 0);
      });
      lifeSec.querySelectorAll(".also > *").forEach((ch, i) => {
        (ch as HTMLElement).style.setProperty("--chi", String(i));
      });
    }

    const inspoSec = scope.querySelector("#inspo");
    if (inspoSec) {
      inspoSec.querySelectorAll(".board .pin").forEach((pin, i) => {
        (pin as HTMLElement).style.setProperty("--pi", String(i));
        wrapLineIn(pin.querySelector("small"), 0);
        wrapLineIn(pin.querySelector("b"), 1);
        const p = pin.querySelector("p");
        if (p) splitWordsIn(p, 0);
      });
    }

    const contactSec = scope.querySelector("#contact");
    if (contactSec) {
      wrapLineIn(contactSec.querySelector(".vcard h3"), 0);
      wrapLineIn(contactSec.querySelector(".vcard .role"), 1);
      contactSec.querySelectorAll(".vcard .qa > *").forEach((el, i) => {
        (el as HTMLElement).style.setProperty("--qi", String(i));
      });
      contactSec.querySelectorAll(".vcard .list > li").forEach((li, i) => {
        (li as HTMLElement).style.setProperty("--li", String(i));
      });
    }

    const foot = scope.querySelector("footer");
    if (foot) {
      foot.querySelectorAll(".wrap > *").forEach((el, i) => {
        wrapLineIn(el, i);
        (el as HTMLElement).style.setProperty("--fi", String(i));
      });
    }

    const observeTargets: Element[] = [];
    const workEl = scope.querySelector("#work");
    if (workEl) observeTargets.push(workEl);
    for (const id of secIds) {
      if (id === "work") continue;
      const el = scope.querySelector(`#${id}`);
      if (el) observeTargets.push(el);
    }
    if (foot) observeTargets.push(foot);

    const workObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sec-in");
          } else if (entry.boundingClientRect.top > innerHeight * 0.6) {
            entry.target.classList.remove("sec-in");
          }
        });
      },
      { threshold: 0.08 },
    );

    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sec-in");
          } else if (entry.boundingClientRect.top > innerHeight * 0.65) {
            entry.target.classList.remove("sec-in");
          }
        });
      },
      { threshold: 0.08 },
    );

  const raf = requestAnimationFrame(() => {
      setTimeout(() => {
        if (workEl) workObs.observe(workEl);
        observeTargets.forEach((s) => {
          if (s !== workEl) secObs.observe(s);
        });
      }, 60);
    });

    return () => {
      cancelAnimationFrame(raf);
      workObs.disconnect();
      secObs.disconnect();
      titleCleanupsRef.current.forEach((fn) => fn());
    };
  }, [rootRef]);
}