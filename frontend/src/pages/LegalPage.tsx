import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, FileCheck2, Lock } from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { LegalDocumentContent, type LegalDocType } from "../components/LegalModal";
import { MoonIcon, SunIcon } from "../components/site/Icons";
import { useTheme } from "../contexts/ThemeContext";

export function LegalPage({ docType }: { docType: LegalDocType }) {
  const navigate = useNavigate();
  const { mode, toggleMode } = useTheme();

  return (
    <div className="ci-app-theme min-h-screen bg-light dark:bg-dark px-4 py-10 text-dark dark:text-light font-mont transition-colors duration-200">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandLogo size={40} variant="emerald" />
            <div>
              <h1 className="text-lg font-extrabold text-dark dark:text-light group-hover:text-primary dark:group-hover:text-primaryDark transition-colors">
                Campaign Intelligence
              </h1>
              <p className="text-xs font-semibold text-primary dark:text-primaryDark">
                Know Pakistan&apos;s audience before you spend a rupee.
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMode}
              aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
              className={`flex items-center justify-center rounded-full p-1.5 w-8 h-8 border-2 transition-colors ${
                mode === "light"
                  ? "bg-dark text-light border-dark"
                  : "bg-light text-dark border-light"
              }`}
            >
              {mode === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="tm-btn-secondary py-2 text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Go Back
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to="/privacy"
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-xs font-bold transition ${
              docType === "privacy"
                ? "border-dark bg-dark text-light dark:border-light dark:bg-light dark:text-dark"
                : "border-dark/20 bg-white text-dark/70 hover:border-dark hover:text-dark dark:border-light/20 dark:bg-[#222222] dark:text-light/70 dark:hover:border-light dark:hover:text-light"
            }`}
          >
            <Lock className="h-3.5 w-3.5" /> Privacy &amp; Security
          </Link>
          <Link
            to="/terms"
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-xs font-bold transition ${
              docType === "terms"
                ? "border-dark bg-dark text-light dark:border-light dark:bg-light dark:text-dark"
                : "border-dark/20 bg-white text-dark/70 hover:border-dark hover:text-dark dark:border-light/20 dark:bg-[#222222] dark:text-light/70 dark:hover:border-light dark:hover:text-light"
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5" /> Terms &amp; Conditions
          </Link>
        </div>

        <div className="tm-card p-6 sm:p-8">
          <LegalDocumentContent docType={docType} />
        </div>

        <p className="text-center text-xs font-medium text-dark/60 dark:text-light/60">
          © {new Date().getFullYear()} Kashif Hafeez. All rights reserved.
        </p>
      </div>
    </div>
  );
}
