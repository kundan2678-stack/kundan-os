import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  FileText,
  Folder,
  Highlighter,
  Pin,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  NOTES_ITEMS,
  PROFILE,
  type NoteItem,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';

const FOLDERS: NoteItem['folder'][] = [
  'Personal Profile',
  'Engineering Philosophy',
  'Currently',
  'Beyond Code',
];

const CUSTOM_NOTES_KEY = 'kundan-os:custom-notes:v1';

function loadCustomNotes(): NoteItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_NOTES_KEY);
    return raw ? (JSON.parse(raw) as NoteItem[]) : [];
  } catch {
    return [];
  }
}

export const NotesApp: React.FC = () => {
  const selectedNoteId = useOSStore((s) => s.selectedNoteId);
  const scratchNoteSignal = useOSStore((s) => s.scratchNoteSignal);
  const setSelectedNoteId = useOSStore((s) => s.setSelectedNoteId);
  const openApp = useOSStore((s) => s.openApp);
  const pushToast = useOSStore((s) => s.pushToast);

  const [customNotes, setCustomNotes] = useState<NoteItem[]>(loadCustomNotes);
  const handledSignalRef = useRef(0);
  const [activeFolder, setActiveFolder] =
    useState<NoteItem['folder']>('Personal Profile');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'full' | 'tldr'>('full');
  const [showHighlights, setShowHighlights] = useState(true);
  const [textScale, setTextScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [copied, setCopied] = useState(false);

  const allNotes = useMemo(
    () => [...NOTES_ITEMS, ...customNotes],
    [customNotes]
  );

  const folderNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q) {
      return allNotes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.preview.toLowerCase().includes(q) ||
          n.paragraphs.some((p) => p.toLowerCase().includes(q))
      );
    }
    return allNotes.filter((n) => n.folder === activeFolder);
  }, [allNotes, activeFolder, search]);

  const activeNote = useMemo(
    () =>
      allNotes.find((n) => n.id === selectedNoteId) ??
      folderNotes[0] ??
      allNotes[0],
    [allNotes, selectedNoteId, folderNotes]
  );

  const pinnedNotes = useMemo(
    () => allNotes.filter((n) => n.pinned),
    [allNotes]
  );

  const handleSelectFolder = (folder: NoteItem['folder']) => {
    setActiveFolder(folder);
    setSearch('');
    const first = allNotes.find((n) => n.folder === folder);
    if (first) setSelectedNoteId(first.id);
  };

  const createScratchNote = (showToast = true) => {
    const id = `note-${Date.now()}`;
    const newNote: NoteItem = {
      id,
      folder: activeFolder,
      title: 'Quick Scratch Note',
      preview: 'Custom visitor note stored locally.',
      updatedAt: 'Just now',
      tldr: 'Custom scratchpad note inside KUNDAN OS Notes.',
      paragraphs: [
        'Write any thoughts, interview questions, or review notes here while exploring KUNDAN OS.',
      ],
    };
    setCustomNotes((prev) => {
      const next = [newNote, ...prev];
      try {
        window.localStorage.setItem(CUSTOM_NOTES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setSelectedNoteId(id);
    if (showToast) {
      pushToast({
        title: 'Created Scratch Note',
        description: `Added to "${activeFolder}".`,
        variant: 'success',
      });
    }
  };

  useEffect(() => {
    if (scratchNoteSignal > handledSignalRef.current) {
      handledSignalRef.current = scratchNoteSignal;
      createScratchNote(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scratchNoteSignal]);

  const handleAddScratchNote = () => createScratchNote(true);

  const isCustomNote = customNotes.some((n) => n.id === activeNote.id);

  const updateCustomNote = (patch: Partial<NoteItem>) => {
    if (!isCustomNote) return;
    setCustomNotes((prev) => {
      const next = prev.map((n) =>
        n.id === activeNote.id ? { ...n, ...patch, updatedAt: 'Just now' } : n
      );
      try {
        window.localStorage.setItem(CUSTOM_NOTES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCopyNoteLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/#note=${activeNote.id}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
      pushToast({
        title: 'Note Reference Copied',
        description: activeNote.title,
        variant: 'success',
      });
    } catch {
      // Ignore clipboard restriction
    }
  };

  const bodyFontSize =
    textScale === 'sm'
      ? 'text-[12.5px]'
      : textScale === 'lg'
      ? 'text-[15px]'
      : 'text-[13.5px]';

  return (
    <div className="h-full flex flex-col text-white bg-[#111217]">
      {/* Top Notes Toolbar */}
      <div className="shrink-0 px-3.5 py-2 border-b border-white/10 bg-[#17181f] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="relative w-48 sm:w-56">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-8 pr-2.5 py-1 rounded-lg bg-white/8 border border-white/10 text-[12px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#E11D48]"
            />
          </div>
          <button
            type="button"
            onClick={handleAddScratchNote}
            title="New Note"
            className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-white/85"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* TL;DR / Full Story */}
          <div className="flex rounded-lg bg-white/8 p-0.5 border border-white/10 text-[11px]">
            <button
              type="button"
              onClick={() => setViewMode('tldr')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === 'tldr'
                  ? 'bg-[#E11D48] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              TL;DR
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === 'full'
                  ? 'bg-[#E11D48] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Full Story
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowHighlights((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 transition-colors ${
              showHighlights
                ? 'bg-white/14 border-white/20 text-white'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            <Highlighter className="w-3 h-3" />
            Highlights
          </button>

          <button
            type="button"
            onClick={() =>
              setTextScale((s) =>
                s === 'lg' ? 'sm' : s === 'sm' ? 'md' : 'lg'
              )
            }
            className="px-2 py-1 rounded-lg bg-white/8 hover:bg-white/14 border border-white/10 text-[11px] font-medium text-white/80"
          >
            A- A+
          </button>

          <button
            type="button"
            onClick={handleCopyNoteLink}
            className="px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/14 border border-white/10 text-[11px] font-medium text-white/85 inline-flex items-center gap-1 hidden sm:inline-flex"
          >
            {copied ? (
              <Check className="w-3 h-3 text-[#30D158]" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            Copy Link
          </button>

          <button
            type="button"
            onClick={() => openApp('resume')}
            className="px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/14 border border-white/10 text-[11px] font-medium text-white/85 inline-flex items-center gap-1 hidden md:inline-flex"
          >
            <FileText className="w-3 h-3" />
            Open Resume
          </button>

          <button
            type="button"
            onClick={() =>
              openApp('ai', { aiPrompt: 'Who is Kundan?' })
            }
            className="px-2.5 py-1 rounded-lg bg-[#E11D48]/18 hover:bg-[#E11D48]/28 border border-[#E11D48]/40 text-[11px] font-semibold text-[#FDA4AF] inline-flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            Ask KUNDAN AI
          </button>
        </div>
      </div>

      {/* 3-Pane Body */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row">
        {/* Pane 1: Folders */}
        <aside className="md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#15161c] p-2.5 flex md:flex-col gap-1 overflow-x-auto">
          <div className="hidden md:block px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            My Notes
          </div>
          {FOLDERS.map((folder) => {
            const count = allNotes.filter((n) => n.folder === folder).length;
            const active = activeFolder === folder && !search;
            return (
              <button
                key={folder}
                type="button"
                onClick={() => handleSelectFolder(folder)}
                className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#E11D48]/20 text-[#FDA4AF] border border-[#E11D48]/35'
                    : 'text-white/70 hover:bg-white/8 hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Folder
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active ? 'text-[#F43F5E]' : 'text-white/50'
                    }`}
                  />
                  <span className="truncate">{folder}</span>
                </span>
                <span className="text-[10.5px] opacity-60">{count}</span>
              </button>
            );
          })}

          <div className="hidden md:block pt-4 px-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Pinned
          </div>
          <div className="hidden md:block space-y-1">
            {pinnedNotes.map((note) => (
              <button
                key={note.id}
                type="button"
                onClick={() => {
                  setActiveFolder(note.folder);
                  setSelectedNoteId(note.id);
                }}
                className="w-full px-2.5 py-1.5 rounded-lg text-left text-[11.5px] text-white/70 hover:bg-white/8 hover:text-white flex items-center gap-2 truncate"
              >
                <Pin className="w-3 h-3 text-[#F43F5E] shrink-0" />
                <span className="truncate">{note.title}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Pane 2: Note List */}
        <div className="md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#121319] p-2.5 space-y-1.5 overflow-y-auto os-scroll max-h-40 md:max-h-none">
          <div className="px-1.5 pb-1">
            <div className="text-[12.5px] font-bold text-white">
              {search ? 'Search Results' : activeFolder}
            </div>
            <div className="text-[10.5px] text-white/45">
              {folderNotes.length} note{folderNotes.length === 1 ? '' : 's'}
            </div>
          </div>

          {folderNotes.map((note) => {
            const active = activeNote.id === note.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setSelectedNoteId(note.id)}
                className={`w-full p-2.5 rounded-xl text-left transition-colors ${
                  active
                    ? 'bg-white/10 border border-white/16'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[12px] font-semibold text-white truncate">
                    {note.title}
                  </span>
                  {note.pinned && (
                    <Pin className="w-3 h-3 text-[#F43F5E] shrink-0" />
                  )}
                </div>
                <div className="text-[11px] text-white/50 truncate mt-0.5">
                  {note.preview}
                </div>
                <div className="text-[10px] text-white/35 mt-1">
                  {note.updatedAt}
                </div>
              </button>
            );
          })}
        </div>

        {/* Pane 3: Note Reader */}
        <div className="flex-1 overflow-y-auto os-scroll p-6 space-y-5">
          <div className="flex items-center justify-between text-[11px] text-white/45">
            <span className="flex items-center gap-1.5 text-[#F43F5E] font-medium">
              <Folder className="w-3.5 h-3.5" />
              {activeNote.folder}
            </span>
            <span>Updated: {activeNote.updatedAt}</span>
          </div>

          <div>
            {isCustomNote ? (
              <input
                type="text"
                value={activeNote.title}
                onChange={(e) => updateCustomNote({ title: e.target.value })}
                aria-label="Scratch note title"
                className="w-full bg-transparent text-2xl font-bold tracking-tight text-white focus:outline-none border-b border-transparent focus:border-[#E11D48]/60 pb-1"
              />
            ) : (
              <h1 className="text-2xl font-bold tracking-tight text-white">
                {activeNote.title}
              </h1>
            )}
            <div className="w-10 h-0.5 rounded-full bg-[#E11D48] mt-2" />
          </div>

          {activeNote.id === 'who-am-i' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-[10px] uppercase tracking-wider text-white/45">
                  Role
                </div>
                <div className="text-[12.5px] font-semibold text-white mt-0.5">
                  {PROFILE.degree} • {PROFILE.role}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-[10px] uppercase tracking-wider text-white/45">
                  Focus
                </div>
                <div className="text-[12.5px] font-semibold text-white mt-0.5">
                  Applied AI • TypeScript • Full-Stack
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-[10px] uppercase tracking-wider text-white/45">
                  Location
                </div>
                <div className="text-[12.5px] font-semibold text-white mt-0.5">
                  {PROFILE.location}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-[10px] uppercase tracking-wider text-white/45">
                  Status
                </div>
                <div className="text-[12.5px] font-semibold text-[#30D158] mt-0.5">
                  {PROFILE.availabilityBadge}
                </div>
              </div>
            </div>
          )}

          {isCustomNote ? (
            <textarea
              rows={8}
              value={activeNote.paragraphs.join('\n\n')}
              onChange={(e) => {
                const text = e.target.value;
                updateCustomNote({
                  paragraphs: [text],
                  preview: text.slice(0, 60) || 'Empty scratch note.',
                  tldr: text.slice(0, 140) || activeNote.tldr,
                });
              }}
              aria-label="Scratch note body"
              className={`w-full rounded-xl bg-white/[0.04] border border-white/12 p-4 ${bodyFontSize} text-white/90 leading-relaxed focus:outline-none focus:border-[#E11D48] resize-y`}
            />
          ) : viewMode === 'tldr' ? (
            <div className="p-4 rounded-2xl bg-[#E11D48]/10 border border-[#E11D48]/30 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FDA4AF]">
                TL;DR Summary
              </div>
              <p className={`${bodyFontSize} text-white/90 leading-relaxed`}>
                {activeNote.tldr}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeNote.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`${bodyFontSize} text-white/85 leading-relaxed`}
                >
                  {p}
                </p>
              ))}
            </div>
          )}

          {showHighlights && activeNote.quote && (
            <blockquote className="p-4 rounded-xl bg-[#E11D48]/10 border-l-2 border-[#E11D48] flex items-start gap-3 text-[13px] italic text-white/85">
              <Code2 className="w-4 h-4 text-[#F43F5E] shrink-0 mt-0.5" />
              <span>“{activeNote.quote}”</span>
            </blockquote>
          )}

          {activeNote.bullets && activeNote.bullets.length > 0 && (
            <ul className="space-y-2 pt-1">
              {activeNote.bullets.map((b, i) => (
                <li
                  key={i}
                  className={`${bodyFontSize} text-white/80 flex items-start gap-2`}
                >
                  <span className="text-[#F43F5E] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
