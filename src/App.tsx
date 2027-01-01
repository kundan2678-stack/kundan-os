import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useOSStore } from './store/useOSStore';
import { APPS_LIST } from './data/osConfig';
import { WallpaperLayer } from './components/os/WallpaperLayer';
import { BootScreen } from './components/os/BootScreen';
import { TopMenuBar } from './components/os/TopMenuBar';
import { DesktopWidgets } from './components/widgets/DesktopWidgets';
import { WindowFrame } from './components/os/WindowFrame';
import { Dock } from './components/os/Dock';
import { SpotlightModal } from './components/os/SpotlightModal';
import { AppLauncher } from './components/os/AppLauncher';
import { MissionControl } from './components/os/MissionControl';
import {
  DesktopContextMenu,
  type ContextMenuPosition,
} from './components/os/DesktopContextMenu';
import { GuidedTourOverlay } from './components/os/GuidedTourOverlay';
import { SystemModals } from './components/os/SystemModals';
import { ToastStack } from './components/os/ToastStack';
import { ConfettiCanvas } from './components/os/ConfettiCanvas';
import { AppRenderer } from './components/apps/AppRenderer';
import { IOSHomeScreen } from './components/mobile/IOSHomeScreen';
import { useIsMobile } from './hooks/useViewport';
import { playOSSound } from './utils/sound';

