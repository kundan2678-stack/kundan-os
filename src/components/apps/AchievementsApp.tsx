import React from 'react';
import { Award, Calendar, ExternalLink, Info, Trophy } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../data/portfolioData';
import { isValidExternalUrl } from '../../utils/urlHelper';

export const AchievementsApp: React.FC = () => {
  const items = TIMELINE_ITEMS.filter(
    (item) => item.type === 'Achievement' || item.type === 'Certification'
  );

  return (
    <div className="h-full flex flex-col text-white bg-[#101116]">
      <div className="shrink-0 px-5 py-3 border-b border-white/10 bg-[#15161c] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[#FACC15]" />
          <span className="text-[13px] font-semibold">
            Hackathons, Certifications & Recognitions
          </span>
        </div>
        <span className="text-[11px] text-white/45">
          {items.length} entries
        </span>
      </div>

      <div className="flex-1 overflow-y-auto os-scroll p-5 space-y-4">
        <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-start gap-2.5 text-[12px] text-white/85">
          <Info className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
          <div>
            Populate your hackathon wins, awards, and verified certifications in{' '}
            <code className="font-mono-code text-yellow-300">
              src/data/portfolioData.ts
            </code>
            .
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-500/15 border border-yellow-500/35 text-yellow-300">
                  {item.type === 'Achievement' ? (
                    <Trophy className="w-3.5 h-3.5" />
                  ) : (
                    <Award className="w-3.5 h-3.5" />
                  )}
                  {item.type}
                </span>
                <span className="text-[11px] text-white/50 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.period}
                </span>
              </div>

              <div>
                <h2 className="text-[14.5px] font-bold text-white">
                  {item.title}
                </h2>
                <p className="text-[12px] text-[#FACC15] font-medium mt-0.5">
                  {item.organization}
                </p>
              </div>

              <p className="text-[12px] text-white/70 leading-relaxed">
                {item.summary}
              </p>

              <ul className="space-y-1">
                {item.highlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="text-[11.5px] text-white/65 flex items-start gap-2"
                  >
                    <span className="text-yellow-400">•</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              {isValidExternalUrl(item.credentialUrl) && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11.5px] text-[#0A84FF] hover:underline pt-1"
                >
                  Verify Credential <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
