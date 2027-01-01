import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Info,
  Layers,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { isValidExternalUrl } from '../../utils/urlHelper';

type FilterMode = 'All' | 'Featured' | ProjectCategory;

const CATEGORIES: ProjectCategory[] = [
  'AI / ML',
  'Full-Stack',
  'Developer Tools',
  'SaaS',
  'Automation',
  'Experiments',
];

export const ProjectsApp: React.FC = () => {
  const selectedProjectId = useOSStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useOSStore((s) => s.setSelectedProjectId);
  const openApp = useOSStore((s) => s.openApp);
  const pushToast = useOSStore((s) => s.pushToast);

  const [filter, setFilter] = useState<FilterMode>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [columns, setColumns] = useState<2 | 4>(2);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const activeProject = useMemo<ProjectItem | null>(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch =
        filter === 'All'
          ? true
          : filter === 'Featured'
          ? p.featured
          : p.category === filter;
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [filter, search]);

  const hasPlaceholders = PROJECTS.some((p) => p.isPlaceholder);

  const handleLinkClick = (url: string, label: string) => {
    if (isValidExternalUrl(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    pushToast({
      title: `${label} URL Slot Ready`,
      description: `Add your ${label.toLowerCase()} link in src/data/portfolioData.ts.`,
      variant: 'info',
    });
  };

  return (
    <div className="h-full flex text-white bg-[#101116] relative">
      {/* Left Sidebar */}
      <aside className="hidden md:flex w-48 shrink-0 flex-col justify-between border-r border-white/10 bg-[#15161c] p-3">
        <div className="space-y-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setFilter('All')}
              className={`w-full px-2.5 py-1.5 rounded-lg text-[12px] font-medium flex items-center justify-between transition-colors ${
                filter === 'All'
                  ? 'bg-[#E11D48]/18 text-[#FDA4AF] border border-[#E11D48]/35'
                  : 'text-white/75 hover:bg-white/8 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" /> All Projects
              </span>
              <span className="text-[11px] opacity-65">{PROJECTS.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setFilter('Featured')}
              className={`w-full px-2.5 py-1.5 rounded-lg text-[12px] font-medium flex items-center justify-between transition-colors ${
                filter === 'Featured'
                  ? 'bg-[#E11D48]/18 text-[#FDA4AF] border border-[#E11D48]/35'
                  : 'text-white/75 hover:bg-white/8 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5" /> Featured
              </span>
              <span className="text-[11px] opacity-65">
                {PROJECTS.filter((p) => p.featured).length}
              </span>
            </button>
          </div>

          <div className="space-y-1">
            <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              Categories
            </div>
            {CATEGORIES.map((cat) => {
              const count = PROJECTS.filter((p) => p.category === cat).length;
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`w-full px-2.5 py-1.5 rounded-lg text-[12px] font-medium flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-[#E11D48]/18 text-[#FDA4AF] border border-[#E11D48]/35'
                      : 'text-white/70 hover:bg-white/8 border border-transparent'
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  <span className="text-[10.5px] opacity-55">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 space-y-1">
          <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-1">
            Quick Links
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-2.5 py-1.5 rounded-lg text-[11.5px] text-white/70 hover:bg-white/8 hover:text-white flex items-center justify-between"
          >
            <span className="flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" /> GitHub Profile
            </span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
          <button
            type="button"
            onClick={() => openApp('ai', { aiPrompt: 'Show me his projects.' })}
            className="w-full px-2.5 py-1.5 rounded-lg text-[11.5px] text-white/70 hover:bg-white/8 hover:text-white flex items-center justify-between"
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F43F5E]" /> Ask KUNDAN AI
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Filter & Search Bar */}
        <div className="shrink-0 px-4 py-3 border-b border-white/10 bg-[#14151b] space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'AI / ML', 'Full-Stack'] as FilterMode[]).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#E11D48]/22 border-[#E11D48]/60 text-[#FDA4AF]'
                      : 'bg-white/[0.04] border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects by title or tech stack..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-[12px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            <div className="flex rounded-lg bg-white/6 p-0.5 border border-white/10">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid layout"
                className={`p-1.5 rounded-md ${
                  viewMode === 'grid'
                    ? 'bg-white/15 text-white'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List layout"
                className={`p-1.5 rounded-md ${
                  viewMode === 'list'
                    ? 'bg-white/15 text-white'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="hidden sm:flex rounded-lg bg-white/6 p-0.5 border border-white/10 text-[11px]">
              <button
                type="button"
                onClick={() => setColumns(2)}
                className={`px-2 py-1 rounded-md font-medium ${
                  columns === 2 ? 'bg-white/15 text-white' : 'text-white/55'
                }`}
              >
                2 col
              </button>
              <button
                type="button"
                onClick={() => setColumns(4)}
                className={`px-2 py-1 rounded-md font-medium ${
                  columns === 4 ? 'bg-white/15 text-white' : 'text-white/55'
                }`}
              >
                4 col
              </button>
            </div>
          </div>
        </div>

        {/* Grid / List Cards */}
        <div className="flex-1 overflow-y-auto os-scroll p-4 sm:p-5">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-[13px] text-white/50">
              No projects in this filter yet. Update{' '}
              <code className="font-mono-code text-white/75">
                src/data/portfolioData.ts
              </code>{' '}
              or switch back to All.
            </div>
          ) : viewMode === 'grid' ? (
            <div
              className={`grid gap-4 ${
                columns === 4
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => setSelectedProjectId(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProjectId(project.id);
                    }
                  }}
                  className="group cursor-pointer rounded-2xl bg-[#16171d] hover:bg-[#1b1c24] border border-white/10 hover:border-[#E11D48]/50 overflow-hidden flex flex-col justify-between transition-colors shadow-lg"
                >
                  {/* Dramatic Architectural Visual Banner */}
                  <div className="relative h-36 overflow-hidden bg-[#090a0e] p-4 flex flex-col justify-end border-b border-white/8">
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        background: `radial-gradient(circle at 50% 40%, ${project.accentColor}40 0%, transparent 65%), linear-gradient(135deg, #0b0c12 0%, #151018 100%)`,
                      }}
                    />
                    {/* Crisp SVG geometric beam */}
                    <svg
                      viewBox="0 0 320 140"
                      className="absolute inset-0 w-full h-full opacity-55 group-hover:scale-105 transition-transform duration-500"
                      aria-hidden="true"
                    >
                      <line
                        x1="80"
                        y1="0"
                        x2="80"
                        y2="140"
                        stroke={project.accentColor}
                        strokeOpacity="0.45"
                        strokeWidth="2"
                      />
                      <line
                        x1="240"
                        y1="0"
                        x2="240"
                        y2="140"
                        stroke={project.accentColor}
                        strokeOpacity="0.45"
                        strokeWidth="2"
                      />
                      <circle
                        cx="160"
                        cy="66"
                        r="34"
                        fill="none"
                        stroke={project.accentColor}
                        strokeWidth="2.5"
                        strokeOpacity="0.65"
                      />
                      <text
                        x="160"
                        y="75"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fillOpacity="0.24"
                        fontSize="28"
                        fontWeight="800"
                      >
                        0{project.slotNumber}
                      </text>
                    </svg>

                    <div className="relative z-10">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/65">
                        {project.category}
                      </div>
                      <div className="text-[13.5px] font-bold text-white truncate">
                        {project.title}
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold text-white group-hover:text-[#FDA4AF] transition-colors truncate">
                          {project.title}
                        </span>
                        <span
                          className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${project.accentColor}24`,
                            color: project.accentColor,
                          }}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-white/60 line-clamp-2 leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/8">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-white/7 border border-white/10 text-[10.5px] text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-[#F43F5E] shrink-0" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="w-full p-4 rounded-2xl bg-[#16171d] hover:bg-[#1c1d26] border border-white/10 text-left flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-bold text-white truncate">
                        {project.title}
                      </span>
                      <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-white/10 text-white/75">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-[12px] text-white/60 truncate mt-1">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="text-[12px] font-semibold text-[#F43F5E] shrink-0 inline-flex items-center gap-1">
                    Quick Look <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Editable Slot Helper Bar (Dismissible) */}
        {hasPlaceholders && !bannerDismissed && (
          <div className="shrink-0 px-4 py-2 bg-amber-500/12 border-t border-amber-500/25 flex items-center justify-between gap-3 text-[11.5px] text-amber-200">
            <div className="flex items-center gap-2 truncate">
              <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">
                4 structured project slots ready — edit{' '}
                <code className="font-mono-code text-white">
                  src/data/portfolioData.ts
                </code>{' '}
                to plug in your real builds.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss hint"
              className="p-0.5 text-amber-200/70 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Case Study / Quick Look Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="absolute inset-0 z-30 bg-black/70 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeProject.title}
              className="w-full max-w-2xl max-h-full rounded-2xl bg-[#121319] border border-white/16 shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-white/10 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${activeProject.accentColor}24`,
                        color: activeProject.accentColor,
                      }}
                    >
                      {activeProject.category}
                    </span>
                    <span className="text-[11px] text-white/45 font-mono-code">
                      {activeProject.status} • {activeProject.year}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white mt-1.5">
                    {activeProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close Case Study"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/75 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto os-scroll p-5 space-y-5">
                <div className="grid grid-cols-3 gap-2.5">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-xl bg-white/[0.04] border border-white/10"
                    >
                      <div className="text-[10.5px] text-white/45 uppercase tracking-wider">
                        {m.label}
                      </div>
                      <div className="text-[13px] font-semibold text-white mt-0.5">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[11.5px] font-semibold uppercase tracking-wider text-white/50">
                    Overview
                  </h3>
                  <p className="text-[13px] text-white/85 leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[11.5px] font-semibold uppercase tracking-wider text-white/50">
                    Problem Statement
                  </h3>
                  <p className="text-[13px] text-white/80 leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
                      <Layers className="w-3.5 h-3.5 text-[#F43F5E]" />
                      Architecture
                    </div>
                    <ul className="space-y-1.5 text-[12px] text-white/75">
                      {activeProject.architecture.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#F43F5E] font-mono-code">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
                      <Sparkles className="w-3.5 h-3.5 text-[#30D158]" />
                      Key Features
                    </div>
                    <ul className="space-y-1.5 text-[12px] text-white/75">
                      {activeProject.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#30D158]">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="text-[11.5px] font-semibold uppercase tracking-wider text-white/50 mb-2">
                    Tech Stack (click to inspect in Skills)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => openApp('skills', { skill: tech })}
                        className="px-2.5 py-1 rounded-lg bg-white/8 hover:bg-[#E11D48]/25 border border-white/12 hover:border-[#E11D48]/50 text-[11.5px] font-medium text-white transition-colors"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="px-3.5 py-1.5 rounded-xl bg-white/8 hover:bg-white/14 text-[12px] font-medium text-white/85 inline-flex items-center gap-1.5"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  Back to Grid
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick(activeProject.githubUrl, 'GitHub Repo')
                    }
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/14 text-[12px] font-medium text-white inline-flex items-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    GitHub
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick(activeProject.liveUrl, 'Live Demo')
                    }
                    className="px-4 py-1.5 rounded-xl bg-[#E11D48] hover:bg-[#F43F5E] text-[12px] font-semibold text-white inline-flex items-center gap-1.5"
                  >
                    Live Demo <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
