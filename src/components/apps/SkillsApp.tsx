import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Cpu, Layers } from 'lucide-react';
import {
  PROJECTS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';

export const SkillsApp: React.FC = () => {
  const highlightedSkill = useOSStore((s) => s.highlightedSkill);
  const setHighlightedSkill = useOSStore((s) => s.setHighlightedSkill);
  const openApp = useOSStore((s) => s.openApp);

  const [selectedCategory, setSelectedCategory] = useState<
    'all' | SkillCategory['id']
  >('all');

  const visibleCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const matchingProjects = useMemo(() => {
    if (!highlightedSkill) return [];
    const target = highlightedSkill.toLowerCase();
    return PROJECTS.filter((p) =>
      p.techStack.some(
        (t) =>
          t.toLowerCase().includes(target) || target.includes(t.toLowerCase())
      )
    );
  }, [highlightedSkill]);

  return (
    <div className="h-full flex flex-col text-white">
      {/* Category Filter Toolbar */}
      <div className="shrink-0 px-4 py-3 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0A84FF] text-white'
                : 'bg-white/6 text-white/70 hover:bg-white/12 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#0A84FF] text-white'
                  : 'bg-white/6 text-white/70 hover:bg-white/12 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <span className="text-[11px] text-white/50 hidden sm:inline">
          Click any skill to cross-reference projects
        </span>
      </div>

      {/* Bento Grid */}
      <div className="flex-1 overflow-y-auto os-scroll p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCategories.map((category) => (
            <section
              key={category.id}
              className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[14px] font-bold text-white flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: category.accent }}
                    />
                    {category.title}
                  </h2>
                  <p className="text-[11.5px] text-white/55 mt-0.5">
                    {category.subtitle}
                  </p>
                </div>
                <Cpu className="w-4 h-4 text-white/35 shrink-0" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {category.skills.map((skill) => {
                  const active =
                    highlightedSkill?.toLowerCase() === skill.name.toLowerCase();
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        setHighlightedSkill(active ? null : skill.name)
                      }
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-[#0A84FF]/20 border-[#0A84FF] shadow-[0_0_20px_rgba(10,132,255,0.25)]'
                          : 'bg-white/[0.03] border-white/8 hover:bg-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[12.5px] font-semibold text-white">
                          {skill.name}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                            skill.level === 'Core'
                              ? 'bg-[#30D158]/20 text-[#30D158]'
                              : skill.level === 'Proficient'
                              ? 'bg-[#0A84FF]/20 text-[#60A5FA]'
                              : 'bg-white/10 text-white/65'
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/55 mt-1 line-clamp-2">
                        {skill.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Cross-reference Panel */}
        {highlightedSkill && (
          <div className="rounded-2xl bg-white/[0.05] border border-[#0A84FF]/40 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-white">
                <Layers className="w-4 h-4 text-[#0A84FF]" />
                Projects referencing "{highlightedSkill}"
              </div>
              <button
                type="button"
                onClick={() => setHighlightedSkill(null)}
                className="text-[11px] text-white/55 hover:text-white"
              >
                Clear
              </button>
            </div>

            {matchingProjects.length === 0 ? (
              <p className="text-[12px] text-white/60">
                No project slots currently list "{highlightedSkill}" in{' '}
                <code className="font-mono-code text-white/80">
                  portfolioData.ts
                </code>
                .
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {matchingProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() =>
                      openApp('projects', { projectId: proj.id })
                    }
                    className="px-3 py-1.5 rounded-xl bg-[#0A84FF]/18 hover:bg-[#0A84FF]/30 border border-[#0A84FF]/40 text-[12px] font-medium text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
