"use client";

import { useEffect, type RefObject } from "react";

export function useWidgetDrag(heroRef: RefObject<HTMLElement | null>, whimsy: number) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    let zTop = 10;
    const cleanups: (() => void)[] = [];

    const widgets = hero.querySelectorAll<HTMLElement>(".widget");
    widgets.forEach((w) => {
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let lastX = 0;
      let dragging = false;
      let bounds: { minX: number; maxX: number; minY: number; maxY: number } | null =
        null;

      const base = () => (w.classList.contains("w-sticky") ? " rotate(var(--r))" : "");

      const onDown = (e: PointerEvent) => {
        if (!fine.matches || e.button !== 0) return;
        if ((e.target as Element).closest("button")) return;
        dragging = true;
        sx = lastX = e.clientX;
        sy = e.clientY;
        ox = +(w.dataset.x || 0);
        oy = +(w.dataset.y || 0);
        const hr = hero.getBoundingClientRect();
        const wr = w.getBoundingClientRect();
        bounds = {
          minX: hr.left - (wr.left - ox) + 8,
          maxX: hr.right - (wr.right - ox) - 8,
          minY: hr.top + 40 - (wr.top - oy),
          maxY: hr.bottom - (wr.bottom - oy) - 8,
        };
        w.setPointerCapture(e.pointerId);
        w.classList.add("dragging");
        w.style.zIndex = String(++zTop);
      };

      const onMove = (e: PointerEvent) => {
        if (!dragging || !bounds) return;
        const x = Math.min(bounds.maxX, Math.max(bounds.minX, ox + e.clientX - sx));
        const y = Math.min(bounds.maxY, Math.max(bounds.minY, oy + e.clientY - sy));
        const tilt = Math.max(
          -12,
          Math.min(12, (e.clientX - lastX) * 1.2 * (whimsy + 0.3)),
        );
        lastX = e.clientX;
        w.dataset.x = String(x);
        w.dataset.y = String(y);
        w.style.transform = `translate(${x}px,${y}px) rotate(${tilt}deg) scale(1.05)`;
      };

      const end = () => {
        if (!dragging) return;
        dragging = false;
        w.classList.remove("dragging");
        w.style.transform = `translate(${w.dataset.x || 0}px,${w.dataset.y || 0}px)${base()}`;
      };

      w.addEventListener("pointerdown", onDown);
      w.addEventListener("pointermove", onMove);
      w.addEventListener("pointerup", end);
      w.addEventListener("pointercancel", end);
      cleanups.push(() => {
        w.removeEventListener("pointerdown", onDown);
        w.removeEventListener("pointermove", onMove);
        w.removeEventListener("pointerup", end);
        w.removeEventListener("pointercancel", end);
      });
    });

    const onFineChange = () => {
      hero.querySelectorAll<HTMLElement>(".widget").forEach((w) => {
        w.style.transform = "";
        delete w.dataset.x;
        delete w.dataset.y;
      });
    };
    fine.addEventListener?.("change", onFineChange);
    cleanups.push(() => fine.removeEventListener?.("change", onFineChange));

    return () => cleanups.forEach((fn) => fn());
  }, [heroRef, whimsy]);
}