import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  FolderGit2,
  Search,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import {
  NOTES_ITEMS,
  PROJECTS,
  SKILL_CATEGORIES,
  type AppId,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { APPS_LIST } from '../../data/osConfig';
import { AppSquircleIcon } from './AppIcons';
import { playOSSound } from '../../utils/sound';

interface SearchResult {
  id: string;
  kind: 'App' | 'Project' | 'Skill' | 'Note' | 'Command';
  title: string;
  subtitle: string;
  appId?: AppId;
  action: () => void;
}

const TERMINAL_COMMANDS = [
  { cmd: 'help', desc: 'List available interactive terminal commands' },
  { cmd: 'whoami', desc: 'Print Kundan Suthar profile summary' },
  { cmd: 'neofetch', desc: 'Display KUNDAN OS ASCII art & specs' },
  { cmd: 'ls projects', desc: 'List project slots from portfolioData.ts' },
  { cmd: 'skills', desc: 'Inspect categorized AI & Full-Stack skills' },
  { cmd: 'contact', desc: 'Print email and GitHub details' },
  { cmd: 'sudo hire kundan', desc: 'Trigger recruiter confirmation & celebration' },
];

export const SpotlightModal: React.FC = () => {
  const spotlightOpen = useOSStore((s) => s.spotlightOpen);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const openApp = useOSStore((s) => s.openApp);
  const triggerConfetti = useOSStore((s) => s.triggerConfetti);
  const pushToast = useOSStore((s) => s.pushToast);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (spotlightOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [spotlightOpen]);

  const allItems = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];

    for (const app of APPS_LIST) {
      items.push({
        id: `app-${app.id}`,
        kind: 'App',
        title: app.label,
        subtitle: app.description,
        appId: app.id,
        action: () => openApp(app.id),
      });
    }

    for (const project of PROJECTS) {
      items.push({
        id: `proj-${project.id}`,
        kind: 'Project',
        title: project.title,
        subtitle: `${project.category} • ${project.techStack.join(', ')}`,
        action: () => openApp('projects', { projectId: project.id }),
      });
    }

    for (const cat of SKILL_CATEGORIES) {
      for (const skill of cat.skills) {
        items.push({
          id: `skill-${cat.id}-${skill.name}`,
          kind: 'Skill',
          title: skill.name,
          subtitle: `${cat.title} • ${skill.note}`,
          action: () => openApp('skills', { skill: skill.name }),
        });
      }
    }

    for (const note of NOTES_ITEMS) {
      items.push({
        id: `note-${note.id}`,
        kind: 'Note',
        title: note.title,
        subtitle: `Notes (${note.folder}) • ${note.preview}`,
        action: () => openApp('notes', { noteId: note.id }),
      });
    }

    for (const c of TERMINAL_COMMANDS) {
      items.push({
        id: `cmd-${c.cmd}`,
        kind: 'Command',
        title: c.cmd,
        subtitle: `Terminal command • ${c.desc}`,
        action: () => {
          openApp('terminal');
          if (c.cmd === 'sudo hire kundan') {
            triggerConfetti();
            pushToast({
              title: 'Recruiter Fast-Track Activated',
              description: 'Opening Terminal — welcome aboard!',
              variant: 'success',
            });
          }
        },
      });
    }

    return items;
  }, [openApp, triggerConfetti, pushToast]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 8);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const runResult = (item: SearchResult) => {
    playOSSound('open', soundEnabled);
    setSpotlightOpen(false);
    item.action();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev + 1) % results.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      runResult(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSpotlightOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {spotlightOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setSpotlightOpen(false)}
          className="fixed inset-0 z-[95] bg-black/45 backdrop-blur-sm flex items-start justify-center pt-[16vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Spotlight Search"
            className="w-full max-w-[620px] glass-surface rounded-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-5 h-5 text-white/60 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Spotlight Search — apps, projects, skills, terminal commands..."
                className="flex-1 bg-transparent text-[15px] text-white placeholder:text-white/40 focus:outline-none"
              />
              <kbd className="px-2 py-0.5 text-[10.5px] font-mono-code rounded bg-white/10 text-white/60 border border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto os-scroll p-2 space-y-0.5">
              {results.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-white/50">
                  No results found for "{query}"
                </div>
              ) : (
                results.map((item, idx) => {
                  const selected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => runResult(item)}
                      className={`w-full px-3 py-2.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                        selected ? 'bg-[#0A84FF] text-white' : 'hover:bg-white/8 text-white/90'
                      }`}
                    >
                      {item.appId ? (
                        <div className="w-8 h-8 shrink-0">
                          <AppSquircleIcon appId={item.appId} />
                        </div>
                      ) : (
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            selected ? 'bg-white/20' : 'bg-white/8 border border-white/10'
                          }`}
                        >
                          {item.kind === 'Project' ? (
                            <FolderGit2 className="w-4 h-4" />
                          ) : item.kind === 'Skill' ? (
                            <Code2 className="w-4 h-4" />
                          ) : item.kind === 'Command' ? (
                            <TerminalIcon className="w-4 h-4" />
                          ) : (
                            <Sparkles className="w-4 h-4" />
                          )}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-medium truncate">
                          {item.title}
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            selected ? 'text-white/80' : 'text-white/50'
                          }`}
                        >
                          {item.subtitle}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                            selected
                              ? 'bg-white/20 text-white'
                              : 'bg-white/8 text-white/55'
                          }`}
                        >
                          {item.kind}
                        </span>
                        {selected && <ArrowRight className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] text-white/45">
              <span>↑↓ Navigate • ↵ Launch</span>
              <span>⌘K / Ctrl+K anytime</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
