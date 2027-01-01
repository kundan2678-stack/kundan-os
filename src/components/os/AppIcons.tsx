import React from 'react';
import type { AppId } from '../../data/portfolioData';

interface AppSquircleIconProps {
  appId: AppId;
  className?: string;
}

/**
 * High-definition 256x256 vector macOS squircle icons with multi-stop 3D lighting,
 * crisp geometricPrecision rendering, inner specular rim highlights, and zero raster blur.
 */
export const AppSquircleIcon: React.FC<AppSquircleIconProps> = ({
  appId,
  className = 'w-full h-full',
}) => {
  const wrapperClass = `relative overflow-hidden rounded-[22.5%] select-none transform-gpu will-change-transform shadow-[0_8px_20px_rgba(0,0,0,0.52),inset_0_1.5px_0_rgba(255,255,255,0.42),inset_0_-1px_0_rgba(0,0,0,0.35)] ring-1 ring-white/20 ${className}`;

  switch (appId) {
    case 'finder':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-finder-l" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5EC4FF" />
                <stop offset="55%" stopColor="#1B8EFF" />
                <stop offset="100%" stopColor="#0560DB" />
              </linearGradient>
              <linearGradient id="hd-finder-r" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#D7E8FF" />
              </linearGradient>
              <linearGradient id="hd-finder-seam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#063B99" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#063B99" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-finder-l)" />
            <path
              d="M138 0 H256 V256 H112 C130 202 142 150 124 132 C106 114 126 50 138 0 Z"
              fill="url(#hd-finder-r)"
            />
            <path
              d="M138 0 C126 50 106 114 124 132 C142 150 130 202 112 256 H132 C148 202 156 150 138 130 C122 112 138 50 150 0 Z"
              fill="url(#hd-finder-seam)"
            />
            <rect x="68" y="76" width="18" height="36" rx="9" fill="#0B2447" />
            <rect x="170" y="76" width="18" height="36" rx="9" fill="#0B2447" />
            <path
              d="M66 158 C96 192 160 192 190 158"
              fill="none"
              stroke="#0B2447"
              strokeWidth="14"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'ai':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hd-ai-bg" cx="50%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#26273B" />
                <stop offset="100%" stopColor="#090A10" />
              </radialGradient>
              <radialGradient id="hd-ai-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.7" />
                <stop offset="70%" stopColor="#EC4899" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#090A10" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hd-ai-cyan" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="hd-ai-pink" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F43F5E" />
                <stop offset="55%" stopColor="#D946EF" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <linearGradient id="hd-ai-mint" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-ai-bg)" />
            <circle cx="128" cy="128" r="96" fill="url(#hd-ai-glow)" />
            {/* Dark outer orbital ring */}
            <circle
              cx="128"
              cy="128"
              r="78"
              fill="#0B0E1A"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3"
            />
            {/* Interlocking Apple-Intelligence style glowing ribbons */}
            <ellipse
              cx="128"
              cy="128"
              rx="66"
              ry="38"
              transform="rotate(-28 128 128)"
              fill="none"
              stroke="url(#hd-ai-cyan)"
              strokeWidth="16"
              strokeOpacity="0.92"
            />
            <ellipse
              cx="128"
              cy="128"
              rx="66"
              ry="38"
              transform="rotate(34 128 128)"
              fill="none"
              stroke="url(#hd-ai-pink)"
              strokeWidth="16"
              strokeOpacity="0.9"
            />
            <ellipse
              cx="128"
              cy="128"
              rx="58"
              ry="32"
              transform="rotate(90 128 128)"
              fill="none"
              stroke="url(#hd-ai-mint)"
              strokeWidth="12"
              strokeOpacity="0.82"
            />
            <circle cx="128" cy="128" r="24" fill="#FFFFFF" fillOpacity="0.92" />
            <circle cx="128" cy="128" r="14" fill="#BAE6FD" />
          </svg>
        </div>
      );

    case 'notes':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-notes-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
              <linearGradient id="hd-notes-paper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F1F5F9" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-notes-paper)" />
            <rect width="256" height="68" fill="url(#hd-notes-top)" />
            <rect y="68" width="256" height="4" fill="#CA8A04" fillOpacity="0.35" />
            {/* Ruled lines */}
            <line x1="0" y1="112" x2="256" y2="112" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="0" y1="156" x2="256" y2="156" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="0" y1="200" x2="256" y2="200" stroke="#CBD5E1" strokeWidth="3" />
            {/* Dotted tear perforation */}
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={14 + i * 17.5}
                cy="78"
                r="2.2"
                fill="#94A3B8"
                fillOpacity="0.7"
              />
            ))}
          </svg>
        </div>
      );

    case 'projects':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-proj-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF7A18" />
                <stop offset="52%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
              <linearGradient id="hd-brush" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FECDD3" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-proj-bg)" />
            {/* Subtle highlight arc */}
            <circle cx="56" cy="48" r="110" fill="#FFFFFF" fillOpacity="0.1" />
            {/* Precision Diagonal Stylus / Rocket Pen */}
            <g transform="rotate(-40 128 128)">
              <rect
                x="56"
                y="108"
                width="124"
                height="38"
                rx="19"
                fill="url(#hd-brush)"
              />
              <path d="M180 108 L216 127 L180 146 Z" fill="#FFF1F2" />
              <rect
                x="88"
                y="108"
                width="14"
                height="38"
                fill="#9F1239"
                fillOpacity="0.35"
              />
            </g>
            <path
              d="M42 192 C72 184 96 202 126 196"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'experience':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-exp-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E2018" />
                <stop offset="100%" stopColor="#120B08" />
              </linearGradient>
              <linearGradient id="hd-leather" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B45309" />
                <stop offset="48%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
              <linearGradient id="hd-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#CA8A04" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-exp-bg)" />
            {/* Handle */}
            <path
              d="M92 80 V66 C92 56 100 50 110 50 H146 C156 50 164 56 164 66 V80"
              fill="none"
              stroke="#92400E"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Briefcase body */}
            <rect
              x="36"
              y="78"
              width="184"
              height="126"
              rx="22"
              fill="url(#hd-leather)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.5"
            />
            {/* Top flap */}
            <path
              d="M36 100 C36 86 46 78 60 78 H196 C210 78 220 86 220 100 V126 C188 140 68 140 36 126 Z"
              fill="#92400E"
              fillOpacity="0.88"
            />
            {/* Gold Buckle */}
            <rect
              x="114"
              y="120"
              width="28"
              height="24"
              rx="6"
              fill="url(#hd-gold)"
            />
            <rect x="122" y="128" width="12" height="8" rx="2" fill="#451A03" />
          </svg>
        </div>
      );

    case 'skills':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-skills-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3F3F46" />
                <stop offset="50%" stopColor="#18181B" />
                <stop offset="100%" stopColor="#09090B" />
              </linearGradient>
              <linearGradient id="hd-code-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-skills-bg)" />
            <rect
              x="22"
              y="22"
              width="212"
              height="212"
              rx="42"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.5"
            />
            {/* Crisp </> */}
            <path
              d="M92 88 L46 128 L92 168"
              fill="none"
              stroke="url(#hd-code-stroke)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M164 88 L210 128 L164 168"
              fill="none"
              stroke="url(#hd-code-stroke)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="142"
              y1="74"
              x2="114"
              y2="182"
              stroke="#E11D48"
              strokeWidth="16"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'achievements':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hd-trophy-bg" cx="50%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#292524" />
                <stop offset="100%" stopColor="#09090B" />
              </radialGradient>
              <linearGradient id="hd-trophy-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF9C3" />
                <stop offset="40%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-trophy-bg)" />
            {/* Trophy Handles */}
            <path
              d="M78 72 H52 C44 72 40 80 42 90 C46 112 64 124 84 124"
              fill="none"
              stroke="url(#hd-trophy-gold)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M178 72 H204 C212 72 216 80 214 90 C210 112 192 124 172 124"
              fill="none"
              stroke="url(#hd-trophy-gold)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Cup */}
            <path
              d="M74 52 H182 V106 C182 142 158 164 128 164 C98 164 74 142 74 106 Z"
              fill="url(#hd-trophy-gold)"
            />
            {/* Gloss */}
            <path
              d="M90 64 H112 V112 C112 134 104 146 96 146 C88 134 90 110 90 64 Z"
              fill="#FFFFFF"
              fillOpacity="0.34"
            />
            {/* Stem & Pedestal */}
            <rect x="116" y="162" width="24" height="28" fill="#D97706" />
            <rect x="86" y="190" width="84" height="22" rx="6" fill="url(#hd-trophy-gold)" />
          </svg>
        </div>
      );

    case 'education':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-edu-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#090D16" />
              </linearGradient>
              <linearGradient id="hd-cap-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-edu-bg)" />
            <path
              d="M128 56 L220 98 L128 140 L36 98 Z"
              fill="url(#hd-cap-top)"
            />
            <path
              d="M72 118 V164 C72 184 97 198 128 198 C159 198 184 184 184 164 V118 L128 144 Z"
              fill="#94A3B8"
            />
            <path
              d="M202 106 V164"
              stroke="#FACC15"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="202" cy="174" r="10" fill="#FDE047" />
          </svg>
        </div>
      );

    case 'resume':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-res-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-res-bg)" />
            <rect
              x="36"
              y="28"
              width="184"
              height="200"
              rx="18"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="3"
            />
            <rect x="56" y="50" width="58" height="58" rx="14" fill="#0A84FF" />
            <circle cx="85" cy="72" r="11" fill="#FFFFFF" />
            <path d="M66 100 C70 88 100 88 104 100" fill="#FFFFFF" />
            <rect x="128" y="58" width="72" height="12" rx="6" fill="#0F172A" />
            <rect x="128" y="80" width="54" height="10" rx="5" fill="#64748B" />
            <rect x="56" y="132" width="144" height="11" rx="5.5" fill="#334155" />
            <rect x="56" y="156" width="120" height="11" rx="5.5" fill="#64748B" />
            <rect x="56" y="180" width="134" height="11" rx="5.5" fill="#94A3B8" />
            <rect x="56" y="202" width="96" height="10" rx="5" fill="#CBD5E1" />
          </svg>
        </div>
      );

    case 'terminal':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-term-frame" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3F3F46" />
                <stop offset="100%" stopColor="#18181B" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-term-frame)" />
            <rect
              x="22"
              y="28"
              width="212"
              height="200"
              rx="24"
              fill="#090A0F"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="4"
            />
            <path
              d="M64 92 L106 128 L64 164"
              fill="none"
              stroke="#30D158"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="122" y="148" width="66" height="16" rx="8" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case 'mail':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-mail-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#56CCF2" />
                <stop offset="50%" stopColor="#0A84FF" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-mail-bg)" />
            <rect
              x="36"
              y="68"
              width="184"
              height="120"
              rx="20"
              fill="#FFFFFF"
            />
            <path
              d="M42 76 L128 142 L214 76"
              fill="none"
              stroke="#0A84FF"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M46 180 L94 134 M210 180 L162 134"
              stroke="#93C5FD"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'settings':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 256 256"
            className="w-full h-full"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hd-set-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94A3B8" />
                <stop offset="55%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <linearGradient id="hd-gear-metal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#hd-set-bg)" />
            <circle cx="128" cy="128" r="88" fill="#0F172A" fillOpacity="0.45" />
            <g transform="translate(128 128)">
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x="-11"
                  y="-86"
                  width="22"
                  height="30"
                  rx="7"
                  fill="url(#hd-gear-metal)"
                  transform={`rotate(${i * 30})`}
                />
              ))}
              <circle r="60" fill="url(#hd-gear-metal)" />
              <circle r="38" fill="#334155" />
              <circle r="18" fill="#CBD5E1" />
            </g>
          </svg>
        </div>
      );
  }
};
