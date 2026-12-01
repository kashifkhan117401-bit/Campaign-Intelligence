import React from "react";
import { motion } from "framer-motion";

interface CapabilityNodeProps {
  name: string;
  x: string;
  y: string;
}

const CapabilityPill: React.FC<CapabilityNodeProps> = ({ name, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-dark text-light py-2.5 px-5 shadow-md cursor-default absolute dark:text-dark dark:bg-light text-xs lg:text-sm whitespace-nowrap border border-dark dark:border-light"
      whileHover={{ scale: 1.07 }}
      initial={{ x: 0, y: 0, opacity: 0 }}
      whileInView={{ x, y, opacity: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {name}
    </motion.div>
  );
};

const CAPABILITIES: CapabilityNodeProps[] = [
  { name: "YouTube Sentiment", x: "-22vw", y: "2vw" },
  { name: "Emotion AI", x: "-6vw", y: "-10vw" },
  { name: "Audience Gaps", x: "20vw", y: "6vw" },
  { name: "Opportunity Score", x: "0vw", y: "12vw" },
  { name: "5-Tone Scripts", x: "-20vw", y: "-14vw" },
  { name: "Ads Blueprint", x: "16vw", y: "-12vw" },
  { name: "3-Tier Budgets", x: "28vw", y: "-4vw" },
  { name: "18-Section PDF", x: "0vw", y: "-20vw" },
  { name: "Video Scheduler", x: "-24vw", y: "15vw" },
  { name: "Neon Realtime", x: "18vw", y: "17vw" },
  { name: "SEO & Chapters", x: "-30vw", y: "-5vw" },
  { name: "Pakistan Pulse", x: "16vw", y: "-2vw" },
];

export const CapabilitiesOrbit: React.FC = () => {
  return (
    <section className="mt-24 sm:mt-32 lg:mt-40">
      <h2 className="font-bold text-4xl sm:text-6xl lg:text-7xl mb-10 sm:mb-14 w-full text-center text-dark dark:text-light">
        Capabilities
      </h2>

      {/* Desktop / Tablet Orbital Concentric Rings */}
      <div className="hidden md:flex w-full min-h-[540px] h-[68vh] lg:h-[82vh] xl:h-[90vh] relative items-center justify-center rounded-full bg-circularLightMd dark:bg-circularDarkMd lg:bg-circularLightLg lg:dark:bg-circularDarkLg xl:bg-circularLight xl:dark:bg-circularDark overflow-hidden">
        <motion.div
          className="flex items-center justify-center rounded-full font-bold bg-dark text-light p-6 lg:p-8 shadow-xl cursor-default dark:text-dark dark:bg-light text-sm lg:text-base z-10 border-2 border-primary dark:border-primaryDark"
          whileHover={{ scale: 1.06 }}
        >
          Campaign AI
        </motion.div>

        {CAPABILITIES.map((cap) => (
          <CapabilityPill key={cap.name} name={cap.name} x={cap.x} y={cap.y} />
        ))}
      </div>

      {/* Mobile Compact Capability Pills */}
      <div className="md:hidden flex flex-wrap items-center justify-center gap-3 py-6 px-2 rounded-3xl border border-dark/20 dark:border-light/20 bg-circularLightSm dark:bg-circularDarkSm">
        <span className="w-full text-center mb-2">
          <span className="inline-block rounded-full bg-primary dark:bg-primaryDark text-light dark:text-dark font-bold px-5 py-2 text-sm shadow">
            Campaign AI Core
          </span>
        </span>
        {CAPABILITIES.map((cap) => (
          <motion.span
            key={cap.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-full bg-dark text-light dark:bg-light dark:text-dark px-4 py-2 text-xs font-semibold shadow-sm"
          >
            {cap.name}
          </motion.span>
        ))}
      </div>
    </section>
  );
};
