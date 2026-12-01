import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export const Footer: React.FC = () => {
  const { user } = useAuth();

  return (
    <footer className="w-full border-t-2 border-solid border-dark dark:border-light font-medium text-sm sm:text-base text-dark dark:text-light">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-8 flex flex-col lg:flex-row items-center justify-between gap-4">
        <span>{new Date().getFullYear()} &copy; Kashif Hafeez. All Rights Reserved.</span>

        <div className="flex items-center">
          Built with{" "}
          <span className="text-primary dark:text-primaryDark text-xl px-1.5" aria-hidden="true">
            &#9825;
          </span>
          for&nbsp;
          <Link
            to="/about"
            className="underline underline-offset-4 hover:text-primary dark:hover:text-primaryDark transition-colors font-semibold"
          >
            Campaign Intelligence
          </Link>
        </div>

        <div className="flex items-center gap-5 text-sm">
          <Link
            to="/privacy"
            className="underline underline-offset-4 hover:text-primary dark:hover:text-primaryDark transition-colors"
          >
            Privacy
          </Link>
          <Link
            to="/terms"
            className="underline underline-offset-4 hover:text-primary dark:hover:text-primaryDark transition-colors"
          >
            Terms
          </Link>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="underline underline-offset-4 font-semibold hover:text-primary dark:hover:text-primaryDark transition-colors"
          >
            {user ? "Open Workspace" : "Launch App"}
          </Link>
        </div>
      </div>
    </footer>
  );
};
