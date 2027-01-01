import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Layers, X } from 'lucide-react';
import { APPS_LIST, APP_MAP } from '../../data/osConfig';
import { useOSStore } from '../../store/useOSStore';
import { AppSquircleIcon } from './AppIcons';
import { playOSSound } from '../../utils/sound';

export const MissionControl: React.FC = () => {
  const missionControlOpen = useOSStore((s) => s.missionControlOpen);
  const windows = useOSStore((s) => s.windows);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const setMissionControlOpen = useOSStore((s) => s.setMissionControlOpen);
  const openApp = useOSStore((s) => s.openApp);
  const closeWindow = useOSStore((s) => s.closeWindow);

  const openWindows = Object.values(windows).filter((w) => w.isOpen);

  return (
    <AnimatePresence>
      {missionControlOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setMissionControlOpen(false)}
          role="dialog"
          aria-label="Mission Control"
          className="fixed inset-0 z-[91] bg-black/62 backdrop-blur-2xl flex flex-col items-center justify-center p-6 pt-14 pb-20 select-none"
        >
          {/* Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#E11D48]/20 border border-[#E11D48]/40 flex items-center justify-center">
                <Layers className="w-4 h-4 text-[#F43F5E]" />
              </div>
              <div>
                <h2 className="text-[15px] font-bold text-white">
                  Mission Control
                </h2>
                <p className="text-[11.5px] text-white/55">
                  {openWindows.length > 0
                    ? `${openWindows.length} active workspace window${
                        openWindows.length === 1 ? '' : 's'
                      } — click to focus`
                    : 'No open windows — pick an app to jump in'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMissionControlOpen(false)}
              aria-label="Close Mission Control"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Open Windows Overview Grid */}
          {openWindows.length > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-h-[70vh] overflow-y-auto os-scroll p-1"
            >
              {openWindows.map((win, idx) => {
                const app = APP_MAP[win.id];
                const isFocused = activeWindowId === win.id && !win.isMinimized;
                return (
                  <motion.div
                    key={win.id}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    onClick={() => {
                      playOSSound('open', soundEnabled);
                      setMissionControlOpen(false);
                      openApp(win.id);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setMissionControlOpen(false);
                        openApp(win.id);
                      }
                    }}
                    className={`group relative cursor-pointer rounded-2xl glass-surface p-4 flex flex-col justify-between gap-4 border transition-all ${
                      isFocused
                        ? 'border-[#E11D48] ring-2 ring-[#E11D48]/40'
                        : 'border-white/14 hover:border-white/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playOSSound('close', soundEnabled);
                        closeWindow(win.id);
                      }}
                      aria-label={`Close ${win.title}`}
                      className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/10 hover:bg-[#FF453A] text-white/75 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3 pr-6">
                      <div className="w-11 h-11 shrink-0">
                        <AppSquircleIcon appId={win.id} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold text-white truncate">
                          {app.label}
                        </div>
                        <div className="text-[11px] text-white/55 truncate">
                          {win.isMinimized
                            ? 'Minimized to Dock'
                            : win.isMaximized
                            ? 'Maximized'
                            : `${win.size.width} × ${win.size.height}`}
                        </div>
                      </div>
                    </div>

                    <p className="text-[12px] text-white/70 line-clamp-2">
                      {app.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
                      <span
                        className={
                          isFocused
                            ? 'text-[#30D158] font-semibold'
                            : 'text-white/50'
                        }
                      >
                        {isFocused ? 'Active Window' : 'Click to focus'}
                      </span>
                      <span className="font-mono-code text-white/45">
                        {app.shortcut}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl glass-surface p-6 text-center space-y-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto">
                <Compass className="w-6 h-6 text-[#F43F5E]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Desktop is Clear
                </h3>
                <p className="text-[12.5px] text-white/60 mt-1">
                  Quick-launch an application into your workspace:
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {APPS_LIST.slice(0, 4).map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      playOSSound('open', soundEnabled);
                      setMissionControlOpen(false);
                      openApp(app.id);
                    }}
                    className="p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex flex-col items-center gap-2 transition-colors"
                  >
                    <div className="w-11 h-11">
                      <AppSquircleIcon appId={app.id} />
                    </div>
                    <span className="text-[12px] font-semibold text-white">
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
