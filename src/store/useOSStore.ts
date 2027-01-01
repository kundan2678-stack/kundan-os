import { create } from 'zustand';
import type { AppId } from '../data/portfolioData';
import type { AmbientMode } from '../utils/sound';

export type WallpaperId =
  | 'starry-coast'
  | 'sequoia-dusk'
  | 'sonoma-horizon'
  | 'ventura-bloom'
  | 'monterey-canyon'
  | 'alpine-midnight'
  | 'deep-space-mesh'
  | 'minimal-obsidian';

export interface OSTheme {
  wallpaper: WallpaperId;
  glassOpacity: number;
  glassBlur: number;
  widgetsVisible: boolean;
  glassTint: 'dark' | 'light';
  soundEnabled: boolean;
  doNotDisturb: boolean;
  dynamicWallpaper: boolean;
  ambientMode: AmbientMode;
}

export interface WindowGeometry {
  x: number;
  y: number;
}

export interface WindowDimensions {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowGeometry;
  size: WindowDimensions;
  defaultPosition: WindowGeometry;
  defaultSize: WindowDimensions;
  minSize: WindowDimensions;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning';
}

export type FinderSection =
  | 'home'
  | 'applications'
  | 'projects'
  | 'documents'
  | 'downloads'
  | 'recent'
  | 'portfolio';

const THEME_STORAGE_KEY = 'kundan-os:theme:v2';

const DEFAULT_THEME: OSTheme = {
  wallpaper: 'starry-coast',
  glassOpacity: 0.72,
  glassBlur: 24,
  widgetsVisible: true,
  glassTint: 'dark',
  soundEnabled: true,
  doNotDisturb: false,
  dynamicWallpaper: true,
  ambientMode: 'off',
};

function loadSavedTheme(): OSTheme {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_THEME;
    const parsed = JSON.parse(raw) as Partial<OSTheme>;
    return {
      ...DEFAULT_THEME,
      ...parsed,
      // Always start ambient audio off on page load to respect browser autoplay rules
      ambientMode: 'off',
    };
  } catch {
    return DEFAULT_THEME;
  }
}

function persistTheme(theme: OSTheme): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // Ignore storage quota errors
  }
}

export function clampWindowPosition(
  pos: WindowGeometry,
  size: WindowDimensions
): WindowGeometry {
  if (typeof window === 'undefined') return pos;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const menuBarHeight = 30;
  const dockSafeBottom = 46;
  const minVisibleX = 120;

  const minX = -(size.width - minVisibleX);
  const maxX = Math.max(12, vw - minVisibleX);
  const minY = menuBarHeight + 4;
  const maxY = Math.max(minY, vh - dockSafeBottom);

  return {
    x: Math.min(Math.max(pos.x, minX), maxX),
    y: Math.min(Math.max(pos.y, minY), maxY),
  };
}

