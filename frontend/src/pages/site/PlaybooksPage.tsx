import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { AnimatedText } from "../../components/site/AnimatedText";
import { TransitionEffect } from "../../components/site/TransitionEffect";
import { useAuth } from "../../contexts/AuthContext";

interface PlaybookItem {
  id: string;
  title: string;
  summary: string;
  time: string;
  date: string;
  img: string;
  moduleRoute: string;
  moduleLabel: string;
  sections: { heading: string; body: string }[];
}

const FEATURED_PLAYBOOKS: PlaybookItem[] = [
  {
    id: "pakistan-youtube-sentiment",
    title: "Decoding Pakistan's YouTube Audience Before Launching Any Paid Campaign",
    summary:
      "Learn how to analyze 2,000+ real Roman Urdu and English comments to map city-level expectations, price sensitivity, and emotional triggers before spending your first rupee.",
    time: "6 min read",
    date: "Campaign Strategy",
    img: "/images/modules/youtube-analyzer.png",
    moduleRoute: "/analyzer",
    moduleLabel: "Open YouTube Analyzer",
    sections: [
      {
        heading: "1. Why Raw View Counts Mislead Marketers",
        body: "High view counts often mask deep audience friction—shipping complaints, pricing confusion, or skepticism about product authenticity. Campaign Intelligence parses up to 2,000 real comments per video to quantify exact Positive, Neutral, and Negative sentiment ratios.",
      },
      {
        heading: "2. Isolating Buying Objections From Casual Chatter",
        body: "Use the Emotion & Purchase Intent breakdown to spot where 'Frustration' or 'Confusion' spikes. Every repeated objection in a competitor's comment section is a ready-made headline for your landing page and opening 5-second video hook.",
      },
      {
        heading: "3. Turning Sentiment Into Immediate Action",
        body: "Export the top 10 unanswered questions directly into AI Content Studio to produce trust-building explainer scripts and high-converting retargeting creatives.",
      },
    ],
  },
  {
    id: "three-tier-youtube-ads",
    title: "3-Tier YouTube Ads Budgeting: Low, Balanced & Aggressive Forecasting",
    summary:
      "A step-by-step framework for matching 7 marketing objectives to 12-area ad blueprints and realistic view, impression, and click projections.",
    time: "8 min read",
    date: "Media Buying",
    img: "/images/modules/ads-planner.png",
    moduleRoute: "/ads-planner",
    moduleLabel: "Open Ads Strategy Planner",
    sections: [
      {
        heading: "1. Align Objective Before Creative",
        body: "Awareness, Lead Generation, App Installs, and Direct Sales each demand different skippable in-stream hooks and audience warmth layers. Start inside the Ads Planner by choosing one of the 7 built-in campaign objectives.",
      },
      {
        heading: "2. Compare Low, Balanced, and Aggressive Spend Tiers",
        body: "Instead of pitching a single blind budget to clients, present three modeled tiers side-by-side—complete with projected reach, views, impressions, and click ranges calibrated to your workspace benchmarks.",
      },
      {
        heading: "3. Package Into an 18-Section Executive PDF",
        body: "One click transforms your sentiment data, audience opportunity score, and 3-tier budget calculator into a boardroom-ready executive report.",
      },
    ],
  },
];

