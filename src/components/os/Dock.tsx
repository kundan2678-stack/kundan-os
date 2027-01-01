import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { APPS_LIST, type AppDefinition } from '../../data/osConfig';
import { AppSquircleIcon } from './AppIcons';
import { useOSStore } from '../../store/useOSStore';
import { playOSSound } from '../../utils/sound';

interface DockItemProps {
  app: AppDefinition;
  mouseX: MotionValue<number>;
}

const DockItem: React.FC<DockItemProps> = ({ app, mouseX }) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const win = useOSStore((s) => s.windows[app.id]);
  const bouncingAppId = useOSStore((s) => s.bouncingAppId);
  const mailHasUnreadBadge = useOSStore((s) => s.mailHasUnreadBadge);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const openApp = useOSStore((s) => s.openApp);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || val === Infinity) return 200;
    return val - (bounds.x + bounds.width / 2);
  });

  const rawSize = useTransform(distance, [-125, 0, 125], [44, 66, 44]);
  const size = useSpring(rawSize, {
    mass: 0.1,
    stiffness: 240,
    damping: 18,
  });

  const isBouncing = bouncingAppId === app.id;
  const showMailBadge = app.id === 'mail' && mailHasUnreadBadge;

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute -top-10 px-2.5 py-1 rounded-lg bg-zinc-950/95 border border-white/18 shadow-xl text-[11.5px] font-medium text-white whitespace-nowrap pointer-events-none backdrop-blur-md"
        >
          {app.dockLabel}
          <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-zinc-950/95 border-r border-b border-white/18" />
        </motion.div>
      )}

      <motion.button
        ref={ref}
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => {
          playOSSound('open', soundEnabled);
          openApp(app.id);
        }}
        style={{
          width: size,
          height: size,
          transform: 'translateZ(0)',
        }}
        animate={isBouncing ? { y: [0, -14, 0, -6, 0] } : { y: 0 }}
        transition={
          isBouncing
            ? { duration: 0.65, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 400, damping: 25 }
        }
        aria-label={`Open ${app.label}`}
        className="relative flex items-center justify-center focus:outline-none transform-gpu"
      >
        <AppSquircleIcon appId={app.id} className="w-full h-full" />

        {showMailBadge && (
          <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF453A] text-white text-[10px] font-bold flex items-center justify-center shadow-[0_2px_6px_rgba(255,69,58,0.65)] ring-2 ring-zinc-950/70">
            1
          </span>
        )}
      </motion.button>

      <div className="h-1.5 flex items-center justify-center mt-1">
        {win.isOpen && (
          <span
            className={`w-1 h-1 rounded-full transition-opacity ${
              win.isMinimized
                ? 'bg-white/45'
                : 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]'
            }`}
          />
        )}
      </div>
    </div>
  );
};

export const Dock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none max-w-[96vw]">
      <nav
        aria-label="Application Dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto glass-dock rounded-[22px] px-3 pt-2.5 pb-1.5 flex items-end gap-2"
      >
        {APPS_LIST.map((app) => (
          <DockItem key={app.id} app={app} mouseX={mouseX} />
        ))}
      </nav>
    </div>
  );
};
