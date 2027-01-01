import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  HardDrive,
  Home,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  MoreHorizontal,
  Play,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  type AppId,
} from '../../data/portfolioData';
import { APPS_LIST, APP_MAP } from '../../data/osConfig';
import { useOSStore, type FinderSection } from '../../store/useOSStore';
import { AppSquircleIcon } from '../os/AppIcons';
import { triggerResumeDownload } from '../../utils/pdfGenerator';

const FAVORITES: Array<{
  id: FinderSection;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
  {
    id: 'applications',
    label: 'Applications',
    icon: <LayoutGrid className="w-4 h-4" />,
  },
  { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
  { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
  { id: 'downloads', label: 'Downloads', icon: <Download className="w-4 h-4" /> },
  { id: 'recent', label: 'Recent', icon: <Clock className="w-4 h-4" /> },
  { id: 'portfolio', label: 'Portfolio', icon: <User className="w-4 h-4" /> },
];

export const FinderApp: React.FC = () => {
  const finderSection = useOSStore((s) => s.finderSection);
  const setFinderSection = useOSStore((s) => s.setFinderSection);
  const openApp = useOSStore((s) => s.openApp);
  const pushToast = useOSStore((s) => s.pushToast);

  const [selectedAppId, setSelectedAppId] = useState<AppId>('ai');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOrder, setSortOrder] = useState<'name' | 'default'>('name');
  const [query, setQuery] = useState('');

  const displayedApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = APPS_LIST.filter(
      (a) =>
        !q ||
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
    if (sortOrder === 'name') {
      return [...list].sort((a, b) => a.label.localeCompare(b.label));
    }
    return list;
  }, [query, sortOrder]);

  const inspectedApp = APP_MAP[selectedAppId] ?? APP_MAP.ai;

  const sectionLabel =
    FAVORITES.find((f) => f.id === finderSection)?.label ?? 'Applications';

  return (
    <div className="h-full flex flex-col text-white bg-[#101116]">
      <div className="flex-1 min-h-0 flex flex-col md:flex-row">
        {/* Left Sidebar */}
        <aside className="md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#15161c] p-2.5 flex md:flex-col justify-between gap-2 overflow-x-auto">
          <div className="flex md:flex-col gap-1">
            <div className="hidden md:block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              Favorites
            </div>
            {FAVORITES.map((item) => {
              const active = finderSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFinderSection(item.id)}
                  className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#E11D48]/18 text-[#FDA4AF] border border-[#E11D48]/35'
                      : 'text-white/70 hover:bg-white/8 hover:text-white border border-transparent'
                  }`}
                >
                  <span className={active ? 'text-[#F43F5E]' : 'text-white/50'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="hidden md:block px-2.5 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              Locations
            </div>
            <button
              type="button"
              onClick={() => setFinderSection('applications')}
              className="hidden md:flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12px] text-white/75 hover:bg-white/8"
            >
              <HardDrive className="w-4 h-4 text-white/50" />
              <span>{PROFILE.osName}</span>
            </button>
          </div>

          {/* Storage Card */}
          <div className="hidden md:block p-2.5 rounded-xl bg-white/[0.04] border border-white/8 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
              <HardDrive className="w-3.5 h-3.5 text-[#F43F5E]" />
              <span>{PROFILE.osName}</span>
            </div>
            <div className="text-[10px] text-white/50">
              {APPS_LIST.length} apps • {PROJECTS.length} slots ready
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F43F5E]" />
            </div>
          </div>
        </aside>

        {/* Center Browser */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Finder Toolbar */}
          <div className="shrink-0 px-4 py-2.5 border-b border-white/10 bg-[#14151b] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => setFinderSection('home')}
                  aria-label="Go to Home"
                  className="p-1 rounded-md text-white/55 hover:text-white hover:bg-white/10"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFinderSection('applications')}
                  aria-label="Go to Applications"
                  className="p-1 rounded-md text-white/55 hover:text-white hover:bg-white/10"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-white/6 border border-white/10 text-[12px] font-semibold text-white">
                {sectionLabel}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-lg bg-white/6 p-0.5 border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                  className={`p-1 rounded-md ${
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
                  aria-label="List View"
                  className={`p-1 rounded-md ${
                    viewMode === 'list'
                      ? 'bg-white/15 text-white'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortOrder((s) => (s === 'name' ? 'default' : 'name'))
                }
                className="px-2.5 py-1 rounded-lg bg-white/6 hover:bg-white/12 border border-white/10 text-[11px] font-medium text-white/80 hidden sm:inline-flex"
              >
                Sort: {sortOrder === 'name' ? 'Name' : 'Dock'}
              </button>

              <div className="relative w-36 sm:w-44">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-8 pr-2.5 py-1 rounded-lg bg-white/8 border border-white/10 text-[11.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#F43F5E]"
                />
              </div>
            </div>
          </div>

          {/* Section Content */}
          <div className="flex-1 overflow-y-auto os-scroll p-4 sm:p-5">
            {finderSection === 'applications' || finderSection === 'recent' ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E11D48]/18 border border-[#E11D48]/40 flex items-center justify-center">
                    <LayoutGrid className="w-4 h-4 text-[#F43F5E]" />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-bold text-white">
                      {finderSection === 'recent'
                        ? 'Recent Applications'
                        : 'Applications'}
                    </h2>
                    <p className="text-[11.5px] text-white/50">
                      {displayedApps.length} Applications • Click to inspect or
                      double-click to launch
                    </p>
                  </div>
                </div>

                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {displayedApps.map((app) => {
                      const selected = selectedAppId === app.id;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => setSelectedAppId(app.id)}
                          onDoubleClick={() => openApp(app.id)}
                          className={`group p-3.5 rounded-2xl border text-left transition-all flex flex-col gap-2.5 ${
                            selected
                              ? 'bg-[#E11D48]/12 border-[#E11D48]/70 shadow-[0_0_24px_rgba(225,29,72,0.18)]'
                              : 'bg-white/[0.035] hover:bg-white/[0.07] border-white/10'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="w-11 h-11">
                              <AppSquircleIcon appId={app.id} />
                            </div>
                            <MoreHorizontal className="w-4 h-4 text-white/30 group-hover:text-white/70" />
                          </div>
                          <div>
                            <div className="text-[13px] font-bold text-white">
                              {app.label}
                            </div>
                            <p className="text-[11px] text-white/55 mt-0.5 line-clamp-2 leading-snug">
                              {app.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {displayedApps.map((app) => {
                      const selected = selectedAppId === app.id;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => setSelectedAppId(app.id)}
                          onDoubleClick={() => openApp(app.id)}
                          className={`w-full px-3 py-2 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors ${
                            selected
                              ? 'bg-[#E11D48]/15 border-[#E11D48]/60'
                              : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/8'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 shrink-0">
                              <AppSquircleIcon appId={app.id} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-semibold text-white">
                                {app.label}
                              </div>
                              <div className="text-[11px] text-white/50 truncate">
                                {app.description}
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono-code text-white/45 shrink-0">
                            {app.version}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : finderSection === 'home' || finderSection === 'portfolio' ? (
              <div className="space-y-5 max-w-2xl">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E11D48] via-[#BE123C] to-[#0A84FF] flex items-center justify-center text-2xl font-bold text-white shadow-xl border border-white/20 shrink-0">
                    KS
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-xl font-bold text-white">
                        {PROFILE.name}
                      </h1>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#30D158]/15 border border-[#30D158]/30 text-[#30D158] text-[11px] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#30D158]" />
                        {PROFILE.availabilityBadge}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#FDA4AF] font-medium mt-0.5">
                      {PROFILE.role} • {PROFILE.degree}
                    </p>
                    <p className="text-[12px] text-white/60 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {PROFILE.university} ({PROFILE.batch}) • {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PROFILE.quickStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-3 rounded-xl bg-white/[0.04] border border-white/10"
                    >
                      <div className="text-[10px] text-white/45 uppercase tracking-wider">
                        {stat.label}
                      </div>
                      <div className="text-[12.5px] font-semibold text-white mt-0.5">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  {PROFILE.bio.map((line, i) => (
                    <p
                      key={i}
                      className="text-[13px] text-white/80 leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => openApp('ai')}
                    className="px-4 py-2 rounded-xl bg-[#E11D48] hover:bg-[#F43F5E] text-white text-[12px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Ask KUNDAN AI
                  </button>
                  <button
                    type="button"
                    onClick={() => openApp('projects')}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-white text-[12px] font-medium"
                  >
                    Explore Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => openApp('mail')}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-white text-[12px] font-medium inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contact
                  </button>
                </div>
              </div>
            ) : finderSection === 'projects' ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-[14px] font-bold text-white">
                    Project Showcase Slots
                  </h2>
                  <button
                    type="button"
                    onClick={() => openApp('projects')}
                    className="text-[12px] text-[#F43F5E] hover:underline font-medium"
                  >
                    Open Projects Explorer →
                  </button>
                </div>
                {PROJECTS.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() =>
                      openApp('projects', { projectId: proj.id })
                    }
                    className="w-full p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-left flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-white truncate">
                        {proj.title}
                      </div>
                      <div className="text-[11.5px] text-white/55 truncate mt-0.5">
                        {proj.tagline}
                      </div>
                    </div>
                    <span className="text-[11.5px] text-[#F43F5E] font-medium shrink-0">
                      Inspect →
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4 max-w-lg">
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11">
                      <AppSquircleIcon appId="resume" />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-white">
                        Kundan_Suthar_Resume.pdf
                      </div>
                      <div className="text-[11.5px] text-white/55">
                        Dynamically generated from portfolioData.ts
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      triggerResumeDownload();
                      pushToast({
                        title: 'Resume PDF Downloaded',
                        description: 'Saved Kundan_Suthar_Resume.pdf',
                        variant: 'success',
                      });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#E11D48] hover:bg-[#F43F5E] text-[12px] font-semibold text-white inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between"
                >
                  <div>
                    <div className="text-[13px] font-semibold text-white">
                      GitHub Profile
                    </div>
                    <div className="text-[11.5px] text-white/55">
                      {PROFILE.github}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/60" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Quick Inspector Pane (Applications Mode) */}
        {(finderSection === 'applications' || finderSection === 'recent') && (
          <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-l border-white/10 bg-[#14151b] p-4">
            <div className="space-y-4">
              <div className="flex flex-col items-center text-center pt-2">
                <div className="w-16 h-16 mb-3">
                  <AppSquircleIcon appId={inspectedApp.id} />
                </div>
                <h3 className="text-[14px] font-bold text-white">
                  {inspectedApp.label}
                </h3>
                <span className="text-[11px] text-white/45">Application</span>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10 text-[11.5px]">
                <div className="flex justify-between gap-3">
                  <span className="text-white/45 shrink-0">Description</span>
                  <span className="text-right text-white/85 leading-snug">
                    {inspectedApp.description}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Version</span>
                  <span className="text-white/85 font-mono-code">
                    {inspectedApp.version}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Size</span>
                  <span className="text-white/85">{inspectedApp.size}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Created</span>
                  <span className="text-white/85">{inspectedApp.created}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Last Opened</span>
                  <span className="text-white/85">
                    {inspectedApp.lastOpened}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openApp(inspectedApp.id)}
              className="w-full py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#F43F5E] text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(225,29,72,0.35)] transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Open Application
            </button>
          </aside>
        )}
      </div>
    </div>
  );
};
