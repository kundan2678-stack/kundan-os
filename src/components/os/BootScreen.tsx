import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '../../store/useOSStore';

export const BootScreen: React.FC = () => {
  const bootComplete = useOSStore((s) => s.bootComplete);
  const bootKey = useOSStore((s) => s.bootKey);
  const setBootComplete = useOSStore((s) => s.setBootComplete);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (bootComplete) return;
    setProgress(0);

    const start = performance.now();
    const duration = 820;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setBootComplete(true), 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const skip = () => setBootComplete(true);
    window.addEventListener('keydown', skip, { once: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', skip);
    };
  }, [bootComplete, bootKey, setBootComplete]);

  return (
    <AnimatePresence>
      {!bootComplete && (
        <motion.div
          key={`boot-${bootKey}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setBootComplete(true)}
          role="button"
          tabIndex={0}
          aria-label="KUNDAN OS boot screen — click or press any key to skip"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#03050a] cursor-pointer select-none"
        >
          {/* Minimal monochrome Kundan OS geometric emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/15 shadow-[0_0_50px_rgba(255,255,255,0.08)]">
              <svg
                viewBox="0 0 48 48"
                className="w-9 h-9 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 10 V38 M14 25 L31 11 M21 20 L33 38"
                  stroke="currentColor"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="34" cy="12" r="2.2" fill="#0A84FF" />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <div className="text-[11px] font-semibold tracking-[0.28em] text-white/80 uppercase">
                KUNDAN OS
              </div>
              <div className="w-44 h-1 rounded-full bg-white/12 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-white/80 via-white to-[#0A84FF] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[11px] text-white/40 mt-1">
                Click or press any key to skip
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
