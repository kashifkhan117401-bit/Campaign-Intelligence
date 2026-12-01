import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileBarChart2,
  Film,
  History,
  LayoutDashboard,
  Megaphone,
  RotateCcw,
  Settings,
  Sparkles,
  Users,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export type TourSurface = "site" | "workspace";

interface TourStep {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  route: string;
  icon: LucideIcon;
  actionLabel?: string;
  actionRoute?: string;
}

const SITE_TOUR_STEPS: TourStep[] = [
  {
    id: "welcome",
    title: "Welcome to Campaign Intelligence",
    badge: "Platform Intro",
    description:
      "Hi! I'm your Campaign Guide. Let me give you a quick tour of every feature so you can turn Pakistan's YouTube conversations into winning campaigns.",
    highlights: [
      "Switch anytime between crisp Light & Dark modes in the top bar",
      "Use the top navigation to explore About, Modules, and Playbooks",
      "Click Next to walk through all 9 AI modules step by step",
    ],
    route: "/",
    icon: Megaphone,
  },
  {
    id: "overview",
    title: "1. Intelligence Command Center",
    badge: "Overview & Neon Realtime",
    description:
      "Every campaign runs from one unified dashboard tracking analyzed videos, processed comments, sentiment averages, ad strategies, and live Realtime workspace events.",
    highlights: [
      "Up to 2,000 real comments analyzed per YouTube video",
      "Live KPI dashboard powered by Neon Postgres & Realtime",
      "Concentric Capabilities map and full Workflow architecture",
    ],
    route: "/about",
    icon: LayoutDashboard,
  },
  {
    id: "analyzer",
    title: "2. YouTube Sentiment & Emotion AI",
    badge: "Comment Intelligence",
    description:
      "Paste any public YouTube URL to classify viewer sentiment (Positive, Negative, Neutral) and 5 emotions—Frustration, Satisfaction, Confusion, Excitement, and Trust.",
    highlights: [
      "Surfaces real buying objections, complaints, and FAQs",
      "Detects purchase intent signals across Urdu & English comments",
      "Interactive Recharts sentiment & keyword visualizations",
    ],
    route: "/modules",
    icon: Youtube,
    actionLabel: "Try Analyzer",
    actionRoute: "/analyzer",
  },
  {
    id: "audience",
    title: "3. Audience Intelligence & Opportunity Score",
    badge: "0–100 Opportunity Index",
    description:
      "Transform raw audience pain points into unanswered viewer questions, content gaps, product opportunities, marketing angles, and your Top 10 next video topics.",
    highlights: [
      "Transparent 0–100 Audience Opportunity Score",
      "Pinpoints exact unmet demand before competitors notice",
      "Ready-to-use hooks grounded in real viewer expectations",
    ],
    route: "/modules",
    icon: Users,
    actionLabel: "Open Audience",
    actionRoute: "/audience",
  },
  {
    id: "content-studio",
    title: "4. AI Content Studio (5 Tones)",
    badge: "Content Automation",
    description:
      "Generate complete campaign packs in Professional, Educational, Conversational, Persuasive, or Entertaining tones—complete with hooks, scripts, SEO tags, and social posts.",
    highlights: [
      "Full structured video scripts & click-worthy titles",
      "Multi-platform copy for Shorts, Reels, Facebook, LinkedIn & X",
      "Automated 10 video ideas + 4-week publishing calendar",
    ],
    route: "/modules",
    icon: Sparkles,
    actionLabel: "Open Studio",
    actionRoute: "/content-studio",
  },
  {
    id: "ads-planner",
    title: "5. YouTube Ads Strategy & 3-Tier Budget",
    badge: "Media Buying",
    description:
      "Build 12-area advertising blueprints across 7 marketing objectives with a 3-Tier Budget Calculator (Low, Balanced, Aggressive) before spending a single rupee.",
    highlights: [
      "Forecast estimated views, reach, impressions, and clicks",
      "Compare Low, Balanced, and Aggressive spend tiers side by side",
      "Tailored to your saved workspace ad benchmarks",
    ],
    route: "/modules",
    icon: Megaphone,
    actionLabel: "Open Ads Planner",
    actionRoute: "/ads-planner",
  },
  {
    id: "video-studio",
    title: "6. Video Publishing Studio & Scheduler",
    badge: "YouTube OAuth 2.0",
    description:
      "Upload draft videos to extract transcripts and insights, auto-generate SEO descriptions and timestamped chapters, connect YouTube securely, and schedule uploads.",
    highlights: [
      "Automated transcript & timestamped chapter generation",
      "Secure YouTube channel OAuth connection & pre-publish preview",
      "Scheduled auto-uploads with live countdown timers",
    ],
    route: "/modules",
    icon: Film,
    actionLabel: "Open Video Studio",
    actionRoute: "/video-studio",
  },
  {
    id: "reports",
    title: "7. 18-Section Executive PDF Reports",
    badge: "Client Reporting",
    description:
      "Export, download, and regenerate polished 18-section visual executive PDF reports—plus manage everything from Campaign History & Privacy Settings.",
    highlights: [
      "Boardroom-ready charts, objections, and ads blueprints",
      "Complete Campaign History timeline with granular delete controls",
      "CAPTCHA-protected auth, data export & privacy center",
    ],
    route: "/modules",
    icon: FileBarChart2,
    actionLabel: "Open Reports",
    actionRoute: "/reports",
  },
  {
    id: "playbooks",
    title: "8. Strategy Playbooks & Guides",
    badge: "Knowledge Hub",
    description:
      "Explore step-by-step Campaign Playbooks right on the website. Hover over any guide row for a live preview, or click to read the full playbook inside the reader modal.",
    highlights: [
      "Pakistan YouTube sentiment decoding frameworks",
      "3-tier YouTube Ads budget modeling walkthroughs",
      "One-click launch from any playbook straight into its module",
    ],
    route: "/playbooks",
    icon: BookOpen,
  },
  {
    id: "ready",
    title: "You're All Set to Launch!",
    badge: "Start Analyzing",
    description:
      "Sign in or create your free workspace to start analyzing live YouTube campaigns. You can reopen me anytime from the Campaign Guide button in the bottom-right corner!",
    highlights: [
      "Click Launch Workspace below to jump straight into the app",
      "Need a refresher later? Click Campaign Guide anytime",
    ],
    route: "/",
    icon: CheckCircle2,
    actionLabel: "Launch Workspace",
    actionRoute: "/register",
  },
];

