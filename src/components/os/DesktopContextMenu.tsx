import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Columns2,
  FilePlus2,
  FileText,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  Link2,
  Mail,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { WALLPAPER_PRESETS } from '../../data/osConfig';
import { useOSStore } from '../../store/useOSStore';
import { playOSSound } from '../../utils/sound';

export interface ContextMenuPosition {
  x: number;
  y: number;
}

interface DesktopContextMenuProps {
  position: ContextMenuPosition | null;
  onClose: () => void;
}

export const DesktopContextMenu: React.FC<DesktopContextMenuProps> = ({
  position,
  onClose,
}) => {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const theme = useOSStore((s) => s.theme);
  const openApp = useOSStore((s) => s.openApp);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const setMissionControlOpen = useOSStore((s) => s.setMissionControlOpen);
  const setTheme = useOSStore((s) => s.setTheme);
  const tileWindows = useOSStore((s) => s.tileWindows);
  const minimizeAll = useOSStore((s) => s.minimizeAll);
  const closeAll = useOSStore((s) => s.closeAll);
  const startGuidedTour = useOSStore((s) => s.startGuidedTour);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const resetWindowLayout = useOSStore((s) => s.resetWindowLayout);
  const requestNewScratchNote = useOSStore((s) => s.requestNewScratchNote);
  const pushToast = useOSStore((s) => s.pushToast);

  useEffect(() => {
    if (!position) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onResize = () => onClose();

    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [position, onClose]);

  const isFullscreen =
    typeof document !== 'undefined' && Boolean(document.fullscreenElement);

  const clampedPos = (() => {
    if (!position || typeof window === 'undefined') return { x: 0, y: 0 };
    const menuWidth = 264;
    const menuHeight = 560;
    return {
      x: Math.min(
        Math.max(10, position.x),
        Math.max(10, window.innerWidth - menuWidth - 12)
      ),
      y: Math.min(
        Math.max(36, position.y),
        Math.max(36, window.innerHeight - menuHeight - 14)
      ),
    };
  })();

  const handleCycleWallpaper = () => {
    const idx = WALLPAPER_PRESETS.findIndex((w) => w.id === theme.wallpaper);
    const next = WALLPAPER_PRESETS[(idx + 1) % WALLPAPER_PRESETS.length];
    setTheme({ wallpaper: next.id });
    pushToast({
      title: `Wallpaper: ${next.name}`,
      description: next.subtitle,
      variant: 'info',
    });
    onClose();
  };

  const handleToggleFullscreen = async () => {
    onClose();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      pushToast({
        title: 'Fullscreen Unavailable',
        description: 'Your browser blocked fullscreen mode.',
        variant: 'warning',
      });
    }
  };

  const handleCopyPortfolioLink = async () => {
    onClose();
    try {
      await navigator.clipboard.writeText(window.location.href);
      pushToast({
        title: 'Portfolio Link Copied',
        description: window.location.href,
        variant: 'success',
      });
    } catch {
      pushToast({
        title: 'Portfolio URL',
        description: window.location.href,
        variant: 'info',
      });
    }
  };

  const itemClass =
    'w-full px-3 py-1.5 rounded-lg text-left text-[12px] font-medium text-white/90 hover:bg-white/12 hover:text-white flex items-center justify-between gap-3 transition-colors';

  return (
    <AnimatePresence>
      {position && (
        <motion.div
          ref={menuRef}
          role="menu"
          aria-label="Desktop Context Menu"
          initial={{ opacity: 0, scale: 0.94, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ left: clampedPos.x, top: clampedPos.y }}
          className="fixed z-[96] w-[264px] max-h-[calc(100vh-54px)] overflow-y-auto os-scroll glass-surface rounded-2xl p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.82)] select-none"
        >
          {/* Section 1: Quick Actions & Apps */}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('spotlight', theme.soundEnabled);
              onClose();
              setSpotlightOpen(true);
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Search className="w-3.5 h-3.5 text-white/65" />
              Open Spotlight Search
            </span>
            <span className="text-[10.5px] font-mono-code text-white/45">⌘K</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              requestNewScratchNote();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <FilePlus2 className="w-3.5 h-3.5 text-[#FACC15]" />
              New Scratch Note
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              openApp('terminal');
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Terminal className="w-3.5 h-3.5 text-[#30D158]" />
              Open Terminal
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              openApp('ai');
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F43F5E]" />
              Ask {PROFILE.shortName.toUpperCase()} AI
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              openApp('resume');
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <FileText className="w-3.5 h-3.5 text-white/65" />
              View Resume
            </span>
          </button>

          <div className="my-1.5 border-t border-white/10" />

          {/* Section 2: Desktop & Appearance */}
          <button
            type="button"
            role="menuitem"
            onClick={handleCycleWallpaper}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <ImageIcon className="w-3.5 h-3.5 text-white/65" />
              Change Wallpaper
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              setTheme({ widgetsVisible: !theme.widgetsVisible });
              onClose();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <LayoutGrid className="w-3.5 h-3.5 text-white/65" />
              {theme.widgetsVisible
                ? 'Hide Desktop Widgets'
                : 'Show Desktop Widgets'}
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              setTheme({
                glassTint: theme.glassTint === 'dark' ? 'light' : 'dark',
              });
              onClose();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              {theme.glassTint === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-white/65" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-white/65" />
              )}
              {theme.glassTint === 'dark'
                ? 'Switch to Slate Glass'
                : 'Switch to Dark Mode'}
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleToggleFullscreen}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5 text-white/65" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5 text-white/65" />
              )}
              {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            </span>
          </button>

          <div className="my-1.5 border-t border-white/10" />

          {/* Section 3: Window Management */}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              onClose();
              setMissionControlOpen(true);
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <LayoutGrid className="w-3.5 h-3.5 text-[#0A84FF]" />
              Mission Control
            </span>
            <span className="text-[10.5px] font-mono-code text-white/45">⌥↑</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              onClose();
              tileWindows();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Columns2 className="w-3.5 h-3.5 text-white/65" />
              Tile Windows
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('close', theme.soundEnabled);
              minimizeAll();
              onClose();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Minus className="w-3.5 h-3.5 text-white/65" />
              Minimize All Windows
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('close', theme.soundEnabled);
              closeAll();
              onClose();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <X className="w-3.5 h-3.5 text-white/65" />
              Close All Windows
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              onClose();
              resetWindowLayout();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <RotateCcw className="w-3.5 h-3.5 text-white/65" />
              Reset Window Layout
            </span>
          </button>

          <div className="my-1.5 border-t border-white/10" />

          {/* Section 4: Tour, Contact & Info */}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              startGuidedTour();
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Play className="w-3.5 h-3.5 text-[#30D158]" />
              Start Guided Tour
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('open', theme.soundEnabled);
              onClose();
              openApp('mail');
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-white/65" />
              Contact / Send Mail
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyPortfolioLink}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Link2 className="w-3.5 h-3.5 text-white/65" />
              Copy Portfolio Link
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              onClose();
              setAboutModalOpen(true);
            }}
            className={itemClass}
          >
            <span className="flex items-center gap-2.5">
              <Info className="w-3.5 h-3.5 text-white/65" />
              About {PROFILE.osName}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
