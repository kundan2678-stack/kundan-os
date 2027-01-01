import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type AppId,
} from '../../data/portfolioData';
import { useOSStore, type WallpaperId } from '../../store/useOSStore';
import { playOSSound } from '../../utils/sound';

interface HistoryEntry {
  id: string;
  command?: string;
  output: React.ReactNode;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls projects',
  'open finder',
  'open ai',
  'open notes',
  'open projects',
  'open experience',
  'open skills',
  'open achievements',
  'open education',
  'open resume',
  'open mail',
  'open settings',
  'skills',
  'contact',
  'theme starry',
  'theme sequoia',
  'theme sonoma',
  'theme ventura',
  'theme monterey',
  'theme alpine',
  'theme space',
  'theme obsidian',
  'date',
  'clear',
  'sudo hire kundan',
];

const QUICK_CHIPS = [
  'help',
  'neofetch',
  'ls projects',
  'open ai',
  'sudo hire kundan',
];

const VALID_APPS: AppId[] = [
  'finder',
  'ai',
  'notes',
  'projects',
  'experience',
  'skills',
  'achievements',
  'education',
  'resume',
  'terminal',
  'mail',
  'settings',
];

export const TerminalApp: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const setTheme = useOSStore((s) => s.setTheme);
  const triggerConfetti = useOSStore((s) => s.triggerConfetti);
  const pushToast = useOSStore((s) => s.pushToast);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);

  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>(() => [
    {
      id: 'welcome',
      output: (
        <div className="space-y-1 text-white/80">
          <div className="text-[#30D158] font-semibold">
            Welcome to KUNDAN OS Interactive Shell (zsh v5.9)
          </div>
          <div className="text-white/60">
            Type <span className="text-[#60A5FA]">help</span> to see available
            commands, or click a quick command below.
          </div>
        </div>
      ),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [entries]);

  const suggestion = useMemo(() => {
    const trimmed = input.toLowerCase();
    if (!trimmed) return '';
    const match = KNOWN_COMMANDS.find(
      (cmd) => cmd.startsWith(trimmed) && cmd !== trimmed
    );
    return match ? match.slice(trimmed.length) : '';
  }, [input]);

  const appendEntry = (command: string, output: React.ReactNode) => {
    setEntries((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, command, output },
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIndex(-1);
    setInput('');

    const parts = trimmed.split(/\s+/);
    const base = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    if (base === 'clear') {
      setEntries([]);
      return;
    }

    if (base === 'help') {
      appendEntry(
        trimmed,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[12px]">
          <div>
            <span className="text-[#60A5FA]">whoami</span> — Developer identity
          </div>
          <div>
            <span className="text-[#60A5FA]">neofetch</span> — ASCII system specs
          </div>
          <div>
            <span className="text-[#60A5FA]">ls projects</span> — List project slots
          </div>
          <div>
            <span className="text-[#60A5FA]">open &lt;app&gt;</span> — Launch any OS app
          </div>
          <div>
            <span className="text-[#60A5FA]">skills</span> — Technical stack matrix
          </div>
          <div>
            <span className="text-[#60A5FA]">contact</span> — Email & GitHub links
          </div>
          <div>
            <span className="text-[#60A5FA]">theme &lt;preset&gt;</span> — Switch wallpaper
          </div>
          <div>
            <span className="text-[#30D158]">sudo hire kundan</span> — Easter egg
          </div>
        </div>
      );
      return;
    }

    if (base === 'whoami') {
      appendEntry(
        trimmed,
        <div className="space-y-1 text-white/85">
          <div className="text-white font-semibold">
            {PROFILE.name} — {PROFILE.role}
          </div>
          <div className="text-white/65">
            {PROFILE.degree} • {PROFILE.university} ({PROFILE.batch})
          </div>
          <div className="text-[#30D158]">{PROFILE.availabilityBadge}</div>
        </div>
      );
      return;
    }

    if (base === 'neofetch') {
      appendEntry(
        trimmed,
        <div className="flex flex-col sm:flex-row gap-4 py-1 text-[12px]">
          <pre className="text-[#0A84FF] leading-tight font-bold select-none">
{`   _  __ _   _ _   _ ____    _    _   _ 
  | |/ /| | | | \\ | |  _ \\  / \\  | \\ | |
  | ' / | | | |  \\| | | | |/ _ \\ |  \\| |
  | . \\ | |_| | |\\  | |_| / ___ \\| |\\  |
  |_|\\_\\ \\___/|_| \\_|____/_/   \\_\\_| \\_|`}
          </pre>
          <div className="space-y-0.5 text-white/85">
            <div>
              <span className="text-[#60A5FA] font-semibold">OS:</span>{' '}
              {PROFILE.osName} ({PROFILE.osVersion})
            </div>
            <div>
              <span className="text-[#60A5FA] font-semibold">Host:</span>{' '}
              {PROFILE.university}
            </div>
            <div>
              <span className="text-[#60A5FA] font-semibold">Degree:</span>{' '}
              {PROFILE.degree}
            </div>
            <div>
              <span className="text-[#60A5FA] font-semibold">Shell:</span> zsh
              (Web-Native Interactive)
            </div>
            <div>
              <span className="text-[#60A5FA] font-semibold">UI Engine:</span>{' '}
              React 19 + Framer Motion + Zustand
            </div>
            <div>
              <span className="text-[#60A5FA] font-semibold">Location:</span>{' '}
              {PROFILE.location}
            </div>
          </div>
        </div>
      );
      return;
    }

    if (trimmed.toLowerCase() === 'ls projects' || base === 'ls') {
      appendEntry(
        trimmed,
        <div className="space-y-1 text-[12px]">
          {PROJECTS.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-2">
              <span className="text-[#0A84FF]">drwxr-xr-x</span>
              <span className="text-white font-semibold">{p.title}</span>
              <span className="text-white/50">[{p.category}]</span>
              <span className="text-[#30D158] text-[11px]">
                ({p.techStack.join(', ')})
              </span>
            </div>
          ))}
        </div>
      );
      return;
    }

    if (base === 'skills') {
      appendEntry(
        trimmed,
        <div className="space-y-1.5 text-[12px]">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <span className="text-[#BF5AF2] font-semibold">{cat.title}: </span>
              <span className="text-white/85">
                {cat.skills.map((s) => s.name).join(' • ')}
              </span>
            </div>
          ))}
        </div>
      );
      return;
    }

    if (base === 'contact') {
      appendEntry(
        trimmed,
        <div className="space-y-1 text-[12px]">
          <div>
            <span className="text-[#60A5FA]">Email:</span> {PROFILE.email}
          </div>
          <div>
            <span className="text-[#60A5FA]">GitHub:</span> {PROFILE.github}
          </div>
          <div>
            <span className="text-[#60A5FA]">LinkedIn:</span>{' '}
            {PROFILE.linkedin || '[Configure in src/data/portfolioData.ts]'}
          </div>
        </div>
      );
      return;
    }

    if (base === 'date') {
      appendEntry(
        trimmed,
        <div className="text-white/80">{new Date().toString()}</div>
      );
      return;
    }

    if (base === 'open') {
      const target = arg as AppId;
      if (VALID_APPS.includes(target)) {
        playOSSound('open', soundEnabled);
        openApp(target);
        appendEntry(
          trimmed,
          <div className="text-[#30D158]">Launching {target}...</div>
        );
      } else {
        appendEntry(
          trimmed,
          <div className="text-[#FF453A]">
            Unknown app "{arg}". Try: {VALID_APPS.join(', ')}
          </div>
        );
      }
      return;
    }

    if (base === 'theme') {
      const map: Record<string, WallpaperId> = {
        starry: 'starry-coast',
        'starry-coast': 'starry-coast',
        sequoia: 'sequoia-dusk',
        'sequoia-dusk': 'sequoia-dusk',
        sonoma: 'sonoma-horizon',
        'sonoma-horizon': 'sonoma-horizon',
        ventura: 'ventura-bloom',
        'ventura-bloom': 'ventura-bloom',
        monterey: 'monterey-canyon',
        'monterey-canyon': 'monterey-canyon',
        alpine: 'alpine-midnight',
        'alpine-midnight': 'alpine-midnight',
        space: 'deep-space-mesh',
        'deep-space-mesh': 'deep-space-mesh',
        obsidian: 'minimal-obsidian',
        'minimal-obsidian': 'minimal-obsidian',
      };
      const wp = map[arg];
      if (wp) {
        setTheme({ wallpaper: wp });
        appendEntry(
          trimmed,
          <div className="text-[#30D158]">Switched wallpaper to {wp}</div>
        );
      } else {
        appendEntry(
          trimmed,
          <div className="text-[#FFBD2E]">
            Usage: theme [starry | sequoia | sonoma | ventura | monterey | alpine | space | obsidian]
          </div>
        );
      }
      return;
    }

    if (trimmed.toLowerCase() === 'sudo hire kundan') {
      playOSSound('success', soundEnabled);
      triggerConfetti();
      pushToast({
        title: 'sudo hire kundan — Authorized!',
        description: 'Opening Mail composer or send an offer anytime.',
        variant: 'success',
      });
      appendEntry(
        trimmed,
        <div className="p-2.5 rounded-lg bg-[#30D158]/15 border border-[#30D158]/40 text-[#30D158] space-y-1">
          <div className="font-bold">
            [sudo] password for recruiter: ******** — ACCESS GRANTED
          </div>
          <div className="text-white/90">
            Kundan Suthar is ready for AI Engineering & Full-Stack opportunities!
          </div>
          <button
            type="button"
            onClick={() => openApp('mail')}
            className="mt-1 inline-block px-2.5 py-1 rounded bg-[#30D158] text-black font-semibold text-[11px]"
          >
            Open Mail Composer →
          </button>
        </div>
      );
      return;
    }

    appendEntry(
      trimmed,
      <div className="text-[#FF453A]">
        zsh: command not found: {trimmed}. Type{' '}
        <span className="text-[#60A5FA]">help</span> for available commands.
      </div>
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(cmdHistory.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestion) {
        setInput(input + suggestion);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full bg-[#090b10]/95 flex flex-col font-mono-code text-[12.5px] text-white cursor-text"
    >
      {/* Quick Command Chips */}
      <div className="shrink-0 px-3.5 py-2 border-b border-white/8 bg-white/[0.02] flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[10.5px] text-white/40 mr-1 shrink-0">Quick:</span>
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(chip);
            }}
            className="px-2 py-0.5 rounded-md bg-white/8 hover:bg-white/16 border border-white/10 text-[11px] text-white/80 whitespace-nowrap transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto os-scroll p-4 space-y-3"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command && (
              <div className="flex items-center gap-2">
                <span className="text-[#30D158] font-semibold">
                  kundan@macos
                </span>
                <span className="text-white/45">~ %</span>
                <span className="text-white">{entry.command}</span>
              </div>
            )}
            <div className="pl-0.5">{entry.output}</div>
          </div>
        ))}

        {/* Active Prompt */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[#30D158] font-semibold shrink-0">
            kundan@macos
          </span>
          <span className="text-white/45 shrink-0">~ %</span>
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal command input"
              className="w-full bg-transparent text-white focus:outline-none caret-[#30D158]"
            />
            {suggestion && (
              <span className="absolute left-0 pointer-events-none text-white/30">
                <span className="opacity-0">{input}</span>
                {suggestion}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