const WORKSPACE_TOUR_STEPS: TourStep[] = [
  {
    id: "ws-overview",
    title: "1. Intelligence Overview",
    badge: "Command Center",
    description:
      "Welcome to your live workspace! Monitor analyzed videos, comments processed, average positive sentiment, generated content packs, and Neon Realtime activity here.",
    highlights: [
      "Use the top search bar to jump to any module or paste a YouTube URL",
      "Launch quick actions directly from the header buttons",
    ],
    route: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "ws-analyzer",
    title: "2. YouTube Sentiment Analyzer",
    badge: "Live NLP Engine",
    description:
      "Paste any public YouTube video URL to fetch up to 2,000 real comments and run Sentiment, 5-Emotion detection, Purchase Intent, Objections, and Keyword clustering.",
    highlights: [
      "Inspect charts for Positive, Negative & Neutral breakdowns",
      "Review real categorized viewer comments and buying objections",
    ],
    route: "/analyzer",
    icon: Youtube,
  },
  {
    id: "ws-audience",
    title: "3. Audience Intelligence",
    badge: "Opportunity Scoring",
    description:
      "View your transparent 0–100 Audience Opportunity Score alongside viewer expectations, pain points, content gaps, product ideas, and Top 10 future video questions.",
    highlights: [
      "Pick any completed video analysis to inspect its strategic brief",
      "Identify high-demand topics your audience is already asking for",
    ],
    route: "/audience",
    icon: Users,
  },
  {
    id: "ws-content",
    title: "4. AI Content Studio",
    badge: "5-Tone Generator",
    description:
      "Generate ready-to-publish content packs in 5 tones: video titles, hooks, full structured scripts, SEO descriptions, tags, multi-platform social posts, and a 4-week calendar.",
    highlights: [
      "Copy any script, hook, or hashtag block with one click",
      "Repurpose one analysis across YouTube, Shorts, Reels, LinkedIn & X",
    ],
    route: "/content-studio",
    icon: Sparkles,
  },
  {
    id: "ws-video",
    title: "5. Video Publishing Studio",
    badge: "Upload & OAuth",
    description:
      "Upload videos, extract spoken transcripts & key insights, auto-build SEO metadata + timestamped chapters, connect YouTube via OAuth, and schedule uploads.",
    highlights: [
      "Preview your optimized YouTube listing before going live",
      "Track scheduled uploads with real-time countdown timers",
    ],
    route: "/video-studio",
    icon: Film,
  },
  {
    id: "ws-ads",
    title: "6. Ads Strategy & Budget Planner",
    badge: "12-Area Blueprint",
    description:
      "Generate comprehensive YouTube Ads strategies across 7 marketing objectives and model Low, Balanced, and Aggressive spend tiers with view, reach, and click forecasts.",
    highlights: [
      "Adjust budget tiers interactively to compare projected ROI",
      "Save strategies directly into your campaign timeline",
    ],
    route: "/ads-planner",
    icon: Megaphone,
  },
  {
    id: "ws-reports",
    title: "7. Executive PDF Reports",
    badge: "18-Section Export",
    description:
      "Compile and download polished 18-section executive PDF reports containing visual charts, sentiment insights, audience strategy, and ads recommendations.",
    highlights: [
      "Regenerate updated PDFs anytime as new analyses complete",
      "Share clean, client-ready intelligence briefs in one click",
    ],
    route: "/reports",
    icon: FileBarChart2,
  },
  {
    id: "ws-history",
    title: "8. Campaign History",
    badge: "Full Timeline Control",
    description:
      "Review all past video analyses, content packs, ad strategies, publishing jobs, and PDF reports in one searchable timeline with single-item and clear-all controls.",
    highlights: [
      "Filter by module type or search across saved campaigns",
      "Delete individual items or clear history anytime",
    ],
    route: "/history",
    icon: History,
  },
  {
    id: "ws-settings",
    title: "9. Settings & Privacy Center",
    badge: "Account & Benchmarks",
    description:
      "Customize your profile, calibrate ad benchmarks, update passwords, check API integration status, export your personal data, or manage account privacy settings.",
    highlights: [
      "Fine-tune CPV/CTR benchmarks for realistic Ads Planner forecasts",
      "Re-run this Campaign Guide tour anytime from the bottom-right button!",
    ],
    route: "/settings",
    icon: Settings,
  },
];

