import React from 'react';
import { Briefcase } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { playOSSound } from '../../utils/sound';

export const AvailabilityWidget: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);

  return (
    <button
      type="button"
      onClick={() => {
        playOSSound('open', soundEnabled);
        openApp('mail');
      }}
      className="w-full text-left glass-widget rounded-[20px] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#30D158] emerald-pulse" />
          <span className="text-[11.5px] font-medium text-white/75">
            Availability
          </span>
        </div>
        <Briefcase className="w-3.5 h-3.5 text-white/45 group-hover:text-white/80 transition-colors" />
      </div>

      <div className="text-[13.5px] font-semibold text-white leading-snug">
        Available for new{' '}
        <span className="text-[#30D158]">opportunities</span>
      </div>
      <div className="text-[11.5px] text-white/60 mt-0.5">
        {PROFILE.availabilityTagline}
      </div>
    </button>
  );
};
