import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { CircularBadgeText } from "./Icons";

export const LaunchBadge: React.FC = () => {
  const { user } = useAuth();
  const target = user ? "/dashboard" : "/login";

  return (
    <div className="hidden md:flex fixed left-4 bottom-4 items-center justify-center overflow-hidden z-20">
      <div className="w-40 lg:w-44 h-auto flex items-center justify-center relative">
        <CircularBadgeText className="text-dark dark:text-light animate-spin-slow" />
        <Link
          to={target}
          className="flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark text-light shadow-md border border-solid border-dark w-20 h-20 rounded-full font-bold text-xs tracking-wide uppercase hover:bg-light hover:text-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light transition-colors text-center leading-tight px-2"
        >
          {user ? "Open App" : "Try Now"}
        </Link>
      </div>
    </div>
  );
};
