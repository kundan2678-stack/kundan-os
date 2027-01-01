import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Search, Wifi } from 'lucide-react';
import { type AppId } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { APPS_LIST, APP_MAP } from '../../data/osConfig';
import { AppSquircleIcon } from '../os/AppIcons';
import { CalendarWidget } from '../widgets/CalendarWidget';
import { AvailabilityWidget } from '../widgets/AvailabilityWidget';
import { AppRenderer } from '../apps/AppRenderer';
import { useBattery } from '../../hooks/useBattery';
import { useClock } from '../../hooks/useClock';
import { playOSSound } from '../../utils/sound';

const IOS_DOCK_IDS: AppId[] = ['finder', 'ai', 'projects', 'mail'];

export const IOSHomeScreen: React.FC = () => {
  const activeMobileApp = useOSStore((s) => s.activeWindowId);
  const windows = useOSStore((s) => s.windows);
  const mailHasUnreadBadge = useOSStore((s) => s.mailHasUnreadBadge);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const openApp = useOSStore((s) => s.openApp);
  const closeAll = useOSStore((s) => s.closeAll);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);

  const now = useClock(10000);
  const battery = useBattery();

  const statusTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const sheetOpen = Boolean(activeMobileApp && windows[activeMobileApp]?.isOpen);

  const handleOpenMobileApp = (id: AppId) => {
    playOSSound('open', soundEnabled);
    openApp(id);
  };

  const handleCloseMobileSheet = () => {
    playOSSound('close', soundEnabled);
    closeAll();
  };

  return (
    <div className="fixed inset-0 z-20 flex flex-col justify-between px-4 pt-2 pb-4 select-none overflow-hidden">
      {/* iOS Top Status Bar */}
      <header className="flex items-center justify-between px-2 h-8 text-[12px] font-semibold text-white shrink-0">
        <span className="tabular-nums">{statusTime}</span>

        <div className="px-3 py-0.5 rounded-full bg-black/55 border border-white/10 text-[10.5px] font-bold tracking-wider text-white/85">
          KUNDAN OS
        </div>

        <div className="flex items-center gap-1.5">
          {/* Signal Bars */}
          <div className="flex items-end gap-[1.5px] h-2.5" aria-hidden="true">
            <span className="w-[2px] h-1 bg-white rounded-full" />
            <span className="w-[2px] h-1.5 bg-white rounded-full" />
            <span className="w-[2px] h-2 bg-white rounded-full" />
            <span className="w-[2px] h-2.5 bg-white/60 rounded-full" />
          </div>
          <Wifi className="w-3.5 h-3.5 text-white" />
          <div className="flex items-center gap-1">
            <div className="w-[20px] h-[10px] rounded-[3px] border border-white/75 p-[1.5px] flex items-center">
              <div
                className="h-full rounded-[1px]"
                style={{
                  width: `${Math.max(12, battery.level)}%`,
                  backgroundColor: battery.charging ? '#30D158' : '#FFFFFF',
                }}
              />
            </div>
            <span className="text-[10.5px] tabular-nums">{battery.level}%</span>
          </div>
        </div>
      </header>

      {/* Scrollable Home Screen Content */}
      <main className="flex-1 overflow-y-auto os-scroll py-3 space-y-4">
        {/* Stacked Widgets */}
        <div className="space-y-3">
          <CalendarWidget />
          <AvailabilityWidget />
        </div>

        {/* 4-Column App Icon Grid */}
        <div className="grid grid-cols-4 gap-x-3 gap-y-4 pt-1 px-1">
          {APPS_LIST.map((app) => {
            const showBadge = app.id === 'mail' && mailHasUnreadBadge;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleOpenMobileApp(app.id)}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              >
                <div className="relative w-14 h-14">
                  <AppSquircleIcon appId={app.id} />
                  {showBadge && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF453A] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-black/40">
                      1
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium text-white/95 drop-shadow truncate max-w-full">
                  {app.dockLabel}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Bottom Search Pill + Translucent 4-Icon iOS Dock */}
      <footer className="shrink-0 space-y-2.5 pt-1">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            className="px-4 py-1.5 rounded-full glass-surface text-[11.5px] text-white/85 flex items-center gap-1.5 shadow-lg"
          >
            <Search className="w-3 h-3" />
            Search
          </button>
        </div>

        <nav
          aria-label="iOS Dock"
          className="glass-dock rounded-[26px] px-4 py-2.5 grid grid-cols-4 gap-3"
        >
          {IOS_DOCK_IDS.map((id) => {
            const app = APP_MAP[id];
            const showBadge = id === 'mail' && mailHasUnreadBadge;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleOpenMobileApp(id)}
                aria-label={`Open ${app.label}`}
                className="flex items-center justify-center active:scale-90 transition-transform"
              >
                <div className="relative w-[52px] h-[52px]">
                  <AppSquircleIcon appId={id} />
                  {showBadge && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF453A] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-black/40">
                      1
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </footer>

      {/* Full-Screen iOS Slide-Up Sheet Modal */}
      <AnimatePresence>
        {sheetOpen && activeMobileApp && (
          <motion.div
            key={`ios-sheet-${activeMobileApp}`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="fixed inset-0 z-50 bg-zinc-950/92 backdrop-blur-2xl flex flex-col"
          >
            {/* Sheet Header */}
            <div className="shrink-0 h-13 px-3 border-b border-white/10 bg-white/[0.03] flex items-center justify-between">
              <button
                type="button"
                onClick={handleCloseMobileSheet}
                className="px-2.5 py-1.5 rounded-lg text-[#0A84FF] font-medium text-[13px] inline-flex items-center gap-0.5 active:opacity-70"
              >
                <ChevronLeft className="w-4 h-4" />
                Home
              </button>

              <span className="text-[14px] font-semibold text-white">
                {APP_MAP[activeMobileApp].label}
              </span>

              <button
                type="button"
                onClick={handleCloseMobileSheet}
                className="px-2.5 py-1.5 rounded-lg text-[#0A84FF] font-semibold text-[13px] active:opacity-70"
              >
                Done
              </button>
            </div>

            {/* Active App Content */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <AppRenderer appId={activeMobileApp} />
            </div>

            {/* iOS Home Gesture Indicator Bar */}
            <div className="shrink-0 h-7 flex items-center justify-center bg-black/30">
              <button
                type="button"
                onClick={handleCloseMobileSheet}
                aria-label="Return to Home Screen"
                className="w-32 h-1.5 rounded-full bg-white/40 hover:bg-white/70 transition-colors"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