const ALL_PLAYBOOKS: PlaybookItem[] = [
  {
    id: "opportunity-score-guide",
    title: "How The Audience Opportunity Score (0–100) Uncovers High-ROI Content Gaps",
    summary: "Understand the transparent scoring formula behind viewer expectations and unmet demand.",
    time: "5 min read",
    date: "Audience Intelligence",
    img: "/images/modules/audience-intelligence.png",
    moduleRoute: "/audience",
    moduleLabel: "Open Audience Intelligence",
    sections: [
      {
        heading: "Measuring Unanswered Demand",
        body: "When viewers repeatedly ask follow-up questions that the original creator never answered, demand outpaces supply. The Audience Opportunity Score weighs comment volume, question density, and purchase intent signals on a clear 0–100 scale.",
      },
      {
        heading: "Prioritizing Your Top 10 Future Videos",
        body: "Every Audience Intelligence run extracts the Top 10 future video questions and recommended marketing angles so your content calendar is driven by proven demand rather than guesswork.",
      },
    ],
  },
  {
    id: "five-tone-content-studio",
    title: "Mastering 5-Tone AI Content Packs: From Viral Hooks To 4-Week Calendars",
    summary: "Adapt one audience insight across Professional, Educational, Conversational, Persuasive, and Entertaining tones.",
    time: "7 min read",
    date: "AI Content Studio",
    img: "/images/modules/content-studio.png",
    moduleRoute: "/content-studio",
    moduleLabel: "Open AI Content Studio",
    sections: [
      {
        heading: "Matching Brand Voice Across Platforms",
        body: "B2B LinkedIn audiences expect analytical clarity while YouTube Shorts and Reels thrive on conversational urgency. Switch between all 5 tones in seconds to generate tailored titles, hooks, structured scripts, SEO tags, and social posts.",
      },
      {
        heading: "Consistent Execution With A 4-Week Calendar",
        body: "Turn a single competitor analysis into 10 prioritized video concepts mapped across a 4-week multi-platform publishing cadence.",
      },
    ],
  },
  {
    id: "oauth-video-publishing",
    title: "Zero-Friction YouTube Publishing: Transcripts, Timestamped Chapters & Scheduled Uploads",
    summary: "Automate video metadata, SEO descriptions, chapter markers, and countdown-tracked releases.",
    time: "6 min read",
    date: "Publishing Studio",
    img: "/images/modules/video-studio.png",
    moduleRoute: "/video-studio",
    moduleLabel: "Open Video Studio",
    sections: [
      {
        heading: "Transcript-First SEO Optimization",
        body: "Upload your draft video to automatically extract spoken transcripts, generate click-worthy titles, rich descriptions, high-relevance tags, and clean timestamped chapters that improve YouTube search indexing.",
      },
      {
        heading: "Secure Channel OAuth & Live Countdown Scheduling",
        body: "Connect your YouTube channel securely via OAuth 2.0, preview the final listing before publishing, and schedule releases with live countdown monitoring.",
      },
    ],
  },
  {
    id: "executive-pdf-reports",
    title: "Delivering 18-Section Executive PDF Intelligence Reports Clients Immediately Approve",
    summary: "Replace messy slide decks with automated, visual, chart-rich executive intelligence briefs.",
    time: "4 min read",
    date: "Executive Reporting",
    img: "/images/modules/pdf-reports.png",
    moduleRoute: "/reports",
    moduleLabel: "Open PDF Reports",
    sections: [
      {
        heading: "18 Structured Sections In One Click",
        body: "Every exported report consolidates executive summaries, sentiment charts, emotion distributions, top objections, content recommendations, and ads strategy blueprints into one cohesive downloadable PDF.",
      },
      {
        heading: "Versioned Campaign History & Full Control",
        body: "Track every generated report in Campaign History with instant download, regeneration, and granular single-item or clear-all privacy controls.",
      },
    ],
  },
  {
    id: "privacy-and-history-control",
    title: "Agency-Grade Security: CAPTCHA Auth, Data Export & Granular History Controls",
    summary: "Manage team benchmarks, personal data exports, and full campaign history hygiene.",
    time: "5 min read",
    date: "Workspace & Security",
    img: "/images/modules/settings.png",
    moduleRoute: "/settings",
    moduleLabel: "Open Settings",
    sections: [
      {
        heading: "Built For Privacy & Compliance",
        body: "Campaign Intelligence ships with CAPTCHA-protected sign-in and registration, transparent Privacy & Security policies, personal data export tools, and full account control inside Settings.",
      },
    ],
  },
];

const MovingImg: React.FC<{
  title: string;
  img: string;
  onClick: () => void;
}> = ({ title, img, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleMouse = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (imgRef.current) {
      imgRef.current.style.display = "inline-block";
    }
    x.set(event.nativeEvent.offsetX + 12);
    y.set(-24);
  };

  const handleMouseLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.display = "none";
    }
    x.set(0);
    y.set(0);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="relative text-left group"
    >
      <h3 className="capitalize text-base sm:text-xl font-semibold group-hover:underline underline-offset-4 text-dark dark:text-light">
        {title}
      </h3>
      <motion.img
        style={{ x, y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
        ref={imgRef}
        src={img}
        alt={title}
        className="z-20 w-72 sm:w-80 h-auto hidden lg:group-hover:inline-block absolute rounded-xl border-2 border-dark dark:border-light shadow-2xl pointer-events-none"
      />
    </button>
  );
};

