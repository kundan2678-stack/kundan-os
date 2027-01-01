import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';
import { isValidExternalUrl } from '../../utils/urlHelper';
import { playOSSound } from '../../utils/sound';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const MailApp: React.FC = () => {
  const pushToast = useOSStore((s) => s.pushToast);
  const soundEnabled = useOSStore((s) => s.theme.soundEnabled);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string, label: string) => {
    if (!value) {
      pushToast({
        title: `${label} Slot Ready`,
        description: `Add your ${label} URL inside src/data/portfolioData.ts.`,
        variant: 'info',
      });
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
      pushToast({
        title: `${label} Copied`,
        description: value,
        variant: 'success',
      });
    } catch {
      pushToast({
        title: label,
        description: value,
        variant: 'info',
      });
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please add a subject line.';
    if (message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject || `Hello ${PROFILE.shortName} — Opportunity`
  )}&body=${encodeURIComponent(
    `From: ${name || 'Recruiter / Visitor'} (${email || 'N/A'})\n\n${message}`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    playOSSound('success', soundEnabled);
    setSent(true);
    pushToast({
      title: 'Message Prepared & Queued',
      description: `Thanks ${name}! You can also send via your email client anytime.`,
      variant: 'success',
    });
  };

  const handleReset = () => {
    setSent(false);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="h-full flex flex-col md:flex-row text-white">
      {/* Left Direct Channels Panel */}
      <aside className="md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-black/20 p-4 space-y-4">
        <div className="p-3 rounded-2xl bg-[#30D158]/10 border border-[#30D158]/25 space-y-1">
          <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#30D158]">
            <span className="w-2 h-2 rounded-full bg-[#30D158] emerald-pulse" />
            {PROFILE.availabilityBadge}
          </div>
          <p className="text-[11.5px] text-white/70">
            {PROFILE.availabilityTagline}
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/45">
            One-Click Copy
          </div>

          <button
            type="button"
            onClick={() => handleCopy('email', PROFILE.email, 'Email')}
            className="w-full p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-left flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-white/45">Email</div>
              <div className="text-[12px] font-medium text-white truncate">
                {PROFILE.email}
              </div>
            </div>
            {copiedKey === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[#30D158] shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-white/50 shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('github', PROFILE.github, 'GitHub')}
            className="w-full p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-left flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-white/45">GitHub</div>
              <div className="text-[12px] font-medium text-white truncate">
                {PROFILE.githubHandle}
              </div>
            </div>
            {copiedKey === 'github' ? (
              <Check className="w-3.5 h-3.5 text-[#30D158] shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-white/50 shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              handleCopy('linkedin', PROFILE.linkedin, 'LinkedIn')
            }
            className="w-full p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-left flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-white/45">LinkedIn</div>
              <div className="text-[12px] font-medium text-white truncate">
                {isValidExternalUrl(PROFILE.linkedin)
                  ? PROFILE.linkedin
                  : 'Add URL in portfolioData.ts'}
              </div>
            </div>
            {copiedKey === 'linkedin' ? (
              <Check className="w-3.5 h-3.5 text-[#30D158] shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-white/50 shrink-0" />
            )}
          </button>
        </div>

        <a
          href={mailtoHref}
          className="w-full py-2 px-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-[12px] font-medium text-white flex items-center justify-center gap-1.5 transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-[#0A84FF]" />
          Open Mail Client
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
      </aside>

      {/* Right Compose Area */}
      <div className="flex-1 overflow-y-auto os-scroll p-5">
        {sent ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4 py-8">
            <div className="w-14 h-14 rounded-2xl bg-[#30D158]/20 border border-[#30D158]/40 flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-[#30D158]" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white">
                Message Ready to Send!
              </h2>
              <p className="text-[12.5px] text-white/65 leading-relaxed">
                Since KUNDAN OS runs purely client-side for zero-latency speed,
                click below to dispatch directly via your default email client
                to <span className="text-white">{PROFILE.email}</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={mailtoHref}
                className="px-4 py-2 rounded-xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-[12.5px] font-semibold text-white inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Dispatch via Email Client
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 text-[12.5px] font-medium"
              >
                Compose Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 max-w-xl" noValidate>
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="text-[13px] font-semibold">
                New Message to{' '}
                <span className="text-[#60A5FA]">{PROFILE.name}</span>
              </div>
              <span className="text-[11px] text-white/45">{PROFILE.email}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-white/60 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Alex Rivera"
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/12 text-[12.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0A84FF]"
                />
                {errors.name && (
                  <p className="text-[11px] text-[#FF453A] mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] text-white/60 mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="alex@company.com"
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/12 text-[12.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0A84FF]"
                />
                {errors.email && (
                  <p className="text-[11px] text-[#FF453A] mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-white/60 mb-1">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors({ ...errors, subject: undefined });
                }}
                placeholder="AI Engineering Internship / Full-Stack Collaboration"
                className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/12 text-[12.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0A84FF]"
              />
              {errors.subject && (
                <p className="text-[11px] text-[#FF453A] mt-1">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] text-white/60">Message</label>
                <span className="text-[10.5px] text-white/40 font-mono-code">
                  {message.length} chars
                </span>
              </div>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                placeholder="Tell Kundan about the role, team, or project idea..."
                className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/12 text-[12.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0A84FF] resize-none"
              />
              {errors.message && (
                <p className="text-[11px] text-[#FF453A] mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-[12.5px] font-semibold text-white inline-flex items-center gap-2 shadow-[0_6px_18px_rgba(10,132,255,0.4)] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
