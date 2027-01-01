import React from 'react';
import { Globe } from 'lucide-react';
import { useClock } from '../../hooks/useClock';

const CITIES = [
  { city: 'Jaipur', code: 'IST', tz: 'Asia/Kolkata', pin: { x: 102, y: 36 } },
  {
    city: 'San Francisco',
    code: 'PST',
    tz: 'America/Los_Angeles',
    pin: { x: 24, y: 32 },
  },
  { city: 'London', code: 'GMT', tz: 'Europe/London', pin: { x: 70, y: 24 } },
  { city: 'Tokyo', code: 'JST', tz: 'Asia/Tokyo', pin: { x: 128, y: 33 } },
];

export const WorldTimeWidget: React.FC = () => {
  const now = useClock(10000);

  const formatTime = (tz: string) =>
    now.toLocaleTimeString('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
    });

  return (
    <div className="glass-widget rounded-[20px] p-3.5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center gap-1.5 text-[12px] font-semibold text-white/90 mb-2.5">
        <Globe className="w-3.5 h-3.5 text-white/75" />
        <span>World Time</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* City List */}
        <div className="flex-1 space-y-1.5 min-w-0">
          {CITIES.map((item) => (
            <div
              key={item.city}
              className="flex items-center justify-between text-[11.5px] gap-2"
            >
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-white/80 truncate">{item.city}</span>
                <span className="text-[9.5px] text-white/40 font-mono-code">
                  {item.code}
                </span>
              </div>
              <span className="font-semibold text-white tabular-nums shrink-0">
                {formatTime(item.tz)}
              </span>
            </div>
          ))}
        </div>

        {/* Subtle Dark World Map Silhouette SVG */}
        <svg
          viewBox="0 0 150 76"
          className="w-[104px] h-[54px] shrink-0 opacity-85"
          aria-hidden="true"
        >
          {/* Stylized world continent silhouettes */}
          <path
            d="M12 22 C18 14 34 12 42 18 C46 22 40 31 35 35 C30 39 24 38 18 33 Z"
            fill="rgba(255,255,255,0.14)"
          />
          <path
            d="M34 40 C40 40 47 47 44 59 C42 65 37 68 34 62 C31 55 30 45 34 40 Z"
            fill="rgba(255,255,255,0.13)"
          />
          <path
            d="M62 18 C72 14 86 15 92 21 C88 28 76 29 66 27 C61 25 59 21 62 18 Z"
            fill="rgba(255,255,255,0.15)"
          />
          <path
            d="M66 32 C74 30 84 35 84 47 C82 57 74 62 69 54 C65 46 62 37 66 32 Z"
            fill="rgba(255,255,255,0.14)"
          />
          <path
            d="M86 19 C104 14 128 18 134 29 C130 40 114 45 101 41 C92 38 84 28 86 19 Z"
            fill="rgba(255,255,255,0.16)"
          />
          <path
            d="M116 50 C125 48 134 52 134 59 C130 64 119 64 115 58 Z"
            fill="rgba(255,255,255,0.13)"
          />

          {/* City Markers */}
          {CITIES.map((c, idx) => (
            <g key={c.city}>
              <circle
                cx={c.pin.x}
                cy={c.pin.y}
                r={idx === 0 ? '4' : '2.6'}
                fill={idx === 0 ? 'rgba(255,69,58,0.28)' : 'rgba(10,132,255,0.25)'}
              />
              <circle
                cx={c.pin.x}
                cy={c.pin.y}
                r={idx === 0 ? '1.9' : '1.4'}
                fill={idx === 0 ? '#FF453A' : '#0A84FF'}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
