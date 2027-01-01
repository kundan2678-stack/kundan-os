import React, { useEffect, useRef } from 'react';
import { useOSStore, type WallpaperId } from '../../store/useOSStore';
import { WALLPAPER_PRESETS } from '../../data/osConfig';

interface WallpaperLayerProps {
  wallpaperId: WallpaperId;
}

const STARRY_WALLPAPERS = new Set<WallpaperId>([
  'starry-coast',
  'sequoia-dusk',
  'sonoma-horizon',
  'alpine-midnight',
  'deep-space-mesh',
]);

export const WallpaperLayer: React.FC<WallpaperLayerProps> = ({
  wallpaperId,
}) => {
  const dynamicWallpaper = useOSStore((s) => s.theme.dynamicWallpaper);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  const preset =
    WALLPAPER_PRESETS.find((w) => w.id === wallpaperId) ?? WALLPAPER_PRESETS[0];

  // Lightweight 60fps mouse parallax via direct DOM transform (zero React re-renders)
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;

    if (!dynamicWallpaper) {
      el.style.transform = 'scale(1) translate3d(0px, 0px, 0px)';
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -12;
      targetX = nx;
      targetY = ny;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `scale(1.035) translate3d(${currentX.toFixed(
        2
      )}px, ${currentY.toFixed(2)}px, 0px)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [dynamicWallpaper]);

  const showShootingStars =
    dynamicWallpaper && STARRY_WALLPAPERS.has(wallpaperId);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform transition-transform duration-300 ease-out"
      >
        {/* Fallback / procedural base gradient */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{ background: preset.fallbackGradient }}
        />

        {/* High-res photographic wallpaper layer */}
        {preset.imageUrl && (
          <img
            key={preset.id}
            src={preset.imageUrl}
            alt={preset.name}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 opacity-100"
            draggable={false}
          />
        )}

        {/* Architectural layers for procedural themes */}
        {wallpaperId === 'deep-space-mesh' && (
          <svg
            className="absolute inset-0 w-full h-full opacity-55"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="starPattern"
                width="160"
                height="160"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="18" cy="24" r="0.9" fill="#FFFFFF" opacity="0.65" />
                <circle cx="94" cy="48" r="1.2" fill="#93C5FD" opacity="0.7" />
                <circle cx="140" cy="18" r="0.7" fill="#FFFFFF" opacity="0.45" />
                <circle cx="52" cy="112" r="0.8" fill="#E9D5FF" opacity="0.55" />
                <circle cx="128" cy="134" r="1.1" fill="#FFFFFF" opacity="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#starPattern)" />
          </svg>
        )}

        {wallpaperId === 'minimal-obsidian' && (
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        )}
      </div>

      {/* Subtle Ambient Shooting Stars for Night Landscapes */}
      {showShootingStars && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <span className="shooting-star shooting-star-1" />
          <span className="shooting-star shooting-star-2" />
        </div>
      )}

      {/* Subtle edge vignette for crisp Top Menu Bar & Dock contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 84%, rgba(0,0,0,0.34) 100%)',
        }}
      />
    </div>
  );
};
