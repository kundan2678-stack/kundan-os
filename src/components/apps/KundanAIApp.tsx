import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Code2,
  FolderGit2,
  Info,
  Layers,
  Mail,
  MessageSquare,
  Plus,
  Rocket,
  Send,
  Settings,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TIMELINE_ITEMS,
  type AppId,
} from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { AppSquircleIcon } from '../os/AppIcons';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: Array<{ label: string; appId: AppId }>;
}

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  messages: ChatMessage[];
}

const SUGGESTED_PROMPTS = [
  {
    icon: <User className="w-4 h-4 text-[#F43F5E]" />,
    label: 'Who is Kundan?',
  },
  {
    icon: <Layers className="w-4 h-4 text-[#F43F5E]" />,
    label: 'Show me his projects.',
  },
  {
    icon: <Code2 className="w-4 h-4 text-[#F43F5E]" />,
    label: 'What technologies does he work with?',
  },
  {
    icon: <Briefcase className="w-4 h-4 text-[#F43F5E]" />,
    label: 'Tell me about his education & background.',
  },
  {
    icon: <Rocket className="w-4 h-4 text-[#F43F5E]" />,
    label: 'What makes his builds stand out?',
  },
  {
    icon: <Sparkles className="w-4 h-4 text-[#F43F5E]" />,
    label: 'Is he available for opportunities?',
  },
  {
    icon: <Mail className="w-4 h-4 text-[#F43F5E]" />,
    label: 'How can I contact him?',
  },
];

function generatePortfolioAnswer(query: string): {
  text: string;
  actions?: Array<{ label: string; appId: AppId }>;
} {
  const q = query.toLowerCase();

  if (q.includes('who') || q.includes('about') || q.includes('kundan')) {
    return {
      text: `${PROFILE.name} is an ${PROFILE.role} pursuing ${PROFILE.degree} at ${PROFILE.university} (${PROFILE.batch}).\n\n${PROFILE.bio.join(
        '\n\n'
      )}`,
      actions: [
        { label: 'Open Finder Profile', appId: 'finder' },
        { label: 'Read Full Notes', appId: 'notes' },
      ],
    };
  }

  if (q.includes('project') || q.includes('build') || q.includes('work')) {
    const projectSummary = PROJECTS.map(
      (p) => `• ${p.title} (${p.category}) — ${p.techStack.join(', ')}`
    ).join('\n');
    return {
      text: `Here are the ${PROJECTS.length} structured project slots currently configured in KUNDAN OS:\n\n${projectSummary}\n\nOpen the Projects app to inspect architecture breakdowns and Case Study Quick Look modals.`,
      actions: [
        { label: 'Open Projects Explorer', appId: 'projects' },
        { label: 'Run ls projects in Terminal', appId: 'terminal' },
      ],
    };
  }

  if (
    q.includes('tech') ||
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('language')
  ) {
    const cats = SKILL_CATEGORIES.map(
      (c) => `• ${c.title}: ${c.skills.map((s) => s.name).join(', ')}`
    ).join('\n');
    return {
      text: `Kundan's technical stack spans AI/ML and Full-Stack Engineering:\n\n${cats}`,
      actions: [{ label: 'Open Skills Matrix', appId: 'skills' }],
    };
  }

  if (
    q.includes('education') ||
    q.includes('university') ||
    q.includes('college') ||
    q.includes('experience') ||
    q.includes('background')
  ) {
    const timeline = TIMELINE_ITEMS.map(
      (t) => `• [${t.type}] ${t.title} — ${t.organization} (${t.period})`
    ).join('\n');
    return {
      text: `Academic & Career Timeline:\n\n${timeline}`,
      actions: [
        { label: 'Open Education', appId: 'education' },
        { label: 'Open Experience', appId: 'experience' },
      ],
    };
  }

  if (
    q.includes('available') ||
    q.includes('hire') ||
    q.includes('opportunity') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('reach')
  ) {
    return {
      text: `Yes — ${PROFILE.availabilityBadge}! (${PROFILE.availabilityTagline})\n\nDirect contact channels:\n• Email: ${PROFILE.email}\n• GitHub: ${PROFILE.githubHandle}\n• Location: ${PROFILE.location}`,
      actions: [
        { label: 'Open Mail Composer', appId: 'mail' },
        { label: 'View Resume PDF', appId: 'resume' },
      ],
    };
  }

  if (q.includes('stand out') || q.includes('os') || q.includes('feature')) {
    return {
      text: `KUNDAN OS combines desktop-grade engineering with attention to micro-interactions: Framer Motion dock magnification, draggable & 8-way resizable windows, Spotlight Search (⌘K), a working interactive zsh Terminal, live PDF resume generation, and an automatic iOS Home Screen below 768px — all driven cleanly from src/data/portfolioData.ts.`,
      actions: [
        { label: 'Explore Terminal', appId: 'terminal' },
        { label: 'Customize in Settings', appId: 'settings' },
      ],
    };
  }

  return {
    text: `I'm Kundan's portfolio assistant grounded in his live workspace data. Ask about his background at ${PROFILE.university}, his ${PROJECTS.length} project showcase slots, his AI/Full-Stack skills, or how to contact him at ${PROFILE.email}.`,
    actions: [
      { label: 'Explore Projects', appId: 'projects' },
      { label: 'Open Mail', appId: 'mail' },
    ],
  };
}

