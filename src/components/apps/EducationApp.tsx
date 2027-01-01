import React, { useMemo, useState } from 'react';
import { Award, Calendar, ExternalLink, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineEntry } from '../../data/portfolioData';
import { isValidExternalUrl } from '../../utils/urlHelper';

type TimelineFilter = 'All' | 'Education' | 'Certification' | 'Achievement';

export const EducationApp: React.FC = () => {
  const [filter, setFilter] = useState<TimelineFilter>('All');

  const items = useMemo(() => {
    const academicAndMilestones = TIMELINE_ITEMS.filter(
      (t) => t.type !== 'Experience'
    );
    return filter === 'All'
      ? academicAndMilestones
      : academicAndMilestones.filter((t) => t.type === filter);
  }, [filter]);

  const getTypeBadge = (type: TimelineEntry['type']) => {
    switch (type) {
      case 'Education':
        return {
          icon: <GraduationCap className="w-4 h-4 text-[#0A84FF]" />,
          pill: 'bg-[#0A84FF]/15 border-[#0A84FF]/35 text-[#60A5FA]',
        };
      case 'Certification':
        return {
          icon: <Award className="w-4 h-4 text-[#30D158]" />,
          pill: 'bg-[#30D158]/15 border-[#30D158]/35 text-[#30D158]',
        };
      default:
        return {
          icon: <Trophy className="w-4 h-4 text-[#FF9F0A]" />,
          pill: 'bg-[#FF9F0A]/15 border-[#FF9F0A]/35 text-[#FFBD2E]',
        };
    }
  };

  return (
    <div className="h-full flex flex-col text-white bg-[#101116]">
      {/* Toolbar */}
      <div className="shrink-0 px-4 py-3 border-b border-white/10 bg-[#15161c] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Education', 'Certification', 'Achievement'] as TimelineFilter[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors ${
                  filter === tab
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-white/6 text-white/70 hover:bg-white/12 hover:text-white'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
        <span className="text-[11px] text-white/50">
          Editable in portfolioData.ts
        </span>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto os-scroll p-5">
        <div className="relative pl-6 border-l border-white/14 space-y-5 max-w-2xl">
          {items.map((item) => {
            const badge = getTypeBadge(item.type);
            return (
              <article key={item.id} className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-zinc-900 border-2 border-[#0A84FF] shadow-[0_0_12px_rgba(10,132,255,0.5)]" />

                <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.pill}`}
                    >
                      {badge.icon}
                      {item.type}
                    </span>

                    <div className="flex items-center gap-3 text-[11.5px] text-white/55">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-[15px] font-bold text-white">
                      {item.title}
                    </h2>
                    <p className="text-[12.5px] text-[#60A5FA] font-medium mt-0.5">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-[12.5px] text-white/75 leading-relaxed">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="space-y-1 pt-1">
                      {item.highlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="text-[12px] text-white/70 flex items-start gap-2"
                        >
                          <span className="text-[#30D158] mt-0.5">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {isValidExternalUrl(item.credentialUrl) && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] text-[#0A84FF] hover:underline pt-1"
                    >
                      View Credential <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
