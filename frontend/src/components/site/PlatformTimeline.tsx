import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const LiIcon: React.FC<{ reference: React.RefObject<HTMLLIElement> }> = ({ reference }) => {
  const { scrollYProgress } = useScroll({
    target: reference,
    offset: ["center end", "center center"],
  });

  return (
    <figure className="absolute -left-[45px] sm:-left-[57px] top-0 stroke-dark dark:stroke-light">
      <svg className="-rotate-90 w-12 h-12 sm:w-16 sm:h-16" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="20"
          className="stroke-primary dark:stroke-primaryDark stroke-1 fill-none"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="20"
          className="stroke-[5px] fill-light dark:fill-dark"
          style={{ pathLength: scrollYProgress }}
        />
        <circle
          cx="50"
          cy="50"
          r="10"
          className="animate-pulse stroke-1 fill-primary dark:fill-primaryDark"
        />
      </svg>
    </figure>
  );
};

interface TimelineItem {
  title: string;
  tag: string;
  meta: string;
  description: string;
}

const TimelineEntry: React.FC<TimelineItem> = ({ title, tag, meta, description }) => {
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-full flex flex-col items-start justify-between relative"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h3 className="capitalize font-bold text-xl sm:text-2xl text-dark dark:text-light">
          {title}{" "}
          <span className="text-primary dark:text-primaryDark capitalize">@{tag}</span>
        </h3>
        <span className="capitalize font-medium text-dark/70 dark:text-light/70 text-sm sm:text-base block mt-1">
          {meta}
        </span>
        <p className="font-medium w-full mt-2 text-sm sm:text-base text-dark/85 dark:text-light/85 leading-relaxed">
          {description}
        </p>
      </motion.div>
    </li>
  );
};

const WORKFLOW_STEPS: TimelineItem[] = [
  {
    title: "Real Comment Ingestion",
    tag: "YouTube Analyzer",
    meta: "Stage 01 | Up to 2,000 Comments Per Video",
    description:
      "Paste any public YouTube video URL to collect real viewer conversations, replies, engagement ratios, and recurring phrases across Pakistan's creator and consumer communities.",
  },
  {
    title: "Sentiment & Emotion Classification",
    tag: "AI NLP Engine",
    meta: "Stage 02 | 5 Core Emotions & Buying Objections",
    description:
      "Automatically separates Positive, Negative, and Neutral sentiment alongside Frustration, Satisfaction, Confusion, Excitement, and Trust—surfacing hidden buying objections and FAQs.",
  },
  {
    title: "Audience Opportunity Scoring",
    tag: "Audience Intelligence",
    meta: "Stage 03 | Transparent 0–100 Opportunity Index",
    description:
      "Converts raw audience pain points into unanswered viewer questions, content gaps, product opportunities, marketing angles, and the Top 10 high-demand next video topics.",
  },
  {
    title: "Multi-Format Content Automation",
    tag: "AI Content Studio",
    meta: "Stage 04 | 5 Tones & 4-Week Publishing Calendar",
    description:
      "Generates ready-to-shoot video titles, scroll-stopping hooks, full structured scripts, SEO descriptions, hashtags, Shorts/Reels/LinkedIn/X posts, and a complete 4-week calendar.",
  },
  {
    title: "Ads Blueprint & Executive Export",
    tag: "Ads Planner & PDF",
    meta: "Stage 05 | 12-Area Blueprint & 18-Section PDF",
    description:
      "Builds 3-tier budget projections (Low, Balanced, Aggressive) across 7 marketing objectives and compiles polished 18-section visual executive PDF reports ready for leadership.",
  },
];

const ARCHITECTURE_STACK: TimelineItem[] = [
  {
    title: "FastAPI Intelligence Core",
    tag: "Python Backend",
    meta: "Async REST API | Background Analysis & PDF Engine",
    description:
      "High-throughput FastAPI microservices powering comment collection, sentiment modeling, YouTube OAuth 2.0 video scheduling, CAPTCHA-protected authentication, and ReportLab PDF exports.",
  },
  {
    title: "Lakebase Postgres & Live Sync",
    tag: "Neon Platform",
    meta: "Serverless Postgres | Realtime Activity & Storage",
    description:
      "Backed by Neon serverless PostgreSQL for campaign persistence, live Realtime workspace event streaming, and resilient cloud object storage for uploaded video assets.",
  },
  {
    title: "Interactive Editorial Interface",
    tag: "React + Framer Motion",
    meta: "TypeScript | Tailwind CSS | Recharts Data Viz",
    description:
      "Responsive React 18 frontend pairing bold editorial design and dark/light theme adaptability with rich Recharts visualizations and zero-reload module navigation.",
  },
];

export const WorkflowTimeline: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="my-28 sm:my-40">
      <h2 className="font-bold text-4xl sm:text-6xl lg:text-7xl mb-16 sm:mb-24 w-full text-center text-dark dark:text-light">
        Intelligence Workflow
      </h2>

      <div ref={ref} className="w-full max-w-3xl mx-auto relative pl-14 sm:pl-20">
        <motion.div
          style={{ scaleY }}
          className="absolute left-[33px] sm:left-[53px] top-4 w-[4px] h-full bg-dark dark:bg-primaryDark origin-top rounded-full"
        />

        <ul className="w-full flex flex-col items-start justify-between">
          {WORKFLOW_STEPS.map((item) => (
            <TimelineEntry key={item.title} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export const ArchitectureTimeline: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="my-28 sm:my-40">
      <h2 className="font-bold text-4xl sm:text-6xl lg:text-7xl mb-16 sm:mb-24 w-full text-center text-dark dark:text-light">
        Platform Architecture
      </h2>

      <div ref={ref} className="w-full max-w-3xl mx-auto relative pl-14 sm:pl-20">
        <motion.div
          style={{ scaleY }}
          className="absolute left-[33px] sm:left-[53px] top-4 w-[4px] h-full bg-dark dark:bg-primaryDark origin-top rounded-full"
        />

        <ul className="w-full flex flex-col items-start justify-between">
          {ARCHITECTURE_STACK.map((item) => (
            <TimelineEntry key={item.title} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
};