export const App: React.FC = () => {
  const theme = useOSStore((s) => s.theme);
  const windows = useOSStore((s) => s.windows);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const spotlightOpen = useOSStore((s) => s.spotlightOpen);
  const launcherOpen = useOSStore((s) => s.launcherOpen);
  const missionControlOpen = useOSStore((s) => s.missionControlOpen);
  const aboutModalOpen = useOSStore((s) => s.aboutModalOpen);
  const shortcutsModalOpen = useOSStore((s) => s.shortcutsModalOpen);
  const guidedTourStep = useOSStore((s) => s.guidedTourStep);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const setLauncherOpen = useOSStore((s) => s.setLauncherOpen);
  const setMissionControlOpen = useOSStore((s) => s.setMissionControlOpen);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const setShortcutsModalOpen = useOSStore((s) => s.setShortcutsModalOpen);
  const setGuidedTourStep = useOSStore((s) => s.setGuidedTourStep);
  const openApp = useOSStore((s) => s.openApp);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const closeAll = useOSStore((s) => s.closeAll);

  const isMobile = useIsMobile(768);
  const prevMobileRef = useRef(isMobile);
  const [contextMenuPos, setContextMenuPos] =
    useState<ContextMenuPosition | null>(null);

  // When crossing desktop -> mobile breakpoint, land cleanly on iOS Home Screen
  useEffect(() => {
    if (!prevMobileRef.current && isMobile) {
      closeAll();
    }
    prevMobileRef.current = isMobile;
  }, [isMobile, closeAll]);

  // Sync dynamic glassmorphism CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const baseOpacity = theme.glassOpacity;
    const surfaceAlpha = Math.min(0.96, baseOpacity + 0.22).toFixed(2);
    const windowActiveAlpha = Math.min(0.97, baseOpacity + 0.24).toFixed(2);
    const windowInactiveAlpha = Math.min(0.92, baseOpacity + 0.16).toFixed(2);
    const widgetAlpha = Math.max(0.28, baseOpacity * 0.72).toFixed(2);

    root.style.setProperty('--os-glass-opacity', String(baseOpacity));
    root.style.setProperty('--os-surface-alpha', surfaceAlpha);
    root.style.setProperty('--os-window-active-alpha', windowActiveAlpha);
    root.style.setProperty('--os-window-inactive-alpha', windowInactiveAlpha);
    root.style.setProperty('--os-widget-alpha', widgetAlpha);
    root.style.setProperty('--os-glass-blur', `${theme.glassBlur}px`);
    root.style.setProperty('--os-surface-blur', `${theme.glassBlur + 6}px`);
    root.style.setProperty('--os-window-blur', `${theme.glassBlur + 10}px`);
    root.style.setProperty(
      '--os-glass-tint',
      theme.glassTint === 'dark' ? '12, 13, 18' : '38, 44, 62'
    );
  }, [theme.glassOpacity, theme.glassBlur, theme.glassTint]);

  // Global OS keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K -> Spotlight
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const nextOpen = !spotlightOpen;
        if (nextOpen) {
          playOSSound('spotlight', theme.soundEnabled);
        }
        setSpotlightOpen(nextOpen);
        return;
      }

      // Cmd/Ctrl + Shift + W -> Close active window
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'w') {
        if (activeWindowId) {
          e.preventDefault();
          playOSSound('close', theme.soundEnabled);
          closeWindow(activeWindowId);
        }
        return;
      }

      // Alt + ArrowUp -> Toggle Mission Control
      if (e.altKey && e.key === 'ArrowUp') {
        e.preventDefault();
        playOSSound('click', theme.soundEnabled);
        setMissionControlOpen(!missionControlOpen);
        return;
      }

      // Escape -> Close open overlays
      if (e.key === 'Escape') {
        if (contextMenuPos) {
          setContextMenuPos(null);
          return;
        }
        if (missionControlOpen) {
          setMissionControlOpen(false);
          return;
        }
        if (spotlightOpen) {
          setSpotlightOpen(false);
          return;
        }
        if (launcherOpen) {
          setLauncherOpen(false);
          return;
        }
        if (aboutModalOpen) {
          setAboutModalOpen(false);
          return;
        }
        if (shortcutsModalOpen) {
          setShortcutsModalOpen(false);
          return;
        }
        if (guidedTourStep !== null) {
          setGuidedTourStep(null);
          return;
        }
        if (isMobile && activeWindowId) {
          playOSSound('close', theme.soundEnabled);
          closeAll();
          return;
        }
      }

      // Alt + 1..9 (or Cmd + 1..9) -> Quick-launch apps
      if ((e.altKey || e.metaKey) && !e.shiftKey) {
        const digit = Number(e.key);
        if (digit >= 1 && digit <= Math.min(9, APPS_LIST.length)) {
          e.preventDefault();
          playOSSound('open', theme.soundEnabled);
          openApp(APPS_LIST[digit - 1].id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    spotlightOpen,
    launcherOpen,
    missionControlOpen,
    aboutModalOpen,
    shortcutsModalOpen,
    guidedTourStep,
    contextMenuPos,
    isMobile,
    activeWindowId,
    theme.soundEnabled,
    setSpotlightOpen,
    setLauncherOpen,
    setMissionControlOpen,
    setAboutModalOpen,
    setShortcutsModalOpen,
    setGuidedTourStep,
    openApp,
    closeWindow,
    closeAll,
  ]);

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      target.closest(
        'input, textarea, [contenteditable="true"], [role="dialog"], aside, header, nav'
      )
    ) {
      return;
    }
    e.preventDefault();
    setContextMenuPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      className="relative w-screen h-screen overflow-hidden select-none"
    >
      {/* Dynamic High-Res Wallpaper Backdrop */}
      <WallpaperLayer wallpaperId={theme.wallpaper} />

      {/* 0.8s Boot Intro Screen */}
      <BootScreen />

      {isMobile ? (
        /* Responsive Mobile iOS Home Screen Mode (< 768px) */
        <IOSHomeScreen />
      ) : (
        /* Full Desktop macOS Experience (>= 768px) */
        <>
          <TopMenuBar />
          <DesktopWidgets />

          {/* Active Window Layer */}
          <main aria-label="Desktop Workspace" className="relative z-20">
            <AnimatePresence>
              {Object.values(windows).map((win) =>
                win.isOpen ? (
                  <WindowFrame key={win.id} win={win}>
                    <AppRenderer appId={win.id} />
                  </WindowFrame>
                ) : null
              )}
            </AnimatePresence>
          </main>

          <Dock />
        </>
      )}

      {/* Global Overlays */}
      <SpotlightModal />
      <AppLauncher />
      <MissionControl />
      <DesktopContextMenu
        position={contextMenuPos}
        onClose={() => setContextMenuPos(null)}
      />
      <GuidedTourOverlay />
      <SystemModals />
      <ToastStack />
      <ConfettiCanvas />
    </div>
  );
};

export default App;
