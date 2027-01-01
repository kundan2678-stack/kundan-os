import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { APPS_LIST } from '../../data/osConfig';
import { useOSStore } from '../../store/useOSStore';
import { AppSquircleIcon } from './AppIcons';
import { playOSSound } from '../../utils/sound';

export const AppLauncher: React.FC = () => {
  const launcherOpen = useOSStore((s) => s.launcherOpen);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const setLauncherOpen = useOSStore((s) => s.setLauncherOpen);
  const openApp = useOSStore((s) => s.openApp);

  const [filter, setFilter] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (launcherOpen) {
      setFilter('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [launcherOpen]);

  const filteredApps = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return APPS_LIST;
    return APPS_LIST.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [filter]);

  return (
    <AnimatePresence>
      {launcherOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setLauncherOpen(false)}
          role="dialog"
          aria-label="Application Launcher"
          className="fixed inset-0 z-[92] bg-black/55 backdrop-blur-3xl flex flex-col items-center justify-center px-6 py-16 select-none"
        >
          {/* Floating Top-Right Close Button */}
          <button
            type="button"
            onClick={() => setLauncherOpen(false)}
            aria-label="Close App Launcher"
            className="fixed top-14 right-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Search Pill */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm mb-10 relative"
          >
            <Search className="w-4 h-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setLauncherOpen(false);
                if (e.key === 'Enter' && filteredApps[0]) {
                  playOSSound('open', soundEnabled);
                  openApp(filteredApps[0].id);
                }
              }}
              placeholder="Search Applications..."
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white/10 border border-white/18 text-[14px] text-white placeholder:text-white/45 focus:outline-none focus:border-[#0A84FF] shadow-2xl"
            />
          </div>

          {/* App Grid */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-8 gap-y-8 max-w-4xl"
          >
            {filteredApps.map((app, idx) => (
              <motion.button
                key={app.id}
                type="button"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.02, duration: 0.2 }}
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playOSSound('open', soundEnabled);
                  openApp(app.id);
                }}
                className="flex flex-col items-center gap-2.5 group focus:outline-none"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20">
                  <AppSquircleIcon appId={app.id} />
                </div>
                <span className="text-[12.5px] font-medium text-white/90 group-hover:text-white drop-shadow">
                  {app.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
