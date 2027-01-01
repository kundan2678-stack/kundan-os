import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

export const ToastStack: React.FC = () => {
  const toasts = useOSStore((s) => s.toasts);
  const dismissToast = useOSStore((s) => s.dismissToast);

  return (
    <div
      className="fixed top-10 left-1/2 -translate-x-1/2 z-[105] flex flex-col gap-2 w-[92vw] max-w-sm pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.variant === 'success'
              ? CheckCircle2
              : toast.variant === 'warning'
              ? AlertTriangle
              : Info;
          const iconColor =
            toast.variant === 'success'
              ? 'text-[#30D158]'
              : toast.variant === 'warning'
              ? 'text-[#FFBD2E]'
              : 'text-[#0A84FF]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="pointer-events-auto glass-surface rounded-2xl px-3.5 py-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.6)] flex items-start gap-2.5"
            >
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold text-white leading-tight">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-[11.5px] text-white/70 mt-0.5 leading-snug">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="p-0.5 rounded-md text-white/45 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
