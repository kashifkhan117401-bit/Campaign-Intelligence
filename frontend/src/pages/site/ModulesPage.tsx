import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatedText } from "../../components/site/AnimatedText";
import { TransitionEffect } from "../../components/site/TransitionEffect";
import { useAuth } from "../../contexts/AuthContext";

interface FeaturedModuleProps {
  type: string;
  title: string;
  summary: string;
  img: string;
  route: string;
  highlights: string[];
}

const FeaturedModule: React.FC<FeaturedModuleProps> = ({
  type,
  title,
  summary,
  img,
  route,
  highlights,
}) => {
  const { user } = useAuth();
  const target = user ? route : "/login";

  return (
    <article className="w-full flex flex-col lg:flex-row items-center justify-between relative rounded-3xl rounded-br-2xl border border-solid border-dark bg-light shadow-2xl p-6 sm:p-10 lg:p-12 dark:bg-dark dark:border-light">
      <div className="absolute top-0 -right-2.5 sm:-right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark dark:bg-light rounded-br-3xl" />

      <Link
        to={target}
        className="w-full lg:w-1/2 cursor-pointer overflow-hidden rounded-xl border border-dark/15 dark:border-light/15 bg-dark"
      >
        <motion.img
          src={img}
          alt={title}
          className="w-full h-auto object-cover"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
        />
      </Link>

      <div className="w-full lg:w-1/2 flex flex-col items-start justify-between pt-6 lg:pt-0 lg:pl-10">
        <span className="text-primary dark:text-primaryDark font-semibold text-base sm:text-xl">
          {type}
        </span>

        <Link to={target} className="hover:underline underline-offset-4">
          <h2 className="my-2 w-full text-left text-2xl sm:text-3xl lg:text-4xl font-bold text-dark dark:text-light">
            {title}
          </h2>
        </Link>

        <p className="my-2 font-medium text-sm sm:text-base text-dark/80 dark:text-light/80 leading-relaxed">
          {summary}
        </p>

        <div className="flex flex-wrap gap-2 mt-2 mb-5">
          {highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-dark/25 dark:border-light/25 px-3 py-1 text-xs font-semibold text-dark dark:text-light"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-4">
          <Link
            to={target}
            className="inline-flex items-center gap-2 rounded-lg bg-dark text-light p-2.5 px-6 text-sm sm:text-base font-semibold hover:bg-light hover:text-dark border-2 border-solid border-dark dark:bg-light dark:text-dark dark:border-light dark:hover:bg-dark dark:hover:text-light transition-colors"
          >
            {user ? "Open Module" : "Launch Module"}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark/70 dark:text-light/70">
            <Sparkles className="w-4 h-4 text-primary dark:text-primaryDark" />
            Live AI Powered
          </span>
        </div>
      </div>
    </article>
  );
};

interface ModuleCardProps {
  type: string;
  title: string;
  img: string;
  route: string;
  summary: string;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ type, title, img, route, summary }) => {
  const { user } = useAuth();
  const target = user ? route : "/login";

  return (
    <article className="w-full h-full flex flex-col items-center justify-between rounded-2xl border border-solid border-dark bg-light p-5 sm:p-6 relative dark:bg-dark dark:border-light">
      <div className="absolute top-0 -right-2.5 sm:-right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark dark:bg-light rounded-br-3xl" />

      <Link
        to={target}
        className="w-full cursor-pointer overflow-hidden rounded-xl border border-dark/15 dark:border-light/15 bg-dark"
      >
        <motion.img
          src={img}
          alt={title}
          className="w-full h-56 sm:h-60 object-cover object-top"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
        />
      </Link>

      <div className="w-full flex flex-col items-start justify-between mt-5 flex-1">
        <span className="text-primary dark:text-primaryDark font-semibold text-sm sm:text-base">
          {type}
        </span>

        <Link to={target} className="hover:underline underline-offset-4">
          <h3 className="my-2 w-full text-left text-xl sm:text-2xl font-bold text-dark dark:text-light">
            {title}
          </h3>
        </Link>

        <p className="text-sm text-dark/80 dark:text-light/80 font-medium leading-relaxed mb-5">
          {summary}
        </p>

        <div className="w-full mt-auto flex items-center justify-between pt-3 border-t border-dark/15 dark:border-light/15">
          <Link
            to={target}
            className="text-base font-semibold underline underline-offset-4 text-dark dark:text-light hover:text-primary dark:hover:text-primaryDark transition-colors"
          >
            {user ? "Open Workspace" : "Try Module"}
          </Link>
          <Link
            to={target}
            aria-label={`Open ${title}`}
            className="w-9 h-9 rounded-full border border-dark dark:border-light flex items-center justify-center text-dark dark:text-light hover:bg-dark hover:text-light dark:hover:bg-light dark:hover:text-dark transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const ModulesPage: React.FC = () => {
  return (
    <>
      <TransitionEffect />

      <main className="w-full mb-16 flex flex-col items-center justify-center text-dark dark:text-light">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-10 sm:pt-14 pb-12">
          <AnimatedText
            text="Intelligence Beats Guesswork!"
            className="mb-12 sm:mb-16 !text-4xl sm:!text-6xl lg:!text-7xl"
          />

          <div className="grid grid-cols-12 gap-y-12 sm:gap-y-16 lg:gap-x-10 xl:gap-x-12">
            {/* Featured Module 1 */}
            <div className="col-span-12">
              <FeaturedModule
                type="Featured Intelligence Engine"
                title="YouTube Sentiment & Emotion Analyzer"
                summary="Process up to 2,000 real audience comments per video with automated Positive/Negative/Neutral classification, 5-dimension emotion detection (Frustration, Satisfaction, Confusion, Excitement, Trust), purchase intent signals, buying objections, and recurring keywords."
                img="/images/modules/youtube-analyzer.png"
                route="/analyzer"
                highlights={["2,000 Comments/Video", "5 Emotion Signals", "Buying Objections", "Interactive Charts"]}
              />
            </div>

            {/* Module Card 2 */}
            <div className="col-span-12 md:col-span-6">
              <ModuleCard
                type="Audience Strategy"
                title="Audience Intelligence & Opportunity Score"
                summary="Uncover viewer expectations, common pain points, unanswered questions, content gaps, product opportunities, Top 10 future video topics, and a transparent 0–100 Audience Opportunity Score."
                img="/images/modules/audience-intelligence.png"
                route="/audience"
              />
            </div>

            {/* Module Card 3 */}
            <div className="col-span-12 md:col-span-6">
              <ModuleCard
                type="Generative Production"
                title="AI Content Studio & 4-Week Calendar"
                summary="Generate complete campaign packs in 5 tones (Professional, Educational, Conversational, Persuasive, Entertaining): titles, hooks, full scripts, SEO tags, multi-platform posts, and a 4-week calendar."
                img="/images/modules/content-studio.png"
                route="/content-studio"
              />
            </div>

            {/* Featured Module 2 */}
            <div className="col-span-12">
              <FeaturedModule
                type="Featured Media Buying Engine"
                title="YouTube Ads Strategy & 3-Tier Budget Planner"
                summary="Build 12-area advertising blueprints across 7 marketing objectives with an interactive 3-Tier Budget Calculator (Low, Balanced, Aggressive) forecasting estimated views, reach, impressions, and clicks before committing ad spend."
                img="/images/modules/ads-planner.png"
                route="/ads-planner"
                highlights={["12-Area Blueprint", "7 Objectives", "Low / Balanced / Aggressive", "Reach & Click Forecasts"]}
              />
            </div>

            {/* Module Card 5 */}
            <div className="col-span-12 md:col-span-6">
              <ModuleCard
                type="Distribution & OAuth"
                title="Video Publishing Studio & Scheduler"
                summary="Upload videos, extract transcripts and key insights, auto-generate SEO titles, descriptions, tags, and timestamped chapters, connect your YouTube channel securely, and schedule automatic uploads."
                img="/images/modules/video-studio.png"
                route="/video-studio"
              />
            </div>

            {/* Module Card 6 */}
            <div className="col-span-12 md:col-span-6">
              <ModuleCard
                type="Executive Reporting"
                title="18-Section Executive PDF Reports"
                summary="Compile, preview, download, and regenerate client-ready 18-section executive intelligence PDFs complete with visual charts, sentiment breakdowns, and strategic action plans."
                img="/images/modules/pdf-reports.png"
                route="/reports"
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
