import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Keyboard, Layers, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';

export const SystemModals: React.FC = () => {
  const aboutModalOpen = useOSStore((s) => s.aboutModalOpen);
  const shortcutsModalOpen = useOSStore((s) => s.shortcutsModalOpen);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const setShortcutsModalOpen = useOSStore((s) => s.setShortcutsModalOpen);
  const openApp = useOSStore((s) => s.openApp);

  const shortcuts = [
    { keys: '⌘K / Ctrl+K', action: 'Toggle Spotlight Search' },
    { keys: 'Alt+↑', action: 'Toggle Mission Control' },
    { keys: '⌘⇧W / Ctrl+Shift+W', action: 'Close Active Window' },
    { keys: 'Esc', action: 'Close Overlays & Menus' },
    { keys: '⌘1 – ⌘9 / Alt+1 – 9', action: 'Quick-launch Dock Applications' },
    { keys: 'Double-Click Title Bar', action: 'Toggle Window Maximize' },
    { keys: 'Right-Click Wallpaper', action: 'Open Desktop Context Menu' },
    { keys: '↑ / ↓ (Terminal)', action: 'Cycle Terminal Command History' },
    { keys: 'Tab (Terminal)', action: 'Autocomplete Commands' },
  ];

  return (
    <>
      {/* About This Portfolio Modal */}
      <AnimatePresence>
        {aboutModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAboutModalOpen(false)}
            className="fixed inset-0 z-[98] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="About KUNDAN OS"
              className="w-full max-w-md glass-surface rounded-3xl p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] relative"
            >
              <button
                type="button"
                onClick={() => setAboutModalOpen(false)}
                aria-label="Close About dialog"
                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/75"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0A84FF] to-[#1D4ED8] flex items-center justify-center shadow-[0_12px_32px_rgba(10,132,255,0.45)] border border-white/25 mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>

                <h2 className="text-xl font-bold tracking-tight text-white">
                  {PROFILE.osName}
                </h2>
                <p className="text-[12px] text-white/60 mt-0.5">
                  {PROFILE.osVersion}
                </p>
                <p className="text-[13px] text-white/85 mt-3 leading-relaxed">
                  Interactive macOS-inspired portfolio built for{' '}
                  <span className="font-semibold text-white">{PROFILE.name}</span>{' '}
                  — {PROFILE.degree} at {PROFILE.university}.
                </p>

                <div className="w-full mt-5 rounded-2xl bg-white/[0.04] border border-white/10 divide-y divide-white/8 text-left text-[12px]">
                  <div className="px-4 py-2.5 flex justify-between">
                    <span className="text-white/55 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" /> Architecture
                    </span>
                    <span className="text-white/90 font-medium">
                      React 19 • Vite • TypeScript
                    </span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span className="text-white/55 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" /> State & Physics
                    </span>
                    <span className="text-white/90 font-medium">
                      Zustand • Framer Motion • Tailwind v4
                    </span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span className="text-white/55">Data Layer</span>
                    <span className="text-[#30D158] font-mono-code text-[11px]">
                      src/data/portfolioData.ts
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 mt-5 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      setAboutModalOpen(false);
                      openApp('projects');
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white text-[12.5px] font-semibold transition-colors"
                  >
                    Explore Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAboutModalOpen(false);
                      openApp('resume');
                    }}
                    className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-white text-[12.5px] font-medium transition-colors"
                  >
                    View Resume
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Modal */}
      <AnimatePresence>
        {shortcutsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortcutsModalOpen(false)}
            className="fixed inset-0 z-[98] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Keyboard Shortcuts"
              className="w-full max-w-md glass-surface rounded-3xl p-5 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Keyboard className="w-4 h-4 text-[#0A84FF]" />
                  <h3 className="text-[14px] font-semibold text-white">
                    Keyboard Shortcuts
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShortcutsModalOpen(false)}
                  aria-label="Close shortcuts dialog"
                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/75"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {shortcuts.map((item) => (
                  <div
                    key={item.keys}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <span className="text-[12px] text-white/85">{item.action}</span>
                    <kbd className="px-2 py-0.5 rounded bg-white/10 border border-white/12 text-[11px] font-mono-code text-white/90">
                      {item.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
