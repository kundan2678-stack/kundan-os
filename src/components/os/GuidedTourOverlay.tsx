import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import { PROFILE, type AppId } from '../../data/portfolioData';
import { useOSStore } from '../../store/useOSStore';

interface TourStep {
  title: string;
  description: string;
  appId: AppId;
}

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Welcome to KUNDAN OS',
    description: `Start in Finder to explore ${PROFILE.name}'s background at ${PROFILE.university} and browse all 12 native apps.`,
    appId: 'finder',
  },
  {
    title: 'Ask KUNDAN AI',
    description:
      'Chat with Kundan’s portfolio AI assistant to explore his skills, projects, and availability in seconds.',
    appId: 'ai',
  },
  {
    title: 'Inspect Projects & Case Studies',
    description:
      'Filter builds by category and open any card for architecture, tech stack, and Quick Look details.',
    appId: 'projects',
  },
  {
    title: 'Try the Interactive Terminal',
    description:
      'Run neofetch, ls projects, or sudo hire kundan in the interactive zsh CLI.',
    appId: 'terminal',
  },
  {
    title: 'Connect & Download Resume',
    description:
      'Send a message via Mail, copy direct links in one click, or export a crisp PDF resume anytime.',
    appId: 'mail',
  },
];

export const GuidedTourOverlay: React.FC = () => {
  const guidedTourStep = useOSStore((s) => s.guidedTourStep);
  const setGuidedTourStep = useOSStore((s) => s.setGuidedTourStep);
  const openApp = useOSStore((s) => s.openApp);

  const activeStep =
    guidedTourStep !== null ? TOUR_STEPS[guidedTourStep] : null;

  const goTo = (index: number) => {
    if (index < 0 || index >= TOUR_STEPS.length) {
      setGuidedTourStep(null);
      return;
    }
    setGuidedTourStep(index);
    const step = TOUR_STEPS[index];
    if (step.appId === 'finder') {
      openApp('finder', { finderSection: 'home' });
    } else {
      openApp(step.appId);
    }
  };

  return (
    <AnimatePresence>
      {activeStep && guidedTourStep !== null && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          role="dialog"
          aria-label="KUNDAN OS Guided Tour"
          className="fixed bottom-24 right-5 z-[94] w-[340px] max-w-[92vw] glass-surface rounded-2xl p-4 shadow-[0_24px_70px_rgba(0,0,0,0.8)] space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#30D158]">
              <Compass className="w-3.5 h-3.5" />
              Guided Tour • {guidedTourStep + 1} / {TOUR_STEPS.length}
            </div>
            <button
              type="button"
              onClick={() => setGuidedTourStep(null)}
              aria-label="Close Guided Tour"
              className="p-1 rounded-md text-white/50 hover:text-white hover:bg-white/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h3 className="text-[14px] font-bold text-white">
              {activeStep.title}
            </h3>
            <p className="text-[12px] text-white/75 mt-1 leading-relaxed">
              {activeStep.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => goTo(guidedTourStep - 1)}
              disabled={guidedTourStep === 0}
              className="px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/14 disabled:opacity-35 text-[11.5px] font-medium text-white inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </button>

            <div className="flex items-center gap-1">
              {TOUR_STEPS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === guidedTourStep
                      ? 'w-4 bg-[#E11D48]'
                      : 'w-1.5 bg-white/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                guidedTourStep === TOUR_STEPS.length - 1
                  ? setGuidedTourStep(null)
                  : goTo(guidedTourStep + 1)
              }
              className="px-3 py-1.5 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] text-[11.5px] font-semibold text-white inline-flex items-center gap-1"
            >
              {guidedTourStep === TOUR_STEPS.length - 1 ? 'Finish' : 'Next'}
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
