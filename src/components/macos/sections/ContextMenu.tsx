"use client";

import { useEffect, useRef } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";

export function ContextMenu() {
  const { contextMenu, gridVisible } = useMacOS();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contextMenu.open || !menuRef.current) return;
    const el = menuRef.current;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    el.style.left = `${Math.min(contextMenu.x, window.innerWidth - w - 8)}px`;
    el.style.top = `${Math.min(contextMenu.y, window.innerHeight - h - 8)}px`;
  }, [contextMenu.open, contextMenu.x, contextMenu.y]);

  return (
    <div
      className="menu ctx"
      id="ctx"
      role="menu"
      ref={menuRef}
      hidden={!contextMenu.open}
      onClick={(e) => e.stopPropagation()}
    >
      <button type="button" role="menuitem" data-cmd="spotlight">
        Spotlight… <kbd>⌘K</kbd>
      </button>
      <button type="button" role="menuitem" data-cmd="wallpaper">
        Change Wallpaper
      </button>
      <button type="button" role="menuitem" data-cmd="theme">
        Toggle Appearance
      </button>
      <button type="button" role="menuitem" data-cmd="grid">
        {gridVisible ? "Hide Layout Grid" : "Show Layout Grid"}
      </button>
      <hr />
      <button type="button" role="menuitem" data-cmd="copy">
        Copy Email Address
      </button>
      <button type="button" role="menuitem" data-cmd="aboutWin">
        Get Info
      </button>
      <hr />
      <div className="hint">Hold ⇧ for the browser&apos;s menu</div>
    </div>
  );
}