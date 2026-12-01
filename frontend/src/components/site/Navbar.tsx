import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogIn } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { Logo } from "./Logo";
import { GithubIcon, LinkedInIcon, MoonIcon, SunIcon, YouTubeSocialIcon } from "./Icons";

interface CustomLinkProps {
  to: string;
  title: string;
  className?: string;
}

const CustomLink: React.FC<CustomLinkProps> = ({ to, title, className = "" }) => {
  const location = useLocation();
  const isActive =
    to === "/"
      ? location.pathname === "/"
      : location.pathname === to || location.pathname.startsWith(`${to}/`);

  return (
    <Link to={to} className={`${className} relative group font-medium`}>
      {title}
      <span
        className={`h-[1.5px] inline-block bg-dark dark:bg-light absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${
          isActive ? "w-full" : "w-0"
        }`}
      >
        &nbsp;
      </span>
    </Link>
  );
};

interface CustomMobileLinkProps {
  to: string;
  title: string;
  onSelect: () => void;
}

const CustomMobileLink: React.FC<CustomMobileLinkProps> = ({ to, title, onSelect }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = location.pathname === to;

  const handleClick = () => {
    onSelect();
    navigate(to);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="relative group text-light dark:text-dark my-2 text-lg font-semibold"
    >
      {title}
      <span
        className={`h-[2px] inline-block bg-light dark:bg-dark absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${
          isActive ? "w-full" : "w-0"
        }`}
      >
        &nbsp;
      </span>
    </button>
  );
};

export const Navbar: React.FC = () => {
  const { mode, toggleMode } = useTheme();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-6 sm:py-8 font-medium flex items-center justify-between dark:text-light relative z-30">
      {/* Mobile Hamburger Button */}
      <button
        type="button"
        className="flex flex-col justify-center items-center lg:hidden p-2 -ml-2"
        onClick={() => setIsOpen((o) => !o)}
        aria-label="Toggle navigation menu"
      >
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
          }`}
        />
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
          }`}
        />
      </button>

      {/* Desktop Navigation */}
      <div className="w-full hidden lg:flex justify-between items-center">
        <nav className="flex items-center">
          <CustomLink to="/" title="Home" className="mr-5" />
          <CustomLink to="/about" title="About" className="mx-5" />
          <CustomLink to="/modules" title="Modules" className="mx-5" />
          <CustomLink to="/playbooks" title="Playbooks" className="ml-5" />
        </nav>

        <nav className="flex items-center justify-center flex-wrap gap-4">
          <motion.a
            href="https://youtube.com/@kashifhafeez-p8m?si=87Pfz16_Kk7jDs_H"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-6"
            aria-label="YouTube Channel"
          >
            <YouTubeSocialIcon />
          </motion.a>
          <motion.a
            href="https://github.com/kashifkhan117401-bit/Campaign-Intelligence-2.0"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-6 text-dark dark:text-light"
            aria-label="GitHub Repository"
          >
            <GithubIcon />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/kashif-hafeez-545794330/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-6"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon />
          </motion.a>

          <Link
            to={user ? "/dashboard" : "/login"}
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border-2 border-solid border-dark bg-dark px-3.5 py-1.5 text-xs font-bold text-light hover:bg-light hover:text-dark dark:border-light dark:bg-light dark:text-dark dark:hover:bg-dark dark:hover:text-light transition-colors"
          >
            {user ? (
              <>
                <LayoutDashboard className="w-3.5 h-3.5" />
                Workspace
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                Sign In
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
            className={`flex items-center justify-center rounded-full p-1.5 w-8 h-8 transition-colors ${
              mode === "light" ? "bg-dark text-light" : "bg-light text-dark"
            }`}
          >
            {mode === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
          </button>
        </nav>
      </div>

      {/* Mobile Right Quick Actions */}
      <div className="flex items-center gap-2 lg:hidden">
        <Link
          to={user ? "/dashboard" : "/login"}
          className="inline-flex items-center gap-1 rounded-lg border border-dark bg-dark px-2.5 py-1.5 text-xs font-bold text-light dark:border-light dark:bg-light dark:text-dark"
        >
          {user ? "App" : "Sign In"}
        </Link>
        <button
          type="button"
          onClick={toggleMode}
          aria-label="Toggle color theme"
          className={`flex items-center justify-center rounded-full p-1.5 w-8 h-8 ${
            mode === "light" ? "bg-dark text-light" : "bg-light text-dark"
          }`}
        >
          {mode === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
        </button>
      </div>

      {/* Centered Circular CI Logo */}
      <div className="absolute left-1/2 top-3 sm:top-4 -translate-x-1/2">
        <Logo />
      </div>

      {/* Mobile Frosted Modal Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0, x: "-50%", y: "-50%" }}
            animate={{ scale: 1, opacity: 1, x: "-50%", y: "-50%" }}
            exit={{ scale: 0.85, opacity: 0, x: "-50%", y: "-50%" }}
            transition={{ duration: 0.2 }}
            className="min-w-[78vw] sm:min-w-[60vw] flex flex-col justify-between z-50 items-center fixed top-1/2 left-1/2 bg-dark/90 dark:bg-light/85 rounded-2xl backdrop-blur-md py-16 px-8 shadow-2xl border border-light/15 dark:border-dark/15"
          >
            <nav className="flex items-center flex-col justify-center">
              <CustomMobileLink to="/" title="Home" onSelect={() => setIsOpen(false)} />
              <CustomMobileLink to="/about" title="About" onSelect={() => setIsOpen(false)} />
              <CustomMobileLink to="/modules" title="Modules" onSelect={() => setIsOpen(false)} />
              <CustomMobileLink to="/playbooks" title="Playbooks" onSelect={() => setIsOpen(false)} />
              <CustomMobileLink
                to={user ? "/dashboard" : "/login"}
                title={user ? "Open Workspace" : "Sign In / Register"}
                onSelect={() => setIsOpen(false)}
              />
            </nav>

            <nav className="flex items-center justify-center flex-wrap gap-5 mt-8">
              <a
                href="https://youtube.com/@kashifhafeez-p8m?si=87Pfz16_Kk7jDs_H"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6"
                aria-label="YouTube Channel"
              >
                <YouTubeSocialIcon />
              </a>
              <a
                href="https://github.com/kashifkhan117401-bit/Campaign-Intelligence-2.0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 text-light dark:text-dark"
                aria-label="GitHub Repository"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/kashif-hafeez-545794330/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
