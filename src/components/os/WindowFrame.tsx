import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useOSStore, type WindowState } from '../../store/useOSStore';
import { playOSSound } from '../../utils/sound';

interface WindowFrameProps {
  win: WindowState;
  children: React.ReactNode;
}

type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export const WindowFrame: React.FC<WindowFrameProps> = ({ win, children }) => {
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const focusWindow = useOSStore((s) => s.focusWindow);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const minimizeWindow = useOSStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useOSStore((s) => s.toggleMaximizeWindow);
  const updateWindowPosition = useOSStore((s) => s.updateWindowPosition);
  const updateWindowSize = useOSStore((s) => s.updateWindowSize);

  const isActive = activeWindowId === win.id;
  const [lightsHovered, setLightsHovered] = useState(false);
  const interactionRef = useRef<{
    type: 'drag' | 'resize';
    dir?: ResizeDir;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  if (!win.isOpen) return null;

  const handleTitleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    focusWindow(win.id);
    if (win.isMaximized) return;

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    interactionRef.current = {
      type: 'drag',
      startX: e.clientX,
      startY: e.clientY,
      origX: win.position.x,
      origY: win.position.y,
      origW: win.size.width,
      origH: win.size.height,
    };
  };

  const handleTitleBarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const active = interactionRef.current;
    if (!active || active.type !== 'drag') return;
    const dx = e.clientX - active.startX;
    const dy = e.clientY - active.startY;
    updateWindowPosition(win.id, {
      x: active.origX + dx,
      y: active.origY + dy,
    });
  };

  const handleTitleBarPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactionRef.current?.type === 'drag') {
      interactionRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const startResize = (dir: ResizeDir) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.isMaximized) return;
    e.stopPropagation();
    focusWindow(win.id);
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    interactionRef.current = {
      type: 'resize',
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.position.x,
      origY: win.position.y,
      origW: win.size.width,
      origH: win.size.height,
    };
  };

  const moveResize = (e: React.PointerEvent<HTMLDivElement>) => {
    const active = interactionRef.current;
    if (!active || active.type !== 'resize' || !active.dir) return;
    const dx = e.clientX - active.startX;
    const dy = e.clientY - active.startY;
    const dir = active.dir;

    let nextW = active.origW;
    let nextH = active.origH;
    let nextX = active.origX;
    let nextY = active.origY;

    if (dir.includes('e')) {
      nextW = Math.max(win.minSize.width, active.origW + dx);
    }
    if (dir.includes('s')) {
      nextH = Math.max(win.minSize.height, active.origH + dy);
    }
    if (dir.includes('w')) {
      const candidateW = Math.max(win.minSize.width, active.origW - dx);
      nextX = active.origX + (active.origW - candidateW);
      nextW = candidateW;
    }
    if (dir.includes('n')) {
      const candidateH = Math.max(win.minSize.height, active.origH - dy);
      const maxTop = active.origY + (active.origH - candidateH);
      if (maxTop >= 34) {
        nextY = maxTop;
        nextH = candidateH;
      } else {
        nextY = 34;
        nextH = Math.max(win.minSize.height, active.origH + (active.origY - 34));
      }
    }

    updateWindowSize(win.id, { width: nextW, height: nextH }, { x: nextX, y: nextY });
  };

  const endResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactionRef.current?.type === 'resize') {
      interactionRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const maxTargetStyle = win.isMaximized
    ? {
        x: 10,
        y: 38,
        width: typeof window !== 'undefined' ? window.innerWidth - 20 : 1200,
        height: typeof window !== 'undefined' ? window.innerHeight - 126 : 700,
      }
    : {
        x: win.position.x,
        y: win.position.y,
        width: win.size.width,
        height: win.size.height,
      };

  const resizeHandles: Array<{ dir: ResizeDir; className: string }> = [
    { dir: 'n', className: 'top-0 left-3 right-3 h-1.5 cursor-ns-resize' },
    { dir: 's', className: 'bottom-0 left-3 right-3 h-1.5 cursor-ns-resize' },
    { dir: 'e', className: 'right-0 top-3 bottom-3 w-1.5 cursor-ew-resize' },
    { dir: 'w', className: 'left-0 top-3 bottom-3 w-1.5 cursor-ew-resize' },
    { dir: 'nw', className: 'top-0 left-0 w-3 h-3 cursor-nwse-resize' },
    { dir: 'ne', className: 'top-0 right-0 w-3 h-3 cursor-nesw-resize' },
    { dir: 'sw', className: 'bottom-0 left-0 w-3 h-3 cursor-nesw-resize' },
    { dir: 'se', className: 'bottom-0 right-0 w-3 h-3 cursor-nwse-resize' },
  ];

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      onPointerDown={() => focusWindow(win.id)}
      initial={{
        opacity: 0,
        scale: 0.92,
        x: maxTargetStyle.x,
        y: maxTargetStyle.y + 18,
      }}
      animate={
        win.isMinimized
          ? {
              opacity: 0,
              scale: 0.35,
              x:
                typeof window !== 'undefined'
                  ? window.innerWidth / 2 - maxTargetStyle.width / 2
                  : maxTargetStyle.x,
              y: typeof window !== 'undefined' ? window.innerHeight - 40 : 700,
              pointerEvents: 'none' as const,
            }
          : {
              opacity: 1,
              scale: 1,
              x: maxTargetStyle.x,
              y: maxTargetStyle.y,
              pointerEvents: 'auto' as const,
            }
      }
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 32,
        mass: 0.8,
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: maxTargetStyle.width,
        height: maxTargetStyle.height,
        zIndex: win.zIndex,
      }}
      className={`rounded-2xl overflow-hidden flex flex-col transition-shadow duration-200 ${
        isActive ? 'glass-window-active' : 'glass-window-inactive'
      }`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={handleTitleBarPointerDown}
        onPointerMove={handleTitleBarPointerMove}
        onPointerUp={handleTitleBarPointerUp}
        onDoubleClick={() => {
          playOSSound('click', soundEnabled);
          toggleMaximizeWindow(win.id);
        }}
        className="h-10 shrink-0 px-3.5 flex items-center justify-between border-b border-white/10 bg-white/[0.03] cursor-grab active:cursor-grabbing select-none"
      >
        {/* Traffic Lights */}
        <div
          className="flex items-center gap-2 z-10"
          onPointerDown={(e) => e.stopPropagation()}
          onMouseEnter={() => setLightsHovered(true)}
          onMouseLeave={() => setLightsHovered(false)}
        >
          <button
            type="button"
            onClick={() => {
              playOSSound('close', soundEnabled);
              closeWindow(win.id);
            }}
            aria-label={`Close ${win.title}`}
            className="w-3 h-3 rounded-full flex items-center justify-center transition-colors shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.28)]"
            style={{
              backgroundColor:
                isActive || lightsHovered ? '#FF5F56' : '#4A4A4C',
            }}
          >
            {lightsHovered && (
              <svg viewBox="0 0 10 10" className="w-2 h-2 text-black/75">
                <path
                  d="M2.5 2.5 L7.5 7.5 M7.5 2.5 L2.5 7.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playOSSound('click', soundEnabled);
              minimizeWindow(win.id);
            }}
            aria-label={`Minimize ${win.title}`}
            className="w-3 h-3 rounded-full flex items-center justify-center transition-colors shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.28)]"
            style={{
              backgroundColor:
                isActive || lightsHovered ? '#FFBD2E' : '#4A4A4C',
            }}
          >
            {lightsHovered && (
              <svg viewBox="0 0 10 10" className="w-2 h-2 text-black/75">
                <path
                  d="M2 5 H8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playOSSound('click', soundEnabled);
              toggleMaximizeWindow(win.id);
            }}
            aria-label={`Maximize ${win.title}`}
            className="w-3 h-3 rounded-full flex items-center justify-center transition-colors shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.28)]"
            style={{
              backgroundColor:
                isActive || lightsHovered ? '#27C93F' : '#4A4A4C',
            }}
          >
            {lightsHovered && (
              <svg viewBox="0 0 10 10" className="w-2 h-2 text-black/75">
                <path
                  d="M5 2 V8 M2 5 H8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Centered Window Title */}
        <div
          className={`text-[12.5px] font-medium tracking-tight truncate px-4 ${
            isActive ? 'text-white/90' : 'text-white/45'
          }`}
        >
          {win.title}
        </div>

        {/* Right spacer / quick status */}
        <div className="w-14 flex justify-end">
          <span className="text-[10px] font-medium text-white/30 hidden sm:inline">
            {win.isMaximized ? 'Max' : ''}
          </span>
        </div>
      </div>

      {/* Window App Body */}
      <div className="flex-1 min-h-0 overflow-hidden relative">{children}</div>

      {/* 8-Way Resize Handles */}
      {!win.isMaximized &&
        resizeHandles.map((handle) => (
          <div
            key={handle.dir}
            onPointerDown={startResize(handle.dir)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            className={`absolute z-20 ${handle.className}`}
            aria-hidden="true"
          />
        ))}
    </motion.section>
  );
};
