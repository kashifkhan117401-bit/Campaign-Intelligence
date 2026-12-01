import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { InstructionBotTour } from "../InstructionBotTour";

export const SiteLayout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="font-mont bg-light dark:bg-dark text-dark dark:text-light w-full min-h-screen flex flex-col transition-colors duration-200">
      <Navbar />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <div key={location.pathname}>
            <Outlet />
          </div>
        </AnimatePresence>
      </div>
      <Footer />
      <InstructionBotTour surface="site" />
    </div>
  );
};
