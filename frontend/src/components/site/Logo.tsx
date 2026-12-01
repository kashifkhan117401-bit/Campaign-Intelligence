import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionLink = motion(Link);

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center justify-center mt-1">
      <MotionLink
        to="/"
        aria-label="Campaign Intelligence Home"
        className="w-14 h-14 sm:w-16 sm:h-16 bg-light dark:bg-dark flex items-center justify-center rounded-full border-2 border-solid border-dark dark:border-light shadow-md p-2 overflow-hidden"
        whileHover={{
          scale: 1.06,
          backgroundColor: [
            "#f5f5f5",
            "rgba(182,62,150,0.22)",
            "rgba(88,230,217,0.28)",
            "rgba(252,176,69,0.25)",
            "#f5f5f5",
          ],
          transition: { duration: 1.2, repeat: Infinity },
        }}
      >
        <img
          src="/images/hero-campaign-ai.png"
          alt="Campaign Intelligence Logo"
          className="w-full h-full object-contain select-none"
        />
      </MotionLink>
    </div>
  );
};
