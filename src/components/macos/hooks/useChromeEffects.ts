"use client";

import { useEffect } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";

export function useChromeEffects() {
  const {
    spotlight,
    window: win,
    island,
    openSpotlight,
    closeSpotlight,
    closeMenus,
    openContextMenu,
    runCommand,
    closeWindow,
    navigateProject,
    setIslandExpanded,
    logoMenuOpen,
    contextMenu,
  } = useMacOS();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const cmdEl = target?.closest(".menu [data-cmd]");
      if (cmdEl instanceof HTMLElement && cmdEl.dataset.cmd) {
        closeMenus();
        runCommand(cmdEl.dataset.cmd);
        return;
      }
      if (!target?.closest(".menu")) closeMenus();
    };

    const onContextMenu = (e: MouseEvent) => {
      if (e.shiftKey) return;
      const target = e.target as Element | null;
      if (
        !matchMedia("(hover:hover) and (pointer:fine)").matches ||
        target?.closest("input, textarea, a, .window, .spot")
      ) {
        return;
      }
      e.preventDefault();
      closeMenus();
      openContextMenu(e.clientX, e.clientY);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (spotlight.open) closeSpotlight();
        else openSpotlight();
        return;
      }

      if (e.key === "Escape") {
        if (spotlight.open) {
          closeSpotlight();
          return;
        }
        if (logoMenuOpen || contextMenu.open) {
          closeMenus();
          return;
        }
        if (win.open) {
          closeWindow();
          return;
        }
        if (island.expanded) {
          setIslandExpanded(false);
        }
        return;
      }

      if (
        win.open &&
        win.kind === "project" &&
        win.projectIndex >= 0 &&
        !(e.target as Element | null)?.closest("input")
      ) {
        if (e.key === "ArrowRight") {
          navigateProject(1);
          e.preventDefault();
        }
        if (e.key === "ArrowLeft") {
          navigateProject(-1);
          e.preventDefault();
        }
      }
    };

    document.addEventListener("click", onClick);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [
    spotlight.open,
    win.open,
    win.kind,
    win.projectIndex,
    island.expanded,
    logoMenuOpen,
    contextMenu.open,
    openSpotlight,
    closeSpotlight,
    closeMenus,
    openContextMenu,
    runCommand,
    closeWindow,
    navigateProject,
    setIslandExpanded,
  ]);
}