import React, { useState } from 'react';
import {
  Image as ImageIcon,
  LayoutGrid,
  RotateCcw,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import { WALLPAPER_PRESETS } from '../../data/osConfig';
import { setAmbientSoundscape, type AmbientMode } from '../../utils/sound';

type SettingsSection = 'wallpaper' | 'appearance' | 'desktop';

export const SettingsApp: React.FC = () => {
  const theme = useOSStore((s) => s.theme);
  const setTheme = useOSStore((s) => s.setTheme);
  const resetWindowLayout = useOSStore((s) => s.resetWindowLayout);
  const replayBoot = useOSStore((s) => s.replayBoot);
  const pushToast = useOSStore((s) => s.pushToast);

  const [section, setSection] = useState<SettingsSection>('wallpaper');

  const navItems: Array<{
    id: SettingsSection;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'wallpaper',
      label: 'Wallpaper',
      icon: <ImageIcon className="w-4 h-4" />,
    },
    {
      id: 'appearance',
      label: 'Glass & Tint',
      icon: <Sliders className="w-4 h-4" />,
    },
    {
      id: 'desktop',
      label: 'Desktop & System',
      icon: <LayoutGrid className="w-4 h-4" />,
    },
  ];

  return (
    <div className="h-full flex flex-col sm:flex-row text-white">
      {/* Sidebar */}
      <aside className="sm:w-48 shrink-0 border-b sm:border-b-0 sm:border-r border-white/10 bg-black/20 p-2.5 flex sm:flex-col gap-1 overflow-x-auto">
        {navItems.map((item) => {
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#0A84FF] text-white'
                  : 'text-white/75 hover:bg-white/8 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Main Settings Content */}
      <div className="flex-1 overflow-y-auto os-scroll p-5 space-y-5">
        {section === 'wallpaper' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-bold">macOS Wallpapers</h2>
                <p className="text-[12px] text-white/55 mt-0.5">
                  Choose from {WALLPAPER_PRESETS.length} curated dark macOS landscapes & abstract shaders.
                </p>
              </div>
              <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/12 text-[12px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={theme.dynamicWallpaper}
                  onChange={(e) =>
                    setTheme({ dynamicWallpaper: e.target.checked })
                  }
                  className="accent-[#E11D48]"
                />
                <span>Live Parallax & Shooting Stars</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {WALLPAPER_PRESETS.map((wp) => {
                const selected = theme.wallpaper === wp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setTheme({ wallpaper: wp.id })}
                    className={`group rounded-2xl overflow-hidden border text-left transition-all ${
                      selected
                        ? 'border-[#E11D48] ring-2 ring-[#E11D48]/40'
                        : 'border-white/14 hover:border-white/30'
                    }`}
                  >
                    <div className="relative h-24 overflow-hidden">
                      <div
                        className="absolute inset-0"
                        style={{ background: wp.previewGradient }}
                      />
                      {wp.imageUrl && (
                        <img
                          src={wp.imageUrl}
                          alt={wp.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      {selected && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#E11D48] text-[10px] font-semibold text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="p-2.5 bg-white/[0.04]">
                      <div className="text-[12.5px] font-semibold text-white">
                        {wp.name}
                      </div>
                      <div className="text-[10.5px] text-white/55 mt-0.5 truncate">
                        {wp.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {section === 'appearance' && (
          <div className="space-y-4 max-w-lg">
            <div>
              <h2 className="text-[15px] font-bold">Glassmorphism & Tint</h2>
              <p className="text-[12px] text-white/55 mt-0.5">
                Tune live CSS variables for surface blur, opacity, and tint.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/12 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[12.5px]">
                  <span className="font-medium">Backdrop Blur</span>
                  <span className="font-mono-code text-[#60A5FA]">
                    {theme.glassBlur}px
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={40}
                  value={theme.glassBlur}
                  onChange={(e) =>
                    setTheme({ glassBlur: Number(e.target.value) })
                  }
                  className="w-full accent-[#0A84FF] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[12.5px]">
                  <span className="font-medium">Surface Opacity</span>
                  <span className="font-mono-code text-[#60A5FA]">
                    {Math.round(theme.glassOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={85}
                  value={Math.round(theme.glassOpacity * 100)}
                  onChange={(e) =>
                    setTheme({ glassOpacity: Number(e.target.value) / 100 })
                  }
                  className="w-full accent-[#0A84FF] cursor-pointer"
                />
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[12.5px] font-medium">Glass Tint Mode</div>
                  <div className="text-[11px] text-white/55">
                    Switch between Obsidian Dark or Frosted Slate tint
                  </div>
                </div>
                <div className="flex rounded-xl bg-white/8 p-0.5 border border-white/10">
                  {(['dark', 'light'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTheme({ glassTint: mode })}
                      className={`px-3 py-1 rounded-lg text-[11.5px] font-medium capitalize transition-colors ${
                        theme.glassTint === mode
                          ? 'bg-[#0A84FF] text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'desktop' && (
          <div className="space-y-4 max-w-lg">
            <div>
              <h2 className="text-[15px] font-bold">Desktop & Window Behavior</h2>
              <p className="text-[12px] text-white/55 mt-0.5">
                Configure desktop widgets, audio feedback, and window positions.
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/12 divide-y divide-white/10">
              <label className="p-4 flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-[13px] font-medium">
                    Desktop Glass Widgets
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    Calendar, Analog Clock, World Time, and Availability
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={theme.widgetsVisible}
                  onChange={(e) =>
                    setTheme({ widgetsVisible: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0A84FF] cursor-pointer"
                />
              </label>

              <label className="p-4 flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-[13px] font-medium">
                    Subtle UI Sound Effects
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    Soft synthesized chimes when launching or closing apps
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={theme.soundEnabled}
                  onChange={(e) =>
                    setTheme({ soundEnabled: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0A84FF] cursor-pointer"
                />
              </label>

              <label className="p-4 flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-[13px] font-medium">Do Not Disturb</div>
                  <div className="text-[11.5px] text-white/55">
                    Focus indicator inside Control Center
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={theme.doNotDisturb}
                  onChange={(e) =>
                    setTheme({ doNotDisturb: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0A84FF] cursor-pointer"
                />
              </label>

              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[13px] font-medium">
                    Ambient Focus Soundscape
                  </div>
                  <div className="text-[11.5px] text-white/55">
                    Synthesized Web Audio rain or deep focus pad
                  </div>
                </div>
                <div className="flex rounded-xl bg-white/8 p-0.5 border border-white/10 text-[11.5px]">
                  {(['off', 'rain', 'focus'] as AmbientMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setAmbientSoundscape(mode);
                        setTheme({ ambientMode: mode });
                      }}
                      className={`px-2.5 py-1 rounded-lg capitalize font-medium transition-colors ${
                        theme.ambientMode === mode
                          ? 'bg-[#E11D48] text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={resetWindowLayout}
                className="px-4 py-2 rounded-xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-[12.5px] font-semibold text-white inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Window Layout
              </button>

              <button
                type="button"
                onClick={replayBoot}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-[12.5px] font-medium inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Replay Boot Intro
              </button>

              <button
                type="button"
                onClick={() => {
                  setTheme({
                    wallpaper: 'starry-coast',
                    glassOpacity: 0.56,
                    glassBlur: 24,
                    widgetsVisible: true,
                    glassTint: 'dark',
                    soundEnabled: true,
                    doNotDisturb: false,
                  });
                  pushToast({
                    title: 'Appearance Restored',
                    description: 'Reset theme settings to KUNDAN OS defaults.',
                    variant: 'success',
                  });
                }}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-[12.5px] font-medium"
              >
                Reset Appearance Defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