function getSafeInitialGeometry(
  preferred: WindowGeometry,
  size: WindowDimensions,
  minSize: WindowDimensions
): { position: WindowGeometry; size: WindowDimensions } {
  if (typeof window === 'undefined') {
    return { position: preferred, size };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const menuBarHeight = 30;
  const dockClearance = 100;
  const widgetReserve = vw >= 1200 ? 388 : 20;

  const maxAvailableWidth = Math.max(minSize.width, vw - widgetReserve - 24);
  const safeWidth = Math.min(size.width, maxAvailableWidth);
  const maxAvailableHeight = Math.max(
    minSize.height,
    vh - menuBarHeight - dockClearance - 24
  );
  const safeHeight = Math.min(size.height, maxAvailableHeight);

  const maxX = Math.max(16, vw - widgetReserve - safeWidth - 8);
  const x = Math.min(Math.max(16, preferred.x), maxX);
  const maxY = Math.max(menuBarHeight + 12, vh - dockClearance - safeHeight);
  const y = Math.min(Math.max(preferred.y, menuBarHeight + 14), maxY);

  return {
    position: { x, y },
    size: { width: safeWidth, height: safeHeight },
  };
}

function createInitialWindows(): Record<AppId, WindowState> {
  const configs: Array<{
    id: AppId;
    title: string;
    pos: WindowGeometry;
    size: WindowDimensions;
    minSize: WindowDimensions;
  }> = [
    {
      id: 'finder',
      title: 'Finder',
      pos: { x: 36, y: 50 },
      size: { width: 920, height: 560 },
      minSize: { width: 600, height: 420 },
    },
    {
      id: 'ai',
      title: 'KUNDAN AI — Personal Portfolio Assistant',
      pos: { x: 54, y: 56 },
      size: { width: 920, height: 575 },
      minSize: { width: 580, height: 430 },
    },
    {
      id: 'notes',
      title: 'Notes',
      pos: { x: 72, y: 62 },
      size: { width: 900, height: 555 },
      minSize: { width: 580, height: 410 },
    },
    {
      id: 'projects',
      title: 'Projects',
      pos: { x: 48, y: 52 },
      size: { width: 920, height: 575 },
      minSize: { width: 600, height: 430 },
    },
    {
      id: 'experience',
      title: 'Experience',
      pos: { x: 90, y: 68 },
      size: { width: 780, height: 530 },
      minSize: { width: 520, height: 390 },
    },
    {
      id: 'skills',
      title: 'Skills & Tech Stack',
      pos: { x: 84, y: 66 },
      size: { width: 830, height: 540 },
      minSize: { width: 560, height: 400 },
    },
    {
      id: 'achievements',
      title: 'Achievements & Milestones',
      pos: { x: 108, y: 74 },
      size: { width: 780, height: 520 },
      minSize: { width: 520, height: 380 },
    },
    {
      id: 'education',
      title: 'Education & Certifications',
      pos: { x: 114, y: 76 },
      size: { width: 780, height: 520 },
      minSize: { width: 520, height: 380 },
    },
    {
      id: 'resume',
      title: 'Resume Viewer — Kundan Suthar',
      pos: { x: 76, y: 54 },
      size: { width: 800, height: 570 },
      minSize: { width: 540, height: 420 },
    },
    {
      id: 'terminal',
      title: 'Terminal — kundan@macos ~',
      pos: { x: 104, y: 80 },
      size: { width: 740, height: 470 },
      minSize: { width: 480, height: 320 },
    },
    {
      id: 'mail',
      title: 'Mail — Contact Kundan',
      pos: { x: 120, y: 72 },
      size: { width: 780, height: 530 },
      minSize: { width: 540, height: 420 },
    },
    {
      id: 'settings',
      title: 'System Settings',
      pos: { x: 132, y: 80 },
      size: { width: 740, height: 500 },
      minSize: { width: 540, height: 400 },
    },
  ];

  const record = {} as Record<AppId, WindowState>;
  for (const cfg of configs) {
    const safe = getSafeInitialGeometry(cfg.pos, cfg.size, cfg.minSize);
    record[cfg.id] = {
      id: cfg.id,
      title: cfg.title,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      position: safe.position,
      size: safe.size,
      defaultPosition: { ...cfg.pos },
      defaultSize: { ...cfg.size },
      minSize: { ...cfg.minSize },
    };
  }
  return record;
}

interface OpenAppOptions {
  projectId?: string | null;
  skill?: string | null;
  finderSection?: FinderSection;
  aiPrompt?: string | null;
  noteId?: string | null;
}

interface OSStore {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  highestZIndex: number;
  bouncingAppId: AppId | null;
  selectedProjectId: string | null;
  highlightedSkill: string | null;
  finderSection: FinderSection;
  pendingAIPrompt: string | null;
  selectedNoteId: string;
  scratchNoteSignal: number;
  mailHasUnreadBadge: boolean;
  theme: OSTheme;
  bootComplete: boolean;
  bootKey: number;
  spotlightOpen: boolean;
  launcherOpen: boolean;
  missionControlOpen: boolean;
  aboutModalOpen: boolean;
  shortcutsModalOpen: boolean;
  guidedTourStep: number | null;
  confettiBurstId: number;
  toasts: ToastMessage[];

  openApp: (id: AppId, options?: OpenAppOptions) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  toggleMaximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  updateWindowPosition: (id: AppId, pos: WindowGeometry) => void;
  updateWindowSize: (
    id: AppId,
    size: WindowDimensions,
    pos?: WindowGeometry
  ) => void;
  tileWindows: () => void;
  cascadeWindows: () => void;
  minimizeAll: () => void;
  closeAll: () => void;
  resetWindowLayout: () => void;
  setTheme: (partial: Partial<OSTheme>) => void;
  setBootComplete: (done: boolean) => void;
  replayBoot: () => void;
  setSpotlightOpen: (open: boolean) => void;
  setLauncherOpen: (open: boolean) => void;
  setMissionControlOpen: (open: boolean) => void;
  setAboutModalOpen: (open: boolean) => void;
  setShortcutsModalOpen: (open: boolean) => void;
  startGuidedTour: () => void;
  setGuidedTourStep: (step: number | null) => void;
  setSelectedProjectId: (id: string | null) => void;
  setHighlightedSkill: (skill: string | null) => void;
  setFinderSection: (section: FinderSection) => void;
  setPendingAIPrompt: (prompt: string | null) => void;
  setSelectedNoteId: (id: string) => void;
  requestNewScratchNote: () => void;
  triggerConfetti: () => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useOSStore = create<OSStore>((set, get) => ({
  windows: createInitialWindows(),
  activeWindowId: null,
  highestZIndex: 15,
  bouncingAppId: null,
  selectedProjectId: null,
  highlightedSkill: null,
  finderSection: 'applications',
  pendingAIPrompt: null,
  selectedNoteId: 'who-am-i',
  scratchNoteSignal: 0,
  mailHasUnreadBadge: true,
  theme: loadSavedTheme(),
  bootComplete: false,
  bootKey: 1,
  spotlightOpen: false,
  launcherOpen: false,
  missionControlOpen: false,
  aboutModalOpen: false,
  shortcutsModalOpen: false,
  guidedTourStep: null,
  confettiBurstId: 0,
  toasts: [],

  openApp: (id, options) => {
    const state = get();
    const target = state.windows[id];
    const nextZ = state.highestZIndex + 1;
    const wasClosedOrMinimized = !target.isOpen || target.isMinimized;

    const safe = getSafeInitialGeometry(
      target.position,
      target.size,
      target.minSize
    );

    set((prev) => ({
      windows: {
        ...prev.windows,
        [id]: {
          ...prev.windows[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
          position: target.isOpen
            ? clampWindowPosition(target.position, target.size)
            : safe.position,
          size: target.isOpen ? target.size : safe.size,
        },
      },
      activeWindowId: id,
      highestZIndex: nextZ,
      launcherOpen: false,
      missionControlOpen: false,
      bouncingAppId: wasClosedOrMinimized ? id : prev.bouncingAppId,
      mailHasUnreadBadge: id === 'mail' ? false : prev.mailHasUnreadBadge,
      selectedProjectId:
        options?.projectId !== undefined
          ? options.projectId
          : prev.selectedProjectId,
      highlightedSkill:
        options?.skill !== undefined ? options.skill : prev.highlightedSkill,
      finderSection: options?.finderSection ?? prev.finderSection,
      pendingAIPrompt:
        options?.aiPrompt !== undefined
          ? options.aiPrompt
          : prev.pendingAIPrompt,
      selectedNoteId: options?.noteId ?? prev.selectedNoteId,
    }));

    if (wasClosedOrMinimized) {
      window.setTimeout(() => {
        if (get().bouncingAppId === id) {
          set({ bouncingAppId: null });
        }
      }, 720);
    }
  },

  closeWindow: (id) => {
    set((prev) => {
      const updated = {
        ...prev.windows,
        [id]: {
          ...prev.windows[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
      const remaining = Object.values(updated)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      return {
        windows: updated,
        activeWindowId: remaining[0]?.id ?? null,
        selectedProjectId: id === 'projects' ? null : prev.selectedProjectId,
      };
    });
  },

  minimizeWindow: (id) => {
    set((prev) => {
      const updated = {
        ...prev.windows,
        [id]: {
          ...prev.windows[id],
          isMinimized: true,
        },
      };
      const remaining = Object.values(updated)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      return {
        windows: updated,
        activeWindowId: remaining[0]?.id ?? null,
      };
    });
  },

  toggleMaximizeWindow: (id) => {
    const nextZ = get().highestZIndex + 1;
    set((prev) => ({
      windows: {
        ...prev.windows,
        [id]: {
          ...prev.windows[id],
          isMaximized: !prev.windows[id].isMaximized,
          isMinimized: false,
          zIndex: nextZ,
        },
      },
      activeWindowId: id,
      highestZIndex: nextZ,
    }));
  },

  focusWindow: (id) => {
    const state = get();
    if (
      state.activeWindowId === id &&
      state.windows[id].zIndex === state.highestZIndex
    ) {
      return;
    }
    const nextZ = state.highestZIndex + 1;
    set((prev) => ({
      windows: {
        ...prev.windows,
        [id]: {
          ...prev.windows[id],
          zIndex: nextZ,
          isMinimized: false,
        },
      },
      activeWindowId: id,
      highestZIndex: nextZ,
    }));
  },

  updateWindowPosition: (id, pos) => {
    set((prev) => {
      const win = prev.windows[id];
      const clamped = clampWindowPosition(pos, win.size);
      return {
        windows: {
          ...prev.windows,
          [id]: {
            ...win,
            position: clamped,
          },
        },
      };
    });
  },

  updateWindowSize: (id, size, pos) => {
    set((prev) => {
      const win = prev.windows[id];
      const nextSize = {
        width: Math.max(win.minSize.width, size.width),
        height: Math.max(win.minSize.height, size.height),
      };
      const nextPos = pos ? clampWindowPosition(pos, nextSize) : win.position;
      return {
        windows: {
          ...prev.windows,
          [id]: {
            ...win,
            size: nextSize,
            position: nextPos,
          },
        },
      };
    });
  },

  tileWindows: () => {
    const state = get();
    const open = Object.values(state.windows).filter(
      (w) => w.isOpen && !w.isMinimized
    );
    if (open.length === 0) {
      state.pushToast({
        title: 'No Open Windows',
        description: 'Open one or more apps from the Dock to tile them.',
        variant: 'info',
      });
      return;
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const topOffset = 40;
    const bottomDock = 96;
    const rightSpace = state.theme.widgetsVisible && vw >= 1200 ? 386 : 16;
    const areaWidth = Math.max(540, vw - rightSpace - 16);
    const areaHeight = Math.max(360, vh - topOffset - bottomDock);

    const cols = open.length === 1 ? 1 : 2;
    const rows = Math.ceil(open.length / cols);
    const gap = 12;
    const cellW = Math.floor((areaWidth - gap * (cols - 1)) / cols);
    const cellH = Math.floor((areaHeight - gap * (rows - 1)) / rows);

    const updated = { ...state.windows };
    open.forEach((win, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      updated[win.id] = {
        ...win,
        isMaximized: false,
        position: {
          x: 16 + col * (cellW + gap),
          y: topOffset + row * (cellH + gap),
        },
        size: {
          width: Math.max(win.minSize.width, cellW),
          height: Math.max(win.minSize.height, cellH),
        },
      };
    });
    set({ windows: updated });
  },

  cascadeWindows: () => {
    const state = get();
    const open = Object.values(state.windows).filter(
      (w) => w.isOpen && !w.isMinimized
    );
    if (open.length === 0) return;

    const updated = { ...state.windows };
    let z = state.highestZIndex;
    let lastId: AppId | null = null;
    open.forEach((win, idx) => {
      z += 1;
      lastId = win.id;
      const safe = getSafeInitialGeometry(
        { x: 28 + idx * 28, y: 44 + idx * 24 },
        win.defaultSize,
        win.minSize
      );
      updated[win.id] = {
        ...win,
        isMaximized: false,
        zIndex: z,
        position: safe.position,
        size: safe.size,
      };
    });
    set({ windows: updated, highestZIndex: z, activeWindowId: lastId });
  },

  minimizeAll: () => {
    set((prev) => {
      const updated = { ...prev.windows };
      (Object.keys(updated) as AppId[]).forEach((id) => {
        if (updated[id].isOpen) {
          updated[id] = { ...updated[id], isMinimized: true };
        }
      });
      return { windows: updated, activeWindowId: null };
    });
  },

  closeAll: () => {
    set((prev) => {
      const updated = { ...prev.windows };
      (Object.keys(updated) as AppId[]).forEach((id) => {
        updated[id] = {
          ...updated[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        };
      });
      return { windows: updated, activeWindowId: null, selectedProjectId: null };
    });
  },

  resetWindowLayout: () => {
    set((prev) => {
      const updated = { ...prev.windows };
      (Object.keys(updated) as AppId[]).forEach((id) => {
        const win = updated[id];
        const safe = getSafeInitialGeometry(
          win.defaultPosition,
          win.defaultSize,
          win.minSize
        );
        updated[id] = {
          ...win,
          isMaximized: false,
          isMinimized: false,
          position: safe.position,
          size: safe.size,
        };
      });
      return { windows: updated };
    });
    get().pushToast({
      title: 'Window Layout Reset',
      description: 'All window positions and sizes restored to defaults.',
      variant: 'success',
    });
  },

  setTheme: (partial) => {
    set((prev) => {
      const next = { ...prev.theme, ...partial };
      persistTheme(next);
      return { theme: next };
    });
  },

  setBootComplete: (done) => set({ bootComplete: done }),
  replayBoot: () =>
    set((prev) => ({
      bootComplete: false,
      bootKey: prev.bootKey + 1,
    })),

  setSpotlightOpen: (open) => set({ spotlightOpen: open }),
  setLauncherOpen: (open) => set({ launcherOpen: open }),
  setMissionControlOpen: (open) => set({ missionControlOpen: open }),
  setAboutModalOpen: (open) => set({ aboutModalOpen: open }),
  setShortcutsModalOpen: (open) => set({ shortcutsModalOpen: open }),
  startGuidedTour: () => {
    set({ guidedTourStep: 0 });
    get().openApp('finder', { finderSection: 'home' });
  },
  setGuidedTourStep: (step) => set({ guidedTourStep: step }),
  setSelectedProjectId: (id) => set({ selectedProjectId: id }),
  setHighlightedSkill: (skill) => set({ highlightedSkill: skill }),
  setFinderSection: (section) => set({ finderSection: section }),
  setPendingAIPrompt: (prompt) => set({ pendingAIPrompt: prompt }),
  setSelectedNoteId: (id) => set({ selectedNoteId: id }),
  requestNewScratchNote: () => {
    set((prev) => ({ scratchNoteSignal: prev.scratchNoteSignal + 1 }));
    get().openApp('notes');
  },

  triggerConfetti: () =>
    set((prev) => ({ confettiBurstId: prev.confettiBurstId + 1 })),

  pushToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((prev) => ({
      toasts: [...prev.toasts.slice(-3), { ...toast, id }],
    }));
    window.setTimeout(() => {
      get().dismissToast(id);
    }, 3600);
  },

  dismissToast: (id) => {
    set((prev) => ({
      toasts: prev.toasts.filter((t) => t.id !== id),
    }));
  },
}));
