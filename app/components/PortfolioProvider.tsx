"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import {
  DOOR_CATEGORIES,
  DoorCategory,
  FEATURED_PROJECTS,
  ProjectItem,
} from "../data/portfolio";
import { AbilityCardModal } from "./AbilityCardModal";
import { BackToTop } from "./BackToTop";
import { CommandPalette } from "./CommandPalette";
import { HireModal } from "./HireModal";
import { IntroCurtain } from "./IntroCurtain";
import { Navbar } from "./Navbar";
import { ProjectDrawer } from "./ProjectDrawer";
import { PullCord } from "./PullCord";
import { ResumeModal } from "./ResumeModal";
import { SiteFooter } from "./SiteFooter";

export type ThemeMode = "light" | "dark";
export type HomeSectionId = "home" | "works" | "projects" | "story" | "skills" | "contact";

interface PortfolioContextValue {
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  reducedMotion: boolean;
  activeHomeSection: HomeSectionId;
  setActiveHomeSection: (sec: HomeSectionId) => void;
  portalChromeHidden: boolean;
  setPortalChromeHidden: (v: boolean) => void;
  portalCurtainOpacity: number;
  setPortalCurtainOpacity: (v: number) => void;
  portalOverlayDoor: DoorCategory | null;
  returningDoorIndex: number | null;
  setReturningDoorIndex: (idx: number | null) => void;
  requestedEnterDoorIndex: number | null;
  requestEnterDoor: (index: number) => void;
  clearRequestedEnterDoor: () => void;
  triggerSingleDoorPortal: (door: DoorCategory, navigate: () => void) => void;
  triggerReturnToDoor: (doorIndex: number, navigate: () => void) => void;
  scheduleCurtainClear: (delayMs?: number) => void;
  abilityCardOpen: boolean;
  openAbilityCard: () => void;
  closeAbilityCard: () => void;
  hireModalOpen: boolean;
  openHireModal: () => void;
  closeHireModal: () => void;
  resumeModalOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  selectedProject: ProjectItem | null;
  openProjectDrawer: (project: ProjectItem, list?: ProjectItem[]) => void;
  closeProjectDrawer: () => void;
  copyToClipboard: (label: string, value: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}

function applyThemeToDom(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  if (mode === "dark") {
    document.documentElement.dataset.mode = "dark";
  } else {
    delete document.documentElement.dataset.mode;
  }
  try {
    localStorage.setItem("portfolio-theme-mode", mode);
  } catch {
    // Ignore storage failures
  }
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeThemeMode(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  return () => obs.disconnect();
}

function getThemeModeSnapshot(): ThemeMode {
  return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mode = useSyncExternalStore<ThemeMode>(
    subscribeThemeMode,
    getThemeModeSnapshot,
    () => "light",
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSectionId>("home");
  const [portalChromeHidden, setPortalChromeHidden] = useState(false);
  const [portalCurtainOpacity, setPortalCurtainOpacity] = useState(0);
  const [portalOverlayDoor, setPortalOverlayDoor] = useState<DoorCategory | null>(null);
  const [returningDoorIndex, setReturningDoorIndex] = useState<number | null>(null);
  const [requestedEnterDoorIndex, setRequestedEnterDoorIndex] = useState<number | null>(
    null,
  );

  const [abilityCardOpen, setAbilityCardOpen] = useState(false);
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [drawerList, setDrawerList] = useState<ProjectItem[]>(FEATURED_PROJECTS);
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const portalTimersRef = useRef<number[]>([]);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timers = portalTimersRef.current;
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, []);

  // Global Cmd+K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setMode = useCallback(
    (next: ThemeMode) => {
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => void;
      };
      if (!reducedMotion && typeof doc.startViewTransition === "function") {
        doc.startViewTransition(() => {
          flushSync(() => applyThemeToDom(next));
        });
      } else {
        applyThemeToDom(next);
      }
    },
    [reducedMotion],
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "dark" ? "light" : "dark");
  }, [mode, setMode]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const copyToClipboard = useCallback(
    (label: string, value: string) => {
      const fallbackCopy = () => {
        const el = document.createElement("textarea");
        el.value = value;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(() => showToast(`${label} copied: ${value}`))
          .catch(() => {
            fallbackCopy();
            showToast(`${label} copied: ${value}`);
          });
      } else {
        fallbackCopy();
        showToast(`${label} copied: ${value}`);
      }
    },
    [showToast],
  );

  const requestEnterDoor = useCallback((index: number) => {
    setRequestedEnterDoorIndex(index);
  }, []);

  const clearRequestedEnterDoor = useCallback(() => {
    setRequestedEnterDoorIndex(null);
  }, []);

  const scheduleCurtainClear = useCallback((delayMs = 120) => {
    const id = window.setTimeout(() => {
      setPortalCurtainOpacity(0);
      setPortalChromeHidden(false);
      setPortalOverlayDoor(null);
    }, delayMs);
    portalTimersRef.current.push(id);
  }, []);

  // Safety guard: whenever route pathname changes, ensure curtain clears cleanly
  // unless we are actively running the reverse zoom-out return animation on "/".
  useEffect(() => {
    if (pathname !== "/") {
      const id = window.setTimeout(() => {
        setPortalCurtainOpacity(0);
        setPortalChromeHidden(false);
        setPortalOverlayDoor(null);
      }, 120);
      return () => window.clearTimeout(id);
    }
    if (returningDoorIndex === null) {
      const id = window.setTimeout(() => {
        setPortalCurtainOpacity(0);
        setPortalChromeHidden(false);
        setPortalOverlayDoor(null);
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [pathname, returningDoorIndex]);

  const triggerSingleDoorPortal = useCallback(
    (door: DoorCategory, navigate: () => void) => {
      if (reducedMotion) {
        navigate();
        return;
      }
      for (const id of portalTimersRef.current) window.clearTimeout(id);
      portalTimersRef.current = [];
      setPortalOverlayDoor(door);
      setPortalChromeHidden(true);

      const t1 = window.setTimeout(() => setPortalCurtainOpacity(1), 420);
      const t2 = window.setTimeout(() => {
        navigate();
        setPortalOverlayDoor(null);
        setPortalChromeHidden(false);
        const t3 = window.setTimeout(() => setPortalCurtainOpacity(0), 100);
        portalTimersRef.current.push(t3);
      }, 760);
      portalTimersRef.current.push(t1, t2);
    },
    [reducedMotion],
  );

  const triggerReturnToDoor = useCallback(
    (doorIndex: number, navigate: () => void) => {
      if (reducedMotion) {
        navigate();
        return;
      }
      for (const id of portalTimersRef.current) window.clearTimeout(id);
      portalTimersRef.current = [];
      setPortalCurtainOpacity(1);
      const t1 = window.setTimeout(() => {
        setReturningDoorIndex(doorIndex);
        navigate();
        const t2 = window.setTimeout(() => setPortalCurtainOpacity(0), 140);
        portalTimersRef.current.push(t2);
      }, 220);
      portalTimersRef.current.push(t1);
    },
    [reducedMotion],
  );

  const openProjectDrawer = useCallback(
    (project: ProjectItem, list?: ProjectItem[]) => {
      lastTriggerRef.current = document.activeElement as HTMLElement | null;
      setDrawerList(list && list.length > 0 ? list : FEATURED_PROJECTS);
      setSelectedProject(project);
    },
    [],
  );

  const closeProjectDrawer = useCallback(() => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const isDark = mode === "dark";

  return (
    <PortfolioContext.Provider
      value={{
        mode,
        isDark,
        setMode,
        toggleMode,
        reducedMotion,
        activeHomeSection,
        setActiveHomeSection,
        portalChromeHidden,
        setPortalChromeHidden,
        portalCurtainOpacity,
        setPortalCurtainOpacity,
        portalOverlayDoor,
        returningDoorIndex,
        setReturningDoorIndex,
        requestedEnterDoorIndex,
        requestEnterDoor,
        clearRequestedEnterDoor,
        triggerSingleDoorPortal,
        triggerReturnToDoor,
        scheduleCurtainClear,
        abilityCardOpen,
        openAbilityCard: () => setAbilityCardOpen(true),
        closeAbilityCard: () => setAbilityCardOpen(false),
        hireModalOpen,
        openHireModal: () => setHireModalOpen(true),
        closeHireModal: () => setHireModalOpen(false),
        resumeModalOpen,
        openResumeModal: () => setResumeModalOpen(true),
        closeResumeModal: () => setResumeModalOpen(false),
        commandPaletteOpen,
        openCommandPalette: () => setCommandPaletteOpen(true),
        closeCommandPalette: () => setCommandPaletteOpen(false),
        selectedProject,
        openProjectDrawer,
        closeProjectDrawer,
        copyToClipboard,
      }}
    >
      <div className="relative flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-[var(--radius-control)] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>

        <IntroCurtain />
        <PullCord />
        <Navbar />

        {/* Portal Transition Overlay for Cross-Route Door Transitions */}
        {portalOverlayDoor && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[112] flex items-center justify-center bg-[#141212]/90 backdrop-blur-sm transition-opacity duration-300"
          >
            <div className="text-center text-[#E8E4E0]">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E8E4E0]/60">
                Entering Door 0{portalOverlayDoor.index + 1}
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
                {portalOverlayDoor.title}
              </p>
            </div>
          </div>
        )}

        {/* Portal Fade Curtain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[115] bg-[#141212] transition-opacity duration-300 ease-out"
          style={{ opacity: portalCurtainOpacity }}
        />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <BackToTop />

        {abilityCardOpen && (
          <AbilityCardModal onClose={() => setAbilityCardOpen(false)} />
        )}
        {hireModalOpen && (
          <HireModal
            open={hireModalOpen}
            onClose={() => setHireModalOpen(false)}
            onCopy={copyToClipboard}
          />
        )}
        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
        <ProjectDrawer
          project={selectedProject}
          projectList={drawerList}
          onSelectProject={(project) => setSelectedProject(project)}
          onClose={closeProjectDrawer}
        />
        <CommandPalette
          open={commandPaletteOpen}
          theme={mode}
          onToggleTheme={toggleMode}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenAbilityCard={() => setAbilityCardOpen(true)}
          onOpenHire={() => setHireModalOpen(true)}
          onClose={() => setCommandPaletteOpen(false)}
          onCopy={copyToClipboard}
          doorCategories={DOOR_CATEGORIES}
        />

        {/* Accessible Live Toast */}
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 transition-all duration-200 ${
            toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          {toast && (
            <div className="rounded-full border border-[var(--line)] bg-[var(--btn-bg)] px-4 py-2 font-mono text-xs font-medium text-[var(--btn-fg)] shadow-xl">
              {toast}
            </div>
          )}
        </div>
      </div>
    </PortfolioContext.Provider>
  );
}
