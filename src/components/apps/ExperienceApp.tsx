import React from 'react';
import { Briefcase, Calendar, Info, MapPin } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';

export const ExperienceApp: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const experienceItems = TIMELINE_ITEMS.filter(
    (item) => item.type === 'Experience'
  );

  return (
    <div className="h-full flex flex-col text-white bg-[#101116]">
      <div className="shrink-0 px-5 py-3 border-b border-white/10 bg-[#15161c] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-[#F59E0B]" />
          <span className="text-[13px] font-semibold">
            Work & Internship Experience
          </span>
        </div>
        <button
          type="button"
          onClick={() => openApp('resume')}
          className="text-[12px] text-[#0A84FF] hover:underline font-medium"
        >
          View Resume →
        </button>
      </div>

      <div className="flex-1 overflow-y-auto os-scroll p-5 space-y-4">
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-[12px] text-white/85">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            Add your internships, freelance work, or research roles in{' '}
            <code className="font-mono-code text-amber-300">
              src/data/portfolioData.ts
            </code>{' '}
            under <code className="font-mono-code">TIMELINE_ITEMS</code>.
          </div>
        </div>

        <div className="space-y-4 max-w-2xl">
          {experienceItems.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white/[0.04] border border-white/12 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[15.5px] font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="text-[13px] text-[#F59E0B] font-medium mt-0.5">
                    {item.organization}
                  </p>
                </div>
                <div className="text-right text-[11.5px] text-white/55 space-y-0.5">
                  <div className="flex items-center gap-1 justify-end">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </div>
                  <div className="flex items-center gap-1 justify-end">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </div>
                </div>
              </div>

              <p className="text-[12.5px] text-white/75 leading-relaxed">
                {item.summary}
              </p>

              <ul className="space-y-1.5">
                {item.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="text-[12px] text-white/70 flex items-start gap-2"
                  >
                    <span className="text-[#30D158]">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {item.tags && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/8 border border-white/10 text-[11px] text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
