import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { AnimatedText } from "../../components/site/AnimatedText";
import { TransitionEffect } from "../../components/site/TransitionEffect";
import { CapabilitiesOrbit } from "../../components/site/CapabilitiesOrbit";
import { ArchitectureTimeline, WorkflowTimeline } from "../../components/site/PlatformTimeline";
import { LinkArrow } from "../../components/site/Icons";
import { useAuth } from "../../contexts/AuthContext";

const AnimatedNumbers: React.FC<{ value: number }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2400 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current && Number(latest.toFixed(0)) <= value) {
        ref.current.textContent = Number(latest.toFixed(0)).toLocaleString();
      }
    });
    return () => unsubscribe();
  }, [springValue, value]);

  return <span ref={ref}>0</span>;
};

export const AboutPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <>
      <TransitionEffect />

      <main className="flex w-full flex-col items-center justify-center text-dark dark:text-light">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-10 sm:pt-14 pb-20">
          <AnimatedText
            text="Data Fuels Strategy!"
            className="mb-12 sm:mb-16 !text-4xl sm:!text-6xl lg:!text-7xl"
          />

          {/* 3-Column Signature Biography + Framed Visual + Counting Metrics */}
          <div className="grid w-full grid-cols-1 lg:grid-cols-8 gap-10 lg:gap-12 items-center">
            {/* Story / Mission */}
            <div className="lg:col-span-3 flex flex-col items-start justify-start order-2 lg:order-1">
              <h2 className="mb-4 text-sm sm:text-base font-bold uppercase tracking-widest text-dark/70 dark:text-light/70">
                Our Mission
              </h2>
              <p className="font-medium text-sm sm:text-base leading-relaxed text-dark/90 dark:text-light/90">
                <strong className="font-bold text-dark dark:text-light">Campaign Intelligence</strong>{" "}
                was built to solve one decisive problem for Pakistan&apos;s creators, agencies, and
                growth teams: stop guessing what audiences think and start engineering campaigns
                directly from verified viewer conversations.
              </p>
              <p className="my-4 font-medium text-sm sm:text-base leading-relaxed text-dark/90 dark:text-light/90">
                Behind every YouTube video sits thousands of candid comments—complaints, purchase
                intent, price objections, unanswered questions, and viral content triggers. Our AI
                engine reads up to 2,000 comments per video and converts raw noise into crystal-clear
                strategy.
              </p>
              <p className="font-medium text-sm sm:text-base leading-relaxed text-dark/90 dark:text-light/90">
                From Sentiment &amp; Emotion classification to 5-tone AI scripts, OAuth video
                scheduling, 12-area YouTube Ads blueprints, and 18-section executive PDFs—every
                city, every community, and every conversation lives in one unified workspace.
              </p>
            </div>

            {/* Center Offset-Shadow Framed Product Visual */}
            <div className="lg:col-span-3 relative h-max rounded-2xl border-2 border-solid border-dark bg-light p-4 sm:p-6 dark:bg-dark dark:border-light order-1 lg:order-2">
              <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light" />
              <div className="overflow-hidden rounded-xl border border-dark/15 dark:border-light/15 bg-dark">
                <img
                  src="/images/modules/overview.png"
                  alt="Campaign Intelligence Command Center Overview"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-dark/75 dark:text-light/75">
                <span>Live Command Center</span>
                <span className="text-primary dark:text-primaryDark">Neon Realtime Powered</span>
              </div>
            </div>

            {/* Right Animated Metrics */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-6 order-3">
              <div className="flex flex-col items-center lg:items-end justify-center">
                <span className="inline-block text-4xl sm:text-5xl xl:text-6xl font-bold text-dark dark:text-light">
                  <AnimatedNumbers value={2000} />+
                </span>
                <h3 className="text-xs sm:text-sm xl:text-base font-medium capitalize text-dark/75 dark:text-light/75 text-center lg:text-right mt-1">
                  Comments Analyzed Per Video
                </h3>
              </div>

              <div className="flex flex-col items-center lg:items-end justify-center">
                <span className="inline-block text-4xl sm:text-5xl xl:text-6xl font-bold text-dark dark:text-light">
                  <AnimatedNumbers value={18} />+
                </span>
                <h3 className="text-xs sm:text-sm xl:text-base font-medium capitalize text-dark/75 dark:text-light/75 text-center lg:text-right mt-1">
                  Executive PDF Sections
                </h3>
              </div>

              <div className="flex flex-col items-center lg:items-end justify-center">
                <span className="inline-block text-4xl sm:text-5xl xl:text-6xl font-bold text-dark dark:text-light">
                  <AnimatedNumbers value={9} />+
                </span>
                <h3 className="text-xs sm:text-sm xl:text-base font-medium capitalize text-dark/75 dark:text-light/75 text-center lg:text-right mt-1">
                  Integrated AI Modules
                </h3>
              </div>
            </div>
          </div>

          {/* Orbital Capabilities Map (CodeBucks Skills Section) */}
          <CapabilitiesOrbit />

          {/* Scroll-Linked Workflow Timeline (CodeBucks Experience Section) */}
          <WorkflowTimeline />

          {/* Scroll-Linked Architecture Timeline (CodeBucks Education Section) */}
          <ArchitectureTimeline />

          {/* Bottom Call To Action */}
          <div className="mt-12 relative rounded-3xl border-2 border-solid border-dark dark:border-light bg-light dark:bg-dark p-8 sm:p-12 text-center">
            <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[104%] rounded-[2rem] bg-dark dark:bg-light rounded-br-3xl" />
            <h3 className="text-2xl sm:text-4xl font-bold text-dark dark:text-light">
              Ready to Decode Your Next Campaign?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-dark/75 dark:text-light/75 max-w-2xl mx-auto">
              Create your workspace in seconds and run your first live YouTube audience sentiment
              and strategy report.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={user ? "/dashboard" : "/register"}
                className="inline-flex items-center whitespace-nowrap bg-dark text-light px-6 py-3 rounded-lg text-base font-semibold border-2 border-dark hover:bg-light hover:text-dark dark:bg-light dark:text-dark dark:border-light dark:hover:bg-dark dark:hover:text-light transition-colors"
              >
                {user ? "Open Workspace" : "Get Started Free"}
                <LinkArrow className="!w-5 !h-5 shrink-0 ml-2" />
              </Link>
              <Link
                to="/modules"
                className="text-base font-semibold underline underline-offset-4 text-dark dark:text-light hover:text-primary dark:hover:text-primaryDark transition-colors"
              >
                Tour All 6 Modules
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
