import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOSStore } from '../../store/useOSStore';
import { CalendarWidget } from './CalendarWidget';
import { ClockWidget } from './ClockWidget';
import { WorldTimeWidget } from './WorldTimeWidget';
import { AvailabilityWidget } from './AvailabilityWidget';

export const DesktopWidgets: React.FC = () => {
  const widgetsVisible = useOSStore((s) => s.theme.widgetsVisible);
  const bootComplete = useOSStore((s) => s.bootComplete);

  return (
    <AnimatePresence>
      {widgetsVisible && bootComplete && (
        <motion.aside
          aria-label="Desktop Widgets"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-[44px] right-5 z-10 w-[348px] space-y-3 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.35 }}
            className="grid grid-cols-2 gap-3"
          >
            <CalendarWidget />
            <ClockWidget />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.35 }}
          >
            <WorldTimeWidget />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.35 }}
          >
            <AvailabilityWidget />
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
