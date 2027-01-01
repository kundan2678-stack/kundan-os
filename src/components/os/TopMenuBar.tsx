import React, { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Check,
  ChevronDown,
  Layers,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Moon,
  Search,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, type AppId } from '../../data/portfolioData';
import { APPS_LIST, APP_MAP, WALLPAPER_PRESETS } from '../../data/osConfig';
import { useOSStore } from '../../store/useOSStore';
import { useBattery } from '../../hooks/useBattery';
import { useClock } from '../../hooks/useClock';
import { triggerResumeDownload } from '../../utils/pdfGenerator';
import { playOSSound, setAmbientSoundscape, type AmbientMode } from '../../utils/sound';

type MenuKey =
  | 'applications'
  | 'file'
  | 'edit'
  | 'view'
  | 'go'
  | 'window'
  | 'help'
  | null;

export const TopMenuBar: React.FC = () => {
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const windows = useOSStore((s) => s.windows);
  const theme = useOSStore((s) => s.theme);
  const mailHasUnreadBadge = useOSStore((s) => s.mailHasUnreadBadge);
  const openApp = useOSStore((s) => s.openApp);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const minimizeWindow = useOSStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useOSStore((s) => s.toggleMaximizeWindow);
  const tileWindows = useOSStore((s) => s.tileWindows);
  const cascadeWindows = useOSStore((s) => s.cascadeWindows);
  const minimizeAll = useOSStore((s) => s.minimizeAll);
  const closeAll = useOSStore((s) => s.closeAll);
  const resetWindowLayout = useOSStore((s) => s.resetWindowLayout);
  const setTheme = useOSStore((s) => s.setTheme);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const setLauncherOpen = useOSStore((s) => s.setLauncherOpen);
  const setMissionControlOpen = useOSStore((s) => s.setMissionControlOpen);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const setShortcutsModalOpen = useOSStore((s) => s.setShortcutsModalOpen);
  const pushToast = useOSStore((s) => s.pushToast);

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [wifiOpen, setWifiOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const barRef = useRef<HTMLDivElement | null>(null);
  const battery = useBattery();
  const now = useClock(1000);

  useEffect(() => {
    const onFsChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setControlCenterOpen(false);
        setNotificationsOpen(false);
        setWifiOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setControlCenterOpen(false);
        setNotificationsOpen(false);
        setWifiOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const toggleFullscreen = async () => {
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

  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const activeAppLabel = activeWindowId
    ? APP_MAP[activeWindowId].label
    : PROFILE.osName;

  const menuButtonClass = (key: MenuKey) =>
    `px-2 py-0.5 rounded-[5px] text-[12px] font-medium flex items-center gap-0.5 transition-colors cursor-default ${
      openMenu === key
        ? 'bg-white/18 border border-white/20 text-white'
        : 'text-white/85 hover:bg-white/10 hover:text-white border border-transparent'
    }`;

  const dropdownItemClass =
    'w-full px-3 py-1.5 text-left text-[12px] text-white/90 hover:bg-[#E11D48] hover:text-white rounded-md flex items-center justify-between gap-4 transition-colors';

  const closeAllMenus = () => {
    setOpenMenu(null);
    setControlCenterOpen(false);
    setNotificationsOpen(false);
    setWifiOpen(false);
  };

  return (
    <header
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-[30px] z-50 glass-menubar px-3 flex items-center justify-between text-[12px] select-none"
    >
      {/* Left: Brand + Active App + 7 Dropdown Menus */}
      <div className="flex items-center gap-1 min-w-0">
        <button
          type="button"
          onClick={() => {
            playOSSound('click', theme.soundEnabled);
            closeAllMenus();
            setAboutModalOpen(true);
          }}
          className="flex items-center gap-1.5 px-2 py-0.5 rounded-[5px] hover:bg-white/12 transition-colors shrink-0"
          title="About KUNDAN OS"
        >
          {/* Crisp Crimson Geometric Brand Mark */}
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true">
            <rect x="2" y="2" width="4" height="4" rx="1" fill="#F43F5E" />
            <rect x="9" y="2" width="4" height="4" rx="1" fill="#E11D48" />
            <rect x="5.5" y="6" width="4" height="4" rx="1" fill="#FB7185" />
            <rect x="2" y="10" width="4" height="4" rx="1" fill="#E11D48" />
            <rect x="9" y="10" width="4" height="4" rx="1" fill="#F43F5E" />
          </svg>
          <span className="font-bold tracking-wide text-white text-[12px]">
            {activeWindowId ? activeAppLabel : PROFILE.osName}
          </span>
        </button>

        {/* Functional Dropdown Menus */}
        <nav
          className="relative flex items-center gap-0.5 ml-1"
          aria-label="OS Menu Bar"
        >
          {/* Applications */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(
                  openMenu === 'applications' ? null : 'applications'
                )
              }
              onMouseEnter={() => openMenu && setOpenMenu('applications')}
              className={menuButtonClass('applications')}
            >
              Applications <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'applications' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-56 glass-surface rounded-xl p-1.5 shadow-2xl max-h-[75vh] overflow-y-auto os-scroll"
                >
                  {APPS_LIST.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        playOSSound('open', theme.soundEnabled);
                        openApp(app.id as AppId);
                        setOpenMenu(null);
                      }}
                      className={dropdownItemClass}
                    >
                      <span>{app.label}</span>
                      <span className="text-[10.5px] opacity-55 font-mono-code">
                        {app.shortcut}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* File */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'file' ? null : 'file')}
              onMouseEnter={() => openMenu && setOpenMenu('file')}
              className={menuButtonClass('file')}
            >
              File <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'file' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-56 glass-surface rounded-xl p-1.5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      openApp('finder', { finderSection: 'applications' });
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>New Finder Window</span>
                    <span className="text-[10.5px] opacity-55">⌘1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('projects');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Open Projects</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('resume');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Open Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      triggerResumeDownload();
                      pushToast({
                        title: 'Resume PDF Downloaded',
                        description: 'Saved Kundan_Suthar_Resume.pdf',
                        variant: 'success',
                      });
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Download Resume PDF</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button
                    type="button"
                    disabled={!activeWindowId}
                    onClick={() => {
                      if (activeWindowId) {
                        playOSSound('close', theme.soundEnabled);
                        closeWindow(activeWindowId);
                      }
                      setOpenMenu(null);
                    }}
                    className={`${dropdownItemClass} disabled:opacity-40`}
                  >
                    <span>Close Active Window</span>
                    <span className="text-[10.5px] opacity-55">⌘⇧W</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Edit */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'edit' ? null : 'edit')}
              onMouseEnter={() => openMenu && setOpenMenu('edit')}
              className={menuButtonClass('edit')}
            >
              Edit <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'edit' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-56 glass-surface rounded-xl p-1.5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSpotlightOpen(true);
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Spotlight Search</span>
                    <span className="text-[10.5px] opacity-55">⌘K</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('ai');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Ask KUNDAN AI</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('notes');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Open Notes</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* View */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'view' ? null : 'view')}
              onMouseEnter={() => openMenu && setOpenMenu('view')}
              className={menuButtonClass('view')}
            >
              View <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'view' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-56 glass-surface rounded-xl p-1.5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setTheme({
                        glassTint: theme.glassTint === 'dark' ? 'light' : 'dark',
                      });
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>
                      Switch to{' '}
                      {theme.glassTint === 'dark' ? 'Slate Glass' : 'Dark Obsidian'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTheme({ widgetsVisible: !theme.widgetsVisible });
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Desktop Widgets</span>
                    {theme.widgetsVisible && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleFullscreen();
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>
                      {isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLauncherOpen(true);
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>App Launcher</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Go */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'go' ? null : 'go')}
              onMouseEnter={() => openMenu && setOpenMenu('go')}
              className={menuButtonClass('go')}
            >
              Go <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'go' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-48 glass-surface rounded-xl p-1.5 shadow-2xl"
                >
                  {(
                    [
                      ['projects', 'Projects'],
                      ['experience', 'Experience'],
                      ['skills', 'Skills'],
                      ['achievements', 'Achievements'],
                      ['education', 'Education'],
                    ] as Array<[AppId, string]>
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        openApp(id);
                        setOpenMenu(null);
                      }}
                      className={dropdownItemClass}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Window */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'window' ? null : 'window')
              }
              onMouseEnter={() => openMenu && setOpenMenu('window')}
              className={menuButtonClass('window')}
            >
              Window <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'window' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-52 glass-surface rounded-xl p-1.5 shadow-2xl max-h-[75vh] overflow-y-auto os-scroll"
                >
                  <button
                    type="button"
                    disabled={!activeWindowId}
                    onClick={() => {
                      if (activeWindowId) minimizeWindow(activeWindowId);
                      setOpenMenu(null);
                    }}
                    className={`${dropdownItemClass} disabled:opacity-40`}
                  >
                    <span>Minimize</span>
                  </button>
                  <button
                    type="button"
                    disabled={!activeWindowId}
                    onClick={() => {
                      if (activeWindowId) toggleMaximizeWindow(activeWindowId);
                      setOpenMenu(null);
                    }}
                    className={`${dropdownItemClass} disabled:opacity-40`}
                  >
                    <span>Zoom / Maximize</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMissionControlOpen(true);
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Mission Control</span>
                    <span className="text-[10.5px] opacity-55">⌥↑</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      tileWindows();
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Tile Open Windows</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cascadeWindows();
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Cascade Windows</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      minimizeAll();
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Minimize All</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeAll();
                      resetWindowLayout();
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Reset Desktop</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  {APPS_LIST.slice(0, 6).map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        openApp(app.id);
                        setOpenMenu(null);
                      }}
                      className={dropdownItemClass}
                    >
                      <span>{app.label}</span>
                      {windows[app.id].isOpen && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Help */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'help' ? null : 'help')}
              onMouseEnter={() => openMenu && setOpenMenu('help')}
              className={menuButtonClass('help')}
            >
              Help <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <AnimatePresence>
              {openMenu === 'help' && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-52 glass-surface rounded-xl p-1.5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setShortcutsModalOpen(true);
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Keyboard Shortcuts</span>
                    <span className="text-[10.5px] opacity-55">?</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('terminal');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Terminal Help</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('mail');
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>Contact Kundan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAboutModalOpen(true);
                      setOpenMenu(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span>About Portfolio</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>

      {/* Right Status Cluster */}
      <div className="flex items-center gap-1 shrink-0 relative">
        {/* Wi-Fi */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setWifiOpen(!wifiOpen);
              setControlCenterOpen(false);
              setNotificationsOpen(false);
              setOpenMenu(null);
            }}
            className="p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors"
            aria-label="Network status"
          >
            <Wifi className="w-3.5 h-3.5" />
          </button>
          <AnimatePresence>
            {wifiOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute right-0 top-7 w-60 glass-surface rounded-2xl p-3 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">Wi-Fi</span>
                  <span className="text-[11px] text-[#30D158] font-medium">
                    Connected
                  </span>
                </div>
                <div className="mt-2 p-2 rounded-xl bg-white/6 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0A84FF] flex items-center justify-center">
                      <Wifi className="w-3.5 h-3.5 text-white" />
                    </span>
                    <div>
                      <div className="text-[11.5px] font-medium">
                        Kundan-Fiber-5G
                      </div>
                      <div className="text-[10px] text-white/50">
                        Jaipur • 60fps Edge
                      </div>
                    </div>
                  </div>
                  <Check className="w-3.5 h-3.5 text-[#0A84FF]" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Battery */}
        <div
          className="flex items-center gap-1 px-1.5 py-0.5 rounded-[5px] text-white/90"
          title={`Battery ${battery.level}%`}
        >
          <div className="relative flex items-center">
            <div className="w-[21px] h-[11px] rounded-[3px] border border-white/70 p-[1.5px] flex items-center">
              <div
                className="h-full rounded-[1.5px] transition-all"
                style={{
                  width: `${Math.max(10, battery.level)}%`,
                  backgroundColor:
                    battery.level <= 20
                      ? '#FF453A'
                      : battery.charging
                      ? '#30D158'
                      : '#FFFFFF',
                }}
              />
            </div>
            <div className="w-[1.5px] h-[5px] bg-white/65 rounded-r-sm ml-[1px]" />
          </div>
          {battery.charging && (
            <BatteryCharging className="w-3 h-3 text-[#30D158]" />
          )}
          <span className="text-[11px] font-medium tabular-nums">
            {battery.level}%
          </span>
        </div>

        {/* Live Clock */}
        <div className="px-1.5 py-0.5 rounded-[5px] text-[12px] font-medium text-white/95 tabular-nums whitespace-nowrap">
          {formattedDate} <span className="text-white/50 mx-0.5">•</span>{' '}
          {formattedTime}
        </div>

        {/* Spotlight */}
        <button
          type="button"
          onClick={() => {
            playOSSound('spotlight', theme.soundEnabled);
            closeAllMenus();
            setSpotlightOpen(true);
          }}
          className="p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors"
          aria-label="Open Spotlight Search (Cmd/Ctrl + K)"
          title="Spotlight Search (⌘K)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setControlCenterOpen(false);
              setWifiOpen(false);
              setOpenMenu(null);
            }}
            className="relative p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors"
            aria-label="Notifications"
            title="Notification Center"
          >
            <Bell className="w-3.5 h-3.5" />
            {mailHasUnreadBadge && (
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-[#FF453A]" />
            )}
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute right-0 top-8 w-72 glass-surface rounded-2xl p-3 shadow-2xl space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold">
                    Notifications
                  </span>
                  <span className="text-[10.5px] text-white/50">Today</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen(false);
                    openApp('mail');
                  }}
                  className="w-full p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-left transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#30D158]">
                      Mail • Open to Opportunities
                    </span>
                    <span className="text-white/40">Now</span>
                  </div>
                  <p className="text-[11.5px] text-white/75 mt-1">
                    Send Kundan a message or copy Email & GitHub links in one click.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen(false);
                    openApp('ai');
                  }}
                  className="w-full p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-left transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#F43F5E]">
                      KUNDAN AI • Online
                    </span>
                    <span className="text-white/40">Ready</span>
                  </div>
                  <p className="text-[11.5px] text-white/75 mt-1">
                    Ask anything about Kundan’s projects, skills, or background.
                  </p>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className="p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors hidden sm:inline-flex"
          aria-label="Toggle Fullscreen"
          title="Fullscreen"
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Control Center */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              playOSSound('click', theme.soundEnabled);
              setControlCenterOpen(!controlCenterOpen);
              setNotificationsOpen(false);
              setWifiOpen(false);
              setOpenMenu(null);
            }}
            className={`p-1 rounded-[5px] transition-colors ${
              controlCenterOpen
                ? 'bg-white/20 text-white'
                : 'hover:bg-white/12 text-white/90'
            }`}
            aria-label="Open Control Center"
            title="Control Center"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          <AnimatePresence>
            {controlCenterOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-8 w-80 glass-surface rounded-2xl p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-white/90">
                    Control Center
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      openApp('settings');
                      setControlCenterOpen(false);
                    }}
                    className="text-[11px] text-[#F43F5E] hover:underline font-medium"
                  >
                    Open Settings
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setTheme({ widgetsVisible: !theme.widgetsVisible })
                    }
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      theme.widgetsVisible
                        ? 'bg-[#E11D48]/25 border-[#E11D48]/60 text-white'
                        : 'bg-white/5 border-white/10 text-white/65 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-[11px] font-semibold">Widgets</div>
                    <div className="text-[10px] opacity-75 mt-0.5">
                      {theme.widgetsVisible ? 'Visible' : 'Hidden'}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setTheme({ doNotDisturb: !theme.doNotDisturb })
                    }
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      theme.doNotDisturb
                        ? 'bg-[#BF5AF2]/25 border-[#BF5AF2]/60 text-white'
                        : 'bg-white/5 border-white/10 text-white/65 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-[11px] font-semibold">
                      <Moon className="w-3 h-3" /> Focus
                    </div>
                    <div className="text-[10px] opacity-75 mt-0.5">
                      {theme.doNotDisturb ? 'DND On' : 'Normal'}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setTheme({ soundEnabled: !theme.soundEnabled })
                    }
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      theme.soundEnabled
                        ? 'bg-[#30D158]/20 border-[#30D158]/50 text-white'
                        : 'bg-white/5 border-white/10 text-white/65 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-[11px] font-semibold">
                      {theme.soundEnabled ? (
                        <Volume2 className="w-3 h-3" />
                      ) : (
                        <VolumeX className="w-3 h-3" />
                      )}
                      Sound
                    </div>
                    <div className="text-[10px] opacity-75 mt-0.5">
                      {theme.soundEnabled ? 'Active' : 'Muted'}
                    </div>
                  </button>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-white/80 font-medium">Glass Blur</span>
                    <span className="text-white/55 font-mono-code">
                      {theme.glassBlur}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={40}
                    value={theme.glassBlur}
                    onChange={(e) =>
                      setTheme({ glassBlur: Number(e.target.value) })
                    }
                    aria-label="Glass Blur"
                    className="w-full accent-[#E11D48] cursor-pointer h-1.5"
                  />
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-white/80 font-medium">
                      Surface Opacity
                    </span>
                    <span className="text-white/55 font-mono-code">
                      {Math.round(theme.glassOpacity * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={85}
                    value={Math.round(theme.glassOpacity * 100)}
                    onChange={(e) =>
                      setTheme({ glassOpacity: Number(e.target.value) / 100 })
                    }
                    aria-label="Surface Opacity"
                    className="w-full accent-[#E11D48] cursor-pointer h-1.5"
                  />
                </div>

                {/* Ambient Focus Soundscape & Live Wallpaper Motion */}
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-white/80">
                      Ambient Audio
                    </span>
                    <div className="flex rounded-lg bg-white/8 p-0.5 border border-white/10 text-[10px]">
                      {(['off', 'rain', 'focus'] as AmbientMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            setAmbientSoundscape(mode);
                            setTheme({ ambientMode: mode });
                          }}
                          className={`px-2 py-0.5 rounded-md capitalize font-medium transition-colors ${
                            theme.ambientMode === mode
                              ? 'bg-[#E11D48] text-white'
                              : 'text-white/65 hover:text-white'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-white/8">
                    <span className="text-[11px] font-medium text-white/80 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#F43F5E]" />
                      Live Wallpaper Motion
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTheme({ dynamicWallpaper: !theme.dynamicWallpaper })
                      }
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors ${
                        theme.dynamicWallpaper
                          ? 'bg-[#30D158]/25 text-[#30D158] border border-[#30D158]/40'
                          : 'bg-white/10 text-white/55'
                      }`}
                    >
                      {theme.dynamicWallpaper ? 'Dynamic' : 'Calm'}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-white/75">
                      macOS Wallpapers ({WALLPAPER_PRESETS.length})
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {WALLPAPER_PRESETS.map((wp) => {
                      const active = theme.wallpaper === wp.id;
                      return (
                        <button
                          key={wp.id}
                          type="button"
                          title={wp.name}
                          onClick={() => setTheme({ wallpaper: wp.id })}
                          className={`group relative h-11 rounded-lg overflow-hidden border text-left transition-all ${
                            active
                              ? 'border-[#E11D48] ring-2 ring-[#E11D48]/45'
                              : 'border-white/12 hover:border-white/35'
                          }`}
                        >
                          <div
                            className="absolute inset-0"
                            style={{ background: wp.previewGradient }}
                          />
                          {wp.imageUrl && (
                            <img
                              src={wp.imageUrl}
                              alt={wp.name}
                              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <span className="relative z-10 px-1 pb-1 h-full flex items-end justify-between text-[8.5px] font-medium text-white truncate">
                            <span className="truncate">{wp.name.split(' ')[0]}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mission Control Button */}
        <button
          type="button"
          onClick={() => {
            playOSSound('click', theme.soundEnabled);
            closeAllMenus();
            setMissionControlOpen(true);
          }}
          className="p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors hidden sm:inline-flex"
          aria-label="Open Mission Control"
          title="Mission Control (Alt+↑)"
        >
          <Layers className="w-3.5 h-3.5" />
        </button>

        {/* App Launcher Grid Button */}
        <button
          type="button"
          onClick={() => {
            playOSSound('click', theme.soundEnabled);
            closeAllMenus();
            setLauncherOpen(true);
          }}
          className="p-1 rounded-[5px] hover:bg-white/12 text-white/90 transition-colors"
          aria-label="Open App Launcher"
          title="App Launcher"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
