"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  accents,
  macosProjects,
  macosSite,
  sectionCopy,
  type MacOSProject,
} from "@/data/macos";

export type ThemeMode = "light" | "dark" | "auto";
export type IslandIcon = "dot" | "moon" | "check";
export type WorkFilter = "all" | "Web" | "Mobile" | "Backend" | "AI";

export type MacOSNotification = {
  id: string;
  title: string;
  body: string;
  color: string;
};

type IslandState = {
  text: string;
  icon: IslandIcon;
  expanded: boolean;
};

type WindowState = {
  open: boolean;
  kind: "project" | "about";
  projectIndex: number;
  zoomed: boolean;
  translate: { x: number; y: number };
  minimizedIndex: number | null;
};

type SpotlightState = {
  open: boolean;
  query: string;
  selectedIndex: number;
};

type ContextMenuState = {
  open: boolean;
  x: number;
  y: number;
};

export type MacOSContextValue = {
  theme: ThemeMode;
  accent: string;
  whimsy: number;
  calm: boolean;
  gridVisible: boolean;
  focusMode: boolean;
  wallIndex: number;
  jiggle: boolean;
  currentSection: string;
  island: IslandState;
  window: WindowState;
  spotlight: SpotlightState;
  workFilter: WorkFilter;
  logoMenuOpen: boolean;
  contextMenu: ContextMenuState;
  notifications: MacOSNotification[];
  projects: MacOSProject[];
  macosSite: typeof macosSite;
  sectionCopy: typeof sectionCopy;
  accents: typeof accents;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setAccent: (color: string) => void;
  setWhimsy: (value: number) => void;
  setCalm: (on: boolean) => void;
  toggleGrid: () => void;
  setFocusMode: (on: boolean) => void;
  cycleWallpaper: () => void;
  setJiggle: (on: boolean) => void;
  setCurrentSection: (section: string) => void;
  setIslandExpanded: (expanded: boolean) => void;
  flashIsland: (text: string) => void;
  scrollToSection: (id: string) => void;
  openProject: (index: number) => void;
  openAbout: () => void;
  closeWindow: () => void;
  minimizeWindow: () => void;
  restoreMinimized: () => void;
  navigateProject: (delta: number) => void;
  toggleZoom: () => void;
  setWindowTranslate: (x: number, y: number) => void;
  setWorkFilter: (filter: WorkFilter) => void;
  copyEmail: () => Promise<void>;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  setSpotlightQuery: (query: string) => void;
  setSpotlightSelected: (index: number) => void;
  runCommand: (cmd: string) => void;
  setLogoMenuOpen: (open: boolean) => void;
  openContextMenu: (x: number, y: number) => void;
  closeMenus: () => void;
  notify: (title: string, body: string, color?: string) => void;
  dismissNote: (id: string) => void;
  focusMessageInput: () => void;
};

const MacOSContext = createContext<MacOSContextValue | null>(null);

