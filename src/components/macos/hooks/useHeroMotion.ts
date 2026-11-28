"use client";

import { useEffect, useRef, type RefObject } from "react";
import { macosSite } from "@/data/macos";

function wrapWordsIn(el: Element) {
  const walk = (node: Node) => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      let wordIdx = 0;
      node.textContent?.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const outer = document.createElement("span");
          outer.className = "cin-word";
          const inner = document.createElement("span");
          inner.className = "cin-w";
          inner.style.setProperty("--wi", String(wordIdx++));
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
      });
      (node as ChildNode).replaceWith(frag);
    } else if (node.nodeType === 1) {
      [...node.childNodes].forEach(walk);
    }
  };
  walk(el);
}

export function useHeroMotion(
  heroRef: RefObject<HTMLElement | null>,
  whimsy: number,
  calm: boolean,
) {
  const whimsyRef = useRef(whimsy);
  const calmRef = useRef(calm);
  whimsyRef.current = whimsy;
  calmRef.current = calm;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    const eyebrowEl = hero.querySelector(".eyebrow");
    if (eyebrowEl && !eyebrowEl.querySelector(".cin-line")) {
      eyebrowEl.innerHTML = `<span class="cin-line">${eyebrowEl.innerHTML}</span>`;
    }

    const nameEl = hero.querySelector("#name");
    let charIdx = 0;
    if (nameEl && !nameEl.querySelector(".char-mask")) {
      nameEl.innerHTML = [...macosSite.name]
        .map((ch) =>
          ch === " "
            ? '<span class="sp" aria-hidden="true"> </span>'
            : `<span class="char-mask" aria-hidden="true"><span class="char-in" style="--i:${charIdx++}">${ch}</span></span>`,
        )
        .join("");
    }

    const ledeEl = hero.querySelector(".lede");
    if (ledeEl && !ledeEl.querySelector(".cin-word")) {
      wrapWordsIn(ledeEl);
    }

    hero.querySelectorAll(".hero-meta > span").forEach((s, i) => {
      (s as HTMLElement).style.setProperty("--mi", String(i));
    });

    const letters = nameEl
      ? [...nameEl.querySelectorAll<HTMLElement>(".char-mask")]
      : [];

    const playHeroReveal = () => {
      hero.classList.remove("hero-in");
      void hero.offsetWidth;
      requestAnimationFrame(() => {
        setTimeout(() => hero.classList.add("hero-in"), 45);
      });
    };
    playHeroReveal();

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) playHeroReveal();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!fine.matches || calmRef.current) return;
      const w = whimsyRef.current;
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(
          e.clientX - (r.left + r.width / 2),
          e.clientY - (r.top + r.height / 2),
        );
        const t = Math.max(0, 1 - d / 260);
        l.style.fontWeight = String(
          Math.round(700 + 200 * t - 400 * (1 - t) * w * 0.6),
        );
        l.style.transform = `translateY(${-t * 14 * w * 2}px) scale(${1 + t * 0.06 * w * 2})`;
      });
    };

    const onPointerLeave = () => {
      letters.forEach((l) => {
        l.style.fontWeight = "";
        l.style.transform = "";
      });
    };

    const boingHandlers: Array<{ el: HTMLElement; fn: () => void }> = [];
    letters.forEach((l) => {
      const fn = () => {
        l.classList.remove("boing");
        void l.offsetWidth;
        l.classList.add("boing");
      };
      l.addEventListener("click", fn);
      boingHandlers.push({ el: l, fn });
    });

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    addEventListener("pageshow", onPageShow);

    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      removeEventListener("pageshow", onPageShow);
      boingHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn));
    };
  }, [heroRef]);
}