export const KundanAIApp: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const pendingAIPrompt = useOSStore((s) => s.pendingAIPrompt);
  const setPendingAIPrompt = useOSStore((s) => s.setPendingAIPrompt);

  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: 'conv-initial',
      title: 'Portfolio Overview',
      createdAt: 'Now',
      messages: [],
    },
  ]);
  const [activeConvId, setActiveConvId] = useState('conv-initial');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const activeConv = useMemo(
    () =>
      conversations.find((c) => c.id === activeConvId) ?? conversations[0],
    [conversations, activeConvId]
  );

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? {
              ...c,
              title: c.messages.length === 0 ? trimmed.slice(0, 32) : c.title,
              messages: [...c.messages, userMsg],
            }
          : c
      )
    );
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = generatePortfolioAnswer(trimmed);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        actions: reply.actions,
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConv.id
            ? { ...c, messages: [...c.messages, aiMsg] }
            : c
        )
      );
      setIsTyping(false);
    }, 280);
  };

  useEffect(() => {
    if (pendingAIPrompt) {
      const prompt = pendingAIPrompt;
      setPendingAIPrompt(null);
      sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingAIPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv.messages.length, isTyping]);

  const handleNewConversation = () => {
    const nextId = `conv-${Date.now()}`;
    setConversations((prev) => [
      {
        id: nextId,
        title: 'New Conversation',
        createdAt: 'Just now',
        messages: [],
      },
      ...prev,
    ]);
    setActiveConvId(nextId);
  };

  const handleClear = () => {
    const freshId = `conv-${Date.now()}`;
    setConversations([
      {
        id: freshId,
        title: 'Portfolio Overview',
        createdAt: 'Now',
        messages: [],
      },
    ]);
    setActiveConvId(freshId);
  };

  return (
    <div className="h-full flex text-white bg-[#101116]">
      {/* Left Conversation Sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-white/10 bg-[#15161c] p-3">
        <div className="flex items-center gap-2.5 px-1.5 py-2 mb-3">
          <div className="w-8 h-8 shrink-0">
            <AppSquircleIcon appId="ai" />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-bold tracking-wide text-white">
              KUNDAN AI
            </div>
            <div className="text-[10.5px] text-white/50 truncate">
              Personal AI Assistant
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNewConversation}
          className="w-full py-2 px-3 rounded-xl bg-[#E11D48]/18 hover:bg-[#E11D48]/28 border border-[#E11D48]/40 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors mb-4"
        >
          <Plus className="w-3.5 h-3.5" />
          New Conversation
        </button>

        <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/40 px-1.5 mb-2">
          Recent Conversations
        </div>

        <div className="flex-1 overflow-y-auto os-scroll space-y-1">
          {conversations.map((conv) => {
            const active = conv.id === activeConv.id;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => setActiveConvId(conv.id)}
                className={`w-full px-2.5 py-2 rounded-xl text-left flex items-start gap-2 transition-colors ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-white/65 hover:bg-white/5 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-70" />
                <div className="min-w-0">
                  <div className="text-[12px] font-medium truncate">
                    {conv.title}
                  </div>
                  <div className="text-[10px] text-white/40">
                    {conv.createdAt}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={handleClear}
            className="w-full px-2.5 py-1.5 rounded-lg text-[11.5px] text-white/65 hover:text-white hover:bg-white/8 flex items-center gap-2 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Conversations
          </button>
          <button
            type="button"
            onClick={() => openApp('settings')}
            className="w-full px-2.5 py-1.5 rounded-lg text-[11.5px] text-white/65 hover:text-white hover:bg-white/8 flex items-center gap-2 transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Assistant Area */}
      <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        {/* Subtle top crimson radial ambience */}
        <div
          className="absolute inset-x-0 top-0 h-56 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(225,29,72,0.16) 0%, transparent 70%)',
          }}
        />

        {/* Top Bar Actions */}
        <div className="shrink-0 px-4 py-2.5 flex items-center justify-between border-b border-white/8 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-semibold text-white/85 md:hidden">
              KUNDAN AI
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-white/50">
              <Bot className="w-3.5 h-3.5 text-[#F43F5E]" />
              Grounded in src/data/portfolioData.ts
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleNewConversation}
              className="px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/14 text-[11px] font-medium text-white/85 inline-flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> New Chat
            </button>
            <button
              type="button"
              onClick={() => openApp('finder')}
              title="Open Portfolio Finder"
              className="p-1.5 rounded-lg bg-white/8 hover:bg-white/14 text-white/80"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Messages or Hero */}
        <div className="flex-1 overflow-y-auto os-scroll px-5 py-4 relative z-10">
          {activeConv.messages.length === 0 ? (
            <div className="max-w-2xl mx-auto flex flex-col items-center text-center pt-1">
              <div className="w-12 h-12 mb-2.5">
                <AppSquircleIcon appId="ai" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/[0.06] border border-white/12 text-[11px] text-white/85 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#30D158]" />
                Online • Portfolio Knowledge Base
              </div>

              <h1 className="text-xl font-bold tracking-tight text-white">
                Hey! I'm{' '}
                <span className="text-[#F43F5E]">{PROFILE.shortName}'s</span>{' '}
                personal AI assistant.
              </h1>
              <p className="text-[12px] text-white/60 mt-1 max-w-md">
                Think of me as your interactive guide to his projects, skills,
                education, and engineering approach.
              </p>

              {/* Quick Badges */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/12 text-[10.5px] font-medium text-white/85">
                  {PROFILE.degree}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/12 text-[10.5px] font-medium text-white/85">
                  {PROFILE.university}
                </span>
                <button
                  type="button"
                  onClick={() => openApp('resume')}
                  className="px-2.5 py-0.5 rounded-full bg-[#E11D48]/15 hover:bg-[#E11D48]/25 border border-[#E11D48]/40 text-[10.5px] font-semibold text-[#FDA4AF] inline-flex items-center gap-1 transition-colors"
                >
                  View Resume <ArrowUpRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => openApp('projects')}
                  className="px-2.5 py-0.5 rounded-full bg-[#E11D48]/15 hover:bg-[#E11D48]/25 border border-[#E11D48]/40 text-[10.5px] font-semibold text-[#FDA4AF] inline-flex items-center gap-1 transition-colors"
                >
                  Projects <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              {/* Prompt Cards */}
              <div className="w-full mt-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-2">
                  Try Asking
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-left">
                  {SUGGESTED_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => sendMessage(item.label)}
                      className="group p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#F43F5E]/40 transition-all flex flex-col justify-between gap-1.5"
                    >
                      <div>{item.icon}</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11.5px] font-medium text-white/90 leading-snug">
                          {item.label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-[#F43F5E] shrink-0 transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-4">
              {activeConv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 shrink-0 mt-0.5">
                      <AppSquircleIcon appId="ai" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#E11D48] text-white font-medium'
                        : 'bg-white/[0.06] border border-white/12 text-white/90'
                    }`}
                  >
                    {msg.text}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-white/10">
                        {msg.actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => openApp(act.appId)}
                            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#E11D48]/30 border border-white/14 text-[11.5px] font-medium text-white inline-flex items-center gap-1 transition-colors"
                          >
                            <FolderGit2 className="w-3 h-3 text-[#F43F5E]" />
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 shrink-0">
                    <AppSquircleIcon appId="ai" />
                  </div>
                  <div className="px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/12 text-[12px] text-white/60">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Bottom Prompt Bar */}
        <div className="shrink-0 p-4 pt-2 border-t border-white/8 bg-[#121318] relative z-10">
          <div className="max-w-2xl mx-auto space-y-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  sendMessage('What makes his builds stand out?')
                }
                className="px-2.5 py-0.5 rounded-full bg-[#E11D48]/15 border border-[#E11D48]/35 text-[11px] font-medium text-[#FDA4AF] hover:bg-[#E11D48]/25 transition-colors"
              >
                @portfolio <span className="text-white/70">Ask about OS features</span>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 rounded-2xl bg-white/[0.05] border border-white/12 focus-within:border-[#F43F5E]/60 px-3.5 py-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask me anything about ${PROFILE.shortName}...`}
                className="flex-1 bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
              />
              <span className="text-[10.5px] font-mono-code px-2 py-0.5 rounded bg-white/8 text-white/50 hidden sm:inline">
                Enter ↵
              </span>
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="w-8 h-8 rounded-full bg-[#E11D48] hover:bg-[#F43F5E] disabled:opacity-40 flex items-center justify-center text-white transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