function sessionStorageGet(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function sessionStorageSet(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function defaultIslandText(focusMode: boolean, section: string): string {
  return focusMode
    ? "Focus is on · notifications silenced"
    : (sectionCopy[section] ?? sectionCopy.home);
}

function defaultIslandIcon(focusMode: boolean): IslandIcon {
  return focusMode ? "moon" : "dot";
}

let notificationSeq = 0;

export function MacOSProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("auto");
  const [accent, setAccentState] = useState<string>(accents[0][1]);
  const [whimsy, setWhimsyState] = useState(0.5);
  const [calm, setCalmState] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [focusMode, setFocusModeState] = useState(false);
  const [wallIndex, setWallIndex] = useState(0);
  const [jiggle, setJiggleState] = useState(false);
  const [currentSection, setCurrentSectionState] = useState("home");
  const [island, setIsland] = useState<IslandState>({
    text: sectionCopy.home,
    icon: "dot",
    expanded: false,
  });
  const [windowState, setWindowState] = useState<WindowState>({
    open: false,
    kind: "project",
    projectIndex: 0,
    zoomed: false,
    translate: { x: 0, y: 0 },
    minimizedIndex: null,
  });
  const [spotlight, setSpotlight] = useState<SpotlightState>({
    open: false,
    query: "",
    selectedIndex: 0,
  });
  const [workFilter, setWorkFilterState] = useState<WorkFilter>("all");
  const [logoMenuOpen, setLogoMenuOpenState] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    open: false,
    x: 0,
    y: 0,
  });
  const [notifications, setNotifications] = useState<MacOSNotification[]>([]);

  const flashTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const islandSwapRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "auto") {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.style.setProperty("--whimsy", String(whimsy));
  }, [whimsy]);

  useEffect(() => {
    document.documentElement.classList.toggle("calm", calm);
  }, [calm]);

  useEffect(() => {
    const gridOv = document.getElementById("gridov");
    gridOv?.classList.toggle("on", gridVisible);
  }, [gridVisible]);

  useEffect(() => {
    const widgets = document.getElementById("widgets");
    widgets?.classList.toggle("jiggle", jiggle);
  }, [jiggle]);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (hero) hero.dataset.wall = String(wallIndex);
  }, [wallIndex]);

  useEffect(() => {
    if (flashTimeoutRef.current) return;
    setIsland((prev) => ({
      ...prev,
      text: defaultIslandText(focusMode, currentSection),
      icon: defaultIslandIcon(focusMode),
    }));
  }, [focusMode, currentSection]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const isDark = useCallback(() => {
    const html = document.documentElement;
    if (html.dataset.theme) return html.dataset.theme === "dark";
    return matchMedia("(prefers-color-scheme: dark)").matches;
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState(isDark() ? "light" : "dark");
  }, [isDark]);

  const setAccent = useCallback((color: string) => {
    setAccentState(color);
  }, []);

  const setWhimsy = useCallback((value: number) => {
    setWhimsyState(Math.max(0, Math.min(1, value)));
  }, []);

  const setCalm = useCallback((on: boolean) => {
    setCalmState(on);
  }, []);

  const toggleGrid = useCallback(() => {
    setGridVisible((v) => !v);
  }, []);

  const setFocusMode = useCallback((on: boolean) => {
    setFocusModeState(on);
  }, []);

  const cycleWallpaper = useCallback(() => {
    setWallIndex((i) => (i + 1) % 4);
  }, []);

  const setJiggle = useCallback((on: boolean) => {
    setJiggleState(on);
  }, []);

  const setCurrentSection = useCallback((section: string) => {
    setCurrentSectionState(section);
  }, []);

  const setIslandExpanded = useCallback((expanded: boolean) => {
    setIsland((prev) => ({ ...prev, expanded }));
  }, []);

  const flashIsland = useCallback(
    (text: string) => {
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      if (islandSwapRef.current) clearTimeout(islandSwapRef.current);
      setIsland((prev) => ({ ...prev, text, icon: "check" }));
      flashTimeoutRef.current = setTimeout(() => {
        flashTimeoutRef.current = null;
        setIsland((prev) => ({
          ...prev,
          text: defaultIslandText(focusMode, currentSection),
          icon: defaultIslandIcon(focusMode),
        }));
      }, 2200);
    },
    [focusMode, currentSection],
  );

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({
        behavior: document.documentElement.classList.contains("calm")
          ? "auto"
          : "smooth",
      });
    },
    [],
  );

  const notify = useCallback(
    (title: string, body: string, color = "#0a7cff") => {
      if (focusMode) return;
      const id = `note-${++notificationSeq}`;
      setNotifications((prev) => [{ id, title, body, color }, ...prev]);
    },
    [focusMode],
  );

  const dismissNote = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const openProject = useCallback(
    (index: number) => {
      setWindowState((prev) => ({
        open: true,
        kind: "project",
        projectIndex: index,
        zoomed: false,
        translate: { x: 0, y: 0 },
        minimizedIndex:
          prev.minimizedIndex === index ? null : prev.minimizedIndex,
      }));
      document.documentElement.style.overflow = "hidden";
      if (!sessionStorageGet("seenArrows")) {
        sessionStorageSet("seenArrows", "1");
        setTimeout(
          () =>
            notify(
              "Tip",
              "Press ← or → to flip through projects without closing the window.",
              "#ff9f0a",
            ),
          1600,
        );
      }
    },
    [notify],
  );

  const openAbout = useCallback(() => {
    setWindowState({
      open: true,
      kind: "about",
      projectIndex: -1,
      zoomed: false,
      translate: { x: 0, y: 0 },
      minimizedIndex: null,
    });
    document.documentElement.style.overflow = "hidden";
  }, []);

  const closeWindow = useCallback(() => {
    setWindowState((prev) => ({
      ...prev,
      open: false,
      zoomed: false,
      translate: { x: 0, y: 0 },
    }));
    document.documentElement.style.overflow = "";
  }, []);

  const minimizeWindow = useCallback(() => {
    setWindowState((prev) => {
      if (prev.kind !== "project" || prev.projectIndex < 0) {
        document.documentElement.style.overflow = "";
        return {
          ...prev,
          open: false,
          zoomed: false,
          translate: { x: 0, y: 0 },
        };
      }
      const p = macosProjects[prev.projectIndex];
      notify(
        p.name,
        "Minimized. Tap the name in the menu bar to restore.",
        p.c1,
      );
      document.documentElement.style.overflow = "";
      return {
        ...prev,
        open: false,
        minimizedIndex: prev.projectIndex,
      };
    });
  }, [notify]);

  const restoreMinimized = useCallback(() => {
    setWindowState((prev) => {
      if (prev.minimizedIndex == null) return prev;
      const idx = prev.minimizedIndex;
      document.documentElement.style.overflow = "hidden";
      return {
        open: true,
        kind: "project",
        projectIndex: idx,
        zoomed: false,
        translate: { x: 0, y: 0 },
        minimizedIndex: null,
      };
    });
  }, []);

  const navigateProject = useCallback((delta: number) => {
    setWindowState((prev) => {
      if (!prev.open || prev.kind !== "project") return prev;
      const next =
        (prev.projectIndex + delta + macosProjects.length) %
        macosProjects.length;
      return {
        ...prev,
        projectIndex: next,
        translate: { x: 0, y: 0 },
      };
    });
  }, []);

  const toggleZoom = useCallback(() => {
    setWindowState((prev) => ({ ...prev, zoomed: !prev.zoomed }));
  }, []);

  const setWindowTranslate = useCallback((x: number, y: number) => {
    setWindowState((prev) => ({
      ...prev,
      translate: { x, y },
    }));
  }, []);

  const setWorkFilter = useCallback((filter: WorkFilter) => {
    setWorkFilterState(filter);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(macosSite.email);
      flashIsland("Email copied to clipboard");
    } catch {
      const mailText = document.getElementById("mailText");
      if (mailText) {
        const range = document.createRange();
        range.selectNodeContents(mailText);
        const sel = getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      flashIsland("Email selected. Press ⌘C to copy");
    }
  }, [flashIsland]);

  const openSpotlight = useCallback(() => {
    setSpotlight({ open: true, query: "", selectedIndex: 0 });
  }, []);

  const closeSpotlight = useCallback(() => {
    setSpotlight((prev) => ({ ...prev, open: false }));
  }, []);

  const setSpotlightQuery = useCallback((query: string) => {
    setSpotlight((prev) => ({ ...prev, query, selectedIndex: 0 }));
  }, []);

  const setSpotlightSelected = useCallback((index: number) => {
    setSpotlight((prev) => ({ ...prev, selectedIndex: index }));
  }, []);

  const focusMessageInput = useCallback(() => {
    setTimeout(() => {
      document.getElementById("msgIn")?.focus({ preventScroll: true });
    }, 600);
  }, []);

  const runCommand = useCallback(
    (cmd: string) => {
      setLogoMenuOpenState(false);
      setContextMenu((m) => ({ ...m, open: false }));
      switch (cmd) {
        case "aboutWin":
          openAbout();
          break;
        case "settings":
          scrollToSection("playground");
          break;
        case "spotlight":
          openSpotlight();
          break;
        case "wallpaper":
          cycleWallpaper();
          break;
        case "theme":
          toggleTheme();
          break;
        case "copy":
          void copyEmail();
          break;
        case "contact":
          scrollToSection("contact");
          focusMessageInput();
          break;
        case "grid":
          toggleGrid();
          break;
        default:
          break;
      }
    },
    [
      openAbout,
      scrollToSection,
      openSpotlight,
      cycleWallpaper,
      toggleTheme,
      copyEmail,
      focusMessageInput,
      toggleGrid,
    ],
  );

  const setLogoMenuOpen = useCallback((open: boolean) => {
    setLogoMenuOpenState(open);
  }, []);

  const openContextMenu = useCallback((x: number, y: number) => {
    setContextMenu({ open: true, x, y });
    setLogoMenuOpenState(false);
  }, []);

  const closeMenus = useCallback(() => {
    setLogoMenuOpenState(false);
    setContextMenu((m) => ({ ...m, open: false }));
  }, []);

  const value = useMemo<MacOSContextValue>(
    () => ({
      theme,
      accent,
      whimsy,
      calm,
      gridVisible,
      focusMode,
      wallIndex,
      jiggle,
      currentSection,
      island,
      window: windowState,
      spotlight,
      workFilter,
      logoMenuOpen,
      contextMenu,
      notifications,
      projects: macosProjects,
      macosSite,
      sectionCopy,
      accents,
      setTheme,
      toggleTheme,
      setAccent,
      setWhimsy,
      setCalm,
      toggleGrid,
      setFocusMode,
      cycleWallpaper,
      setJiggle,
      setCurrentSection,
      setIslandExpanded,
      flashIsland,
      scrollToSection,
      openProject,
      openAbout,
      closeWindow,
      minimizeWindow,
      restoreMinimized,
      navigateProject,
      toggleZoom,
      setWindowTranslate,
      setWorkFilter,
      copyEmail,
      openSpotlight,
      closeSpotlight,
      setSpotlightQuery,
      setSpotlightSelected,
      runCommand,
      setLogoMenuOpen,
      openContextMenu,
      closeMenus,
      notify,
      dismissNote,
      focusMessageInput,
    }),
    [
      theme,
      accent,
      whimsy,
      calm,
      gridVisible,
      focusMode,
      wallIndex,
      jiggle,
      currentSection,
      island,
      windowState,
      spotlight,
      workFilter,
      logoMenuOpen,
      contextMenu,
      notifications,
      setTheme,
      toggleTheme,
      setAccent,
      setWhimsy,
      setCalm,
      toggleGrid,
      setFocusMode,
      cycleWallpaper,
      setJiggle,
      setCurrentSection,
      setIslandExpanded,
      flashIsland,
      scrollToSection,
      openProject,
      openAbout,
      closeWindow,
      minimizeWindow,
      restoreMinimized,
      navigateProject,
      toggleZoom,
      setWindowTranslate,
      setWorkFilter,
      copyEmail,
      openSpotlight,
      closeSpotlight,
      setSpotlightQuery,
      setSpotlightSelected,
      runCommand,
      setLogoMenuOpen,
      openContextMenu,
      closeMenus,
      notify,
      dismissNote,
      focusMessageInput,
    ],
  );

  return (
    <MacOSContext.Provider value={value}>{children}</MacOSContext.Provider>
  );
}

export function useMacOS(): MacOSContextValue {
  const ctx = useContext(MacOSContext);
  if (!ctx) {
    throw new Error("useMacOS must be used within MacOSProvider");
  }
  return ctx;
}