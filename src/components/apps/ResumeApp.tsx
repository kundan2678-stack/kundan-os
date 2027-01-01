import React, { useState } from 'react';
import {
  Copy,
  Download,
  Moon,
  Printer,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TIMELINE_ITEMS,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { triggerResumeDownload } from '../../utils/pdfGenerator';
import { playOSSound } from '../../utils/sound';

export const ResumeApp: React.FC = () => {
  const pushToast = useOSStore((s) => s.pushToast);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);

  const [zoom, setZoom] = useState(100);
  const [paperMode, setPaperMode] = useState<'light' | 'dark'>('light');

  const handleDownload = () => {
    playOSSound('success', soundEnabled);
    triggerResumeDownload();
    pushToast({
      title: 'Resume PDF Downloaded',
      description: 'Saved Kundan_Suthar_Resume.pdf',
      variant: 'success',
    });
  };

  const handleCopySummary = async () => {
    const text = `${PROFILE.name} — ${PROFILE.role}\n${PROFILE.degree}, ${PROFILE.university} (${PROFILE.batch})\nEmail: ${PROFILE.email}\nGitHub: ${PROFILE.github}`;
    try {
      await navigator.clipboard.writeText(text);
      pushToast({
        title: 'Resume Summary Copied',
        description: 'Contact & headline copied to clipboard.',
        variant: 'success',
      });
    } catch {
      pushToast({
        title: 'Copy Summary Ready',
        description: PROFILE.email,
        variant: 'info',
      });
    }
  };

  const isLight = paperMode === 'light';

  return (
    <div className="h-full flex flex-col text-white">
      {/* Toolbar */}
      <div className="shrink-0 px-4 py-2.5 border-b border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(80, z - 10))}
            aria-label="Zoom out"
            className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-white/80"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11.5px] font-mono-code w-11 text-center text-white/75">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(125, z + 10))}
            aria-label="Zoom in"
            className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-white/80"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setPaperMode(isLight ? 'dark' : 'light')}
            className="ml-1 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[11.5px] font-medium inline-flex items-center gap-1.5 text-white/85"
          >
            {isLight ? (
              <>
                <Moon className="w-3.5 h-3.5" /> Dark Paper
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" /> Light Paper
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-[12px] font-medium inline-flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Copy Info</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-[12px] font-medium inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="px-3.5 py-1.5 rounded-lg bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-[12px] font-semibold text-white inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(10,132,255,0.4)]"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="flex-1 overflow-y-auto os-scroll p-4 sm:p-6 bg-black/25 flex justify-center">
        <div
          id="resume-print-sheet"
          style={{ zoom: `${zoom}%` }}
          className={`w-full max-w-[680px] rounded-xl p-6 sm:p-8 shadow-2xl border transition-colors h-fit ${
            isLight
              ? 'bg-[#FAFAFC] text-zinc-900 border-zinc-200'
              : 'bg-zinc-900/90 text-white border-white/12'
          }`}
        >
          {/* Resume Header */}
          <header
            className={`pb-4 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/12'
            }`}
          >
            <h1 className="text-2xl font-bold tracking-tight">
              {PROFILE.name}
            </h1>
            <p
              className={`text-[13.5px] font-semibold mt-0.5 ${
                isLight ? 'text-[#0A84FF]' : 'text-[#60A5FA]'
              }`}
            >
              {PROFILE.role} • {PROFILE.degree}
            </p>
            <div
              className={`flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] mt-2 ${
                isLight ? 'text-zinc-600' : 'text-white/65'
              }`}
            >
              <span>{PROFILE.location}</span>
              <span>•</span>
              <span>{PROFILE.email}</span>
              <span>•</span>
              <span>{PROFILE.githubHandle}</span>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-4 space-y-1.5">
            <h2
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isLight ? 'text-zinc-500' : 'text-white/50'
              }`}
            >
              Profile Summary
            </h2>
            {PROFILE.bio.map((line, i) => (
              <p
                key={i}
                className={`text-[12.5px] leading-relaxed ${
                  isLight ? 'text-zinc-700' : 'text-white/80'
                }`}
              >
                {line}
              </p>
            ))}
          </section>

          {/* Education & Milestones */}
          <section className="mt-5 space-y-2.5">
            <h2
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isLight ? 'text-zinc-500' : 'text-white/50'
              }`}
            >
              Education & Milestones
            </h2>
            {TIMELINE_ITEMS.map((item) => (
              <div key={item.id} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold">{item.title}</span>
                  <span
                    className={`text-[11px] font-mono-code ${
                      isLight ? 'text-zinc-500' : 'text-white/50'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
                <div
                  className={`text-[12px] font-medium ${
                    isLight ? 'text-zinc-600' : 'text-[#60A5FA]'
                  }`}
                >
                  {item.organization} • {item.location}
                </div>
                <p
                  className={`text-[12px] leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-white/70'
                  }`}
                >
                  {item.summary}
                </p>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section className="mt-5 space-y-2">
            <h2
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isLight ? 'text-zinc-500' : 'text-white/50'
              }`}
            >
              Technical Skills
            </h2>
            <div className="space-y-1.5">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="text-[12px] leading-relaxed">
                  <span className="font-semibold">{cat.title}: </span>
                  <span className={isLight ? 'text-zinc-700' : 'text-white/75'}>
                    {cat.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5 space-y-2.5">
            <h2
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isLight ? 'text-zinc-500' : 'text-white/50'
              }`}
            >
              Projects
            </h2>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[12.5px] font-semibold">
                    {proj.title}
                  </span>
                  <span
                    className={`text-[11px] font-mono-code ${
                      isLight ? 'text-zinc-500' : 'text-white/50'
                    }`}
                  >
                    {proj.techStack.join(' • ')}
                  </span>
                </div>
                <p
                  className={`text-[12px] leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-white/70'
                  }`}
                >
                  {proj.tagline}
                </p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};