const FeaturedPlaybookCard: React.FC<{
  item: PlaybookItem;
  onOpen: (item: PlaybookItem) => void;
}> = ({ item, onOpen }) => {
  return (
    <li className="relative col-span-1 w-full p-5 sm:p-6 bg-light border border-solid border-dark rounded-2xl dark:bg-dark dark:border-light flex flex-col">
      <div className="absolute top-0 -right-2.5 sm:-right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark dark:bg-light rounded-br-3xl" />

      <button
        type="button"
        onClick={() => onOpen(item)}
        className="w-full inline-block cursor-pointer overflow-hidden rounded-xl border border-dark/15 dark:border-light/15 bg-dark text-left"
      >
        <motion.img
          src={item.img}
          alt={item.title}
          className="w-full h-56 sm:h-64 object-cover object-top"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.25 }}
        />
      </button>

      <button
        type="button"
        onClick={() => onOpen(item)}
        className="text-left mt-5 group"
      >
        <h2 className="capitalize text-xl sm:text-2xl font-bold my-1 group-hover:underline underline-offset-4 text-dark dark:text-light">
          {item.title}
        </h2>
      </button>

      <p className="text-sm mt-2 mb-4 text-dark/80 dark:text-light/80 leading-relaxed flex-1">
        {item.summary}
      </p>

      <div className="flex items-center justify-between pt-2">
        <span className="text-primary dark:text-primaryDark font-semibold text-sm inline-flex items-center gap-1.5">
          <Clock className="w-4 h-4" />
          {item.time}
        </span>
        <button
          type="button"
          onClick={() => onOpen(item)}
          className="text-sm font-bold underline underline-offset-4 text-dark dark:text-light hover:text-primary dark:hover:text-primaryDark"
        >
          Read Playbook
        </button>
      </div>
    </li>
  );
};

export const PlaybooksPage: React.FC = () => {
  const [selected, setSelected] = useState<PlaybookItem | null>(null);
  const { user } = useAuth();

  return (
    <>
      <TransitionEffect />

      <main className="w-full mb-16 flex flex-col items-center justify-center overflow-hidden text-dark dark:text-light">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-10 sm:pt-14 pb-12">
          <AnimatedText
            text="Insights Can Change Campaigns!"
            className="mb-12 sm:mb-16 !text-4xl sm:!text-6xl lg:!text-7xl"
          />

          {/* Top 2-Column Featured Playbooks */}
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {FEATURED_PLAYBOOKS.map((item) => (
              <FeaturedPlaybookCard key={item.id} item={item} onOpen={setSelected} />
            ))}
          </ul>

          {/* Bottom Interactive List With Hover Image Previews */}
          <h2 className="font-bold text-3xl sm:text-4xl w-full text-center my-16 mt-24 sm:mt-32">
            All Playbooks &amp; Guides
          </h2>

          <ul className="space-y-4">
            {ALL_PLAYBOOKS.map((item) => (
              <motion.li
                key={item.id}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1, transition: { duration: 0.45, ease: "easeOut" } }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative w-full p-4 sm:p-5 py-5 sm:py-6 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-light text-dark border border-solid border-dark border-r-4 border-b-4 dark:border-light dark:bg-dark dark:text-light"
              >
                <MovingImg title={item.title} img={item.img} onClick={() => setSelected(item)} />
                <span className="text-primary dark:text-primaryDark font-semibold text-sm sm:text-base shrink-0 sm:pl-4">
                  {item.date}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </main>

      {/* Playbook Reader Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border-2 border-solid border-dark dark:border-light bg-light dark:bg-dark text-dark dark:text-light p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary dark:text-primaryDark">
                    {selected.date} &bull; {selected.time}
                  </span>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold leading-snug">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close playbook"
                  className="rounded-lg border border-dark/25 dark:border-light/25 p-1.5 hover:bg-dark hover:text-light dark:hover:bg-light dark:hover:text-dark transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-dark/15 dark:border-light/15 bg-dark">
                <img
                  src={selected.img}
                  alt={selected.title}
                  className="w-full h-48 sm:h-56 object-cover object-top"
                />
              </div>

              <div className="mt-6 space-y-5">
                {selected.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="text-base sm:text-lg font-bold text-dark dark:text-light">
                      {sec.heading}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base text-dark/80 dark:text-light/80 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-dark/15 dark:border-light/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-sm font-semibold underline underline-offset-4 text-dark/75 dark:text-light/75 hover:text-dark dark:hover:text-light"
                >
                  Close Guide
                </button>
                <Link
                  to={user ? selected.moduleRoute : "/login"}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-dark text-light px-5 py-2.5 text-sm font-semibold border-2 border-dark hover:bg-light hover:text-dark dark:bg-light dark:text-dark dark:border-light dark:hover:bg-dark dark:hover:text-light transition-colors"
                >
                  {selected.moduleLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
