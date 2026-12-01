import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { AnimatedText } from "../../components/site/AnimatedText";
import { TransitionEffect } from "../../components/site/TransitionEffect";
import { LaunchBadge } from "../../components/site/LaunchBadge";
import { LinkArrow } from "../../components/site/Icons";

export const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <>
      <TransitionEffect />

      <main className="flex items-center text-dark dark:text-light w-full min-h-[calc(100vh-148px)] relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-6 sm:py-10 lg:py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 w-full">
            {/* Left Hero Megaphone Artwork */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-1/2 flex items-center justify-center relative"
            >
              <div className="relative w-full max-w-[440px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-primary/15 via-primaryDark/15 to-transparent blur-3xl opacity-0 dark:opacity-100"
                />
                <img
                  src="/images/hero-campaign-ai.png"
                  alt="Campaign Intelligence Megaphone"
                  className="w-full h-auto relative z-10 select-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_18px_36px_rgba(88,230,217,0.16)]"
                />
              </div>
            </motion.div>

            {/* Right Editorial Typography & CTAs */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start self-center text-center lg:text-left">
              <AnimatedText
                text="Know Pakistan's Audience Before You Spend A Rupee."
                className="!text-3xl sm:!text-4xl md:!text-5xl xl:!text-6xl !text-center lg:!text-left"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55 }}
                className="my-5 text-sm sm:text-base font-medium text-dark/80 dark:text-light/80 max-w-xl leading-relaxed"
              >
                Every city. Every community. Every conversation, one engine. Turn up to 2,000 real
                YouTube comments into sentiment &amp; emotion analytics, 5-tone AI scripts, 3-tier
                ads blueprints, and 18-section executive PDF reports.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start mt-2 gap-4 sm:gap-6"
              >
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className="inline-flex items-center whitespace-nowrap bg-dark text-light p-2.5 px-6 rounded-lg text-base sm:text-lg font-semibold hover:bg-light hover:text-dark border-2 border-solid border-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light transition-colors shadow-sm"
                >
                  {user ? "Open Dashboard" : "Launch App"}
                  <LinkArrow className="!w-5 !h-5 shrink-0 ml-2" />
                </Link>

                <Link
                  to="/modules"
                  className="text-base sm:text-lg font-medium capitalize text-dark dark:text-light underline underline-offset-4 hover:text-primary dark:hover:text-primaryDark transition-colors"
                >
                  Explore Modules
                </Link>

                {!user && (
                  <Link
                    to="/login"
                    className="text-sm sm:text-base font-medium text-dark/75 dark:text-light/75 hover:text-primary dark:hover:text-primaryDark transition-colors"
                  >
                    Sign In
                  </Link>
                )}
              </motion.div>

              {/* Quick Trust Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-8 pt-6 border-t border-dark/15 dark:border-light/15 w-full max-w-lg grid grid-cols-3 gap-4 text-center lg:text-left"
              >
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-primary dark:text-primaryDark">
                    2,000+
                  </p>
                  <p className="text-[11px] sm:text-xs font-medium text-dark/70 dark:text-light/70">
                    Comments / Video
                  </p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-primary dark:text-primaryDark">
                    9 Modules
                  </p>
                  <p className="text-[11px] sm:text-xs font-medium text-dark/70 dark:text-light/70">
                    Unified AI Suite
                  </p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-primary dark:text-primaryDark">
                    18-Section
                  </p>
                  <p className="text-[11px] sm:text-xs font-medium text-dark/70 dark:text-light/70">
                    Executive PDFs
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Signature CodeBucks Bottom-Left Spinning Circular Badge */}
        <LaunchBadge />

        {/* Signature CodeBucks Bottom-Right Lightbulb Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="hidden lg:inline-block absolute right-8 bottom-24 w-20 xl:w-24 select-none"
        >
          <Link to="/playbooks" title="Read Campaign Playbooks">
            <img
              src="/images/svgs/lightbulb.svg"
              alt="Campaign Intelligence Idea Spark"
              className="w-full h-auto hover:scale-105 transition-transform duration-200"
            />
          </Link>
        </motion.div>
      </main>
    </>
  );
};