interface InstructionBotTourProps {
  surface: TourSurface;
  onHighlightRouteChange?: (route: string | null) => void;
}

export const InstructionBotTour: React.FC<InstructionBotTourProps> = ({
  surface,
  onHighlightRouteChange,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const storageKey = surface === "site" ? "ci-tour-site-completed" : "ci-tour-workspace-completed";
  const steps = useMemo(
    () => (surface === "site" ? SITE_TOUR_STEPS : WORKSPACE_TOUR_STEPS),
    [surface]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.localStorage.getItem(storageKey) === "1";
    } catch {
      return false;
    }
  });

  const currentStep = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;
  const progressPct = Math.round(((stepIndex + 1) / steps.length) * 100);

  // Gently auto-launch for first-time visitors after initial entrance animation settles
  useEffect(() => {
    if (hasSeenTour) return;
    // Inside workspace, wait until OnboardingModal is completed so modals don't collide
    if (surface === "workspace" && user && !user.profile?.onboarding_completed) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [hasSeenTour, surface, user]);

  // Allow external trigger (e.g., dashboard top bar "Tour Bot" button)
  useEffect(() => {
    const handleExternalOpen = () => {
      setStepIndex(0);
      setIsOpen(true);
    };
    window.addEventListener("ci:start-tour", handleExternalOpen);
    return () => window.removeEventListener("ci:start-tour", handleExternalOpen);
  }, []);

  // Notify parent layout which route is currently highlighted (for sidebar spotlight)
  useEffect(() => {
    if (!onHighlightRouteChange) return;
    onHighlightRouteChange(isOpen ? currentStep.route : null);
  }, [isOpen, currentStep.route, onHighlightRouteChange]);

  const markDone = useCallback(() => {
    setIsOpen(false);
    setHasSeenTour(true);
    try {
      window.localStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage errors
    }
  }, [storageKey]);

  const goToStep = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, nextIndex));
      setStepIndex(clamped);
      const targetRoute = steps[clamped].route;
      if (targetRoute && location.pathname !== targetRoute) {
        navigate(targetRoute);
      }
    },
    [steps, location.pathname, navigate]
  );

  const handleNext = useCallback(() => {
    if (isLast) {
      markDone();
    } else {
      goToStep(stepIndex + 1);
    }
  }, [isLast, markDone, goToStep, stepIndex]);

  const handlePrev = useCallback(() => {
    if (!isFirst) {
      goToStep(stepIndex - 1);
    }
  }, [isFirst, goToStep, stepIndex]);

  const handleSkip = useCallback(() => {
    markDone();
  }, [markDone]);

  const handleOpenTour = () => {
    setStepIndex(0);
    setIsOpen(true);
    if (steps[0].route && location.pathname !== steps[0].route) {
      navigate(steps[0].route);
    }
  };

  // Keyboard accessibility while tour is open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleSkip, handleNext, handlePrev]);

  const Icon = currentStep.icon;
  const isSite = surface === "site";

  const actionTarget =
    currentStep.actionRoute === "/register" && user
      ? "/dashboard"
      : currentStep.actionRoute && !user && isSite && currentStep.actionRoute !== "/register"
      ? "/login"
      : currentStep.actionRoute;

  return (
    <>
      {/* Floating Campaign Guide Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleOpenTour}
            aria-label="Open Campaign Guide Tour"
            className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full pl-2 pr-4 py-2 text-xs sm:text-sm font-bold shadow-xl transition-colors ${
              isSite
                ? "border-2 border-dark bg-dark text-light hover:bg-light hover:text-dark dark:border-light dark:bg-light dark:text-dark dark:hover:bg-dark dark:hover:text-light"
                : "border border-primaryDark/40 bg-[#0D1424] text-white hover:border-primaryDark hover:shadow-glow"
            }`}
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white p-1 border border-dark/20 shadow-sm shrink-0">
              <img
                src="/images/hero-campaign-ai.png"
                alt="Campaign Guide"
                className="h-full w-full object-contain select-none"
              />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-dark dark:ring-light animate-pulse" />
            </span>
            <span>Campaign Guide</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Campaign Guide Tour Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            role="dialog"
            aria-modal="false"
            aria-label="Campaign Guide Interactive Tour"
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:w-[410px] rounded-2xl overflow-hidden shadow-2xl ${
              isSite
                ? "border-2 border-dark dark:border-light bg-light dark:bg-dark text-dark dark:text-light"
                : "border border-primaryDark/40 bg-[#0D1424]/95 backdrop-blur-xl text-slate-100"
            }`}
          >
            {/* Top Progress Strip */}
            <div
              className={`h-1.5 w-full ${
                isSite ? "bg-dark/10 dark:bg-light/15" : "bg-slate-800"
              }`}
            >
              <motion.div
                className="h-full bg-primary dark:bg-primaryDark"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Guide Header */}
            <div
              className={`flex items-center justify-between px-4 py-3 border-b ${
                isSite ? "border-dark/15 dark:border-light/15" : "border-slate-800/80"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-dark/20 dark:border-light/30 p-1 shadow-sm shrink-0 overflow-hidden"
                >
                  <img
                    src="/images/hero-campaign-ai.png"
                    alt="Campaign Guide Logo"
                    className="h-full w-full object-contain select-none"
                  />
                </motion.div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold tracking-tight">
                      Campaign Guide
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p
                    className={`text-[11px] font-semibold ${
                      isSite ? "text-dark/65 dark:text-light/65" : "text-slate-400"
                    }`}
                  >
                    Step {stepIndex + 1} of {steps.length} &bull; {currentStep.badge}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSkip}
                aria-label="Close Campaign Guide"
                className={`rounded-lg p-1.5 transition-colors ${
                  isSite
                    ? "text-dark/60 hover:bg-dark/10 hover:text-dark dark:text-light/60 dark:hover:bg-light/10 dark:hover:text-light"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Animated Step Content */}
            <div className="p-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                        isSite
                          ? "bg-primary/15 text-primary dark:bg-primaryDark/15 dark:text-primaryDark"
                          : "bg-primaryDark/15 text-primaryDark"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold leading-snug">
                      {currentStep.title}
                    </h3>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isSite ? "text-dark/80 dark:text-light/80" : "text-slate-300"
                    }`}
                  >
                    {currentStep.description}
                  </p>

                  {/* Key Function Highlights */}
                  <ul className="mt-3.5 space-y-2">
                    {currentStep.highlights.map((tip) => (
                      <li
                        key={tip}
                        className={`flex items-start gap-2 text-xs leading-snug ${
                          isSite ? "text-dark/85 dark:text-light/85" : "text-slate-200"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                            isSite
                              ? "text-primary dark:text-primaryDark"
                              : "text-primaryDark"
                          }`}
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Quick Action Link */}
                  {currentStep.actionLabel && actionTarget && (
                    <button
                      type="button"
                      onClick={() => {
                        markDone();
                        navigate(actionTarget);
                      }}
                      className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 transition-colors ${
                        isSite
                          ? "text-primary dark:text-primaryDark hover:opacity-80"
                          : "text-primaryDark hover:text-white"
                      }`}
                    >
                      {currentStep.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Step Indicator Dots */}
              <div className="mt-4 flex items-center justify-center gap-1.5">
                {steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-label={`Jump to step ${idx + 1}: ${s.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === stepIndex
                        ? "w-5 bg-primary dark:bg-primaryDark"
                        : isSite
                        ? "w-1.5 bg-dark/25 dark:bg-light/25 hover:bg-dark/50 dark:hover:bg-light/50"
                        : "w-1.5 bg-slate-700 hover:bg-slate-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Footer Actions: Skip | Back | Next */}
            <div
              className={`flex items-center justify-between gap-2 px-4 py-3 border-t ${
                isSite
                  ? "border-dark/15 dark:border-light/15 bg-dark/[0.03] dark:bg-light/[0.04]"
                  : "border-slate-800/80 bg-[#080E1B]/80"
              }`}
            >
              <button
                type="button"
                onClick={handleSkip}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  isSite
                    ? "text-dark/70 hover:text-dark hover:bg-dark/10 dark:text-light/70 dark:hover:text-light dark:hover:bg-light/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                Skip
              </button>

              <div className="flex items-center gap-2">
                {!isFirst && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors ${
                      isSite
                        ? "border-dark/30 dark:border-light/30 text-dark dark:text-light hover:bg-dark/10 dark:hover:bg-light/10"
                        : "border-slate-700 text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                )}

                {isLast && (
                  <button
                    type="button"
                    onClick={() => goToStep(0)}
                    title="Restart tour"
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold border transition-colors ${
                      isSite
                        ? "border-dark/30 dark:border-light/30 text-dark dark:text-light hover:bg-dark/10 dark:hover:bg-light/10"
                        : "border-slate-700 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold border-2 transition-colors ${
                    isSite
                      ? "border-dark bg-dark text-light hover:bg-light hover:text-dark dark:border-light dark:bg-light dark:text-dark dark:hover:bg-dark dark:hover:text-light"
                      : "border-primaryDark bg-primaryDark text-dark hover:bg-transparent hover:text-primaryDark"
                  }`}
                >
                  {isLast ? "Finish" : "Next"}
                  {isLast ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
