import React, { useState } from "react";
import { AlertTriangle, Check, Copy, FlaskConical, Info, LucideIcon } from "lucide-react";

export function SkeletonCard({ className = "h-32" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border-2 border-dark/15 bg-dark/5 dark:border-light/15 dark:bg-light/5 ${className}`}
    />
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="tm-card flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-primary/40 bg-primary/10 text-primary dark:border-primaryDark/40 dark:bg-primaryDark/10 dark:text-primaryDark">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-bold text-dark dark:text-light">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-dark/70 dark:text-light/70">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function DemoDataBanner({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border-2 border-amber-500/50 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-200">
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <div>
        <span className="font-bold text-amber-900 dark:text-amber-300">Development Demo Data Active:</span>{" "}
        These results were generated using visibly labeled demo data because external YouTube or Gemini AI API keys are not yet configured in{" "}
        <code className="rounded bg-amber-500/20 px-1 py-0.5 font-mono">.env</code>.
      </div>
    </div>
  );
}

export function DisclaimerNote({ text, variant = "info" }: { text: string; variant?: "info" | "warning" }) {
  const isWarn = variant === "warning";
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-xs ${
        isWarn
          ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
          : "border-dark/15 bg-light text-dark/75 dark:border-light/15 dark:bg-[#161616] dark:text-light/75"
      }`}
    >
      {isWarn ? (
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      ) : (
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primaryDark" />
      )}
      <span>{text}</span>
    </div>
  );
}

export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = "indigo",
}: {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  accent?: "indigo" | "emerald" | "violet" | "cyan" | "amber" | "rose";
}) {
  const accentMap: Record<string, string> = {
    indigo: "text-primary bg-primary/10 border-primary/30 dark:text-primaryDark dark:bg-primaryDark/10 dark:border-primaryDark/30",
    emerald: "text-emerald-700 bg-emerald-500/10 border-emerald-500/30 dark:text-primaryDark dark:bg-primaryDark/10 dark:border-primaryDark/30",
    violet: "text-primary bg-primary/10 border-primary/30 dark:text-primary dark:bg-primary/15 dark:border-primary/40",
    cyan: "text-cyan-700 bg-cyan-500/10 border-cyan-500/30 dark:text-primaryDark dark:bg-primaryDark/10 dark:border-primaryDark/30",
    amber: "text-amber-700 bg-amber-500/10 border-amber-500/30 dark:text-amber-300 dark:bg-amber-500/15 dark:border-amber-500/30",
    rose: "text-rose-700 bg-rose-500/10 border-rose-500/30 dark:text-rose-300 dark:bg-rose-500/15 dark:border-rose-500/30",
  };
  return (
    <div className="tm-card-hover p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-dark/65 dark:text-light/65">{label}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-dark dark:text-light">{value}</p>
          {subtext && <p className="mt-1 text-xs text-dark/65 dark:text-light/65">{subtext}</p>}
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 ${accentMap[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-dark/25 bg-light px-2.5 py-1 text-xs font-bold text-dark hover:border-primary hover:text-primary dark:border-light/25 dark:bg-[#1a1a1a] dark:text-light dark:hover:border-primaryDark dark:hover:text-primaryDark transition"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-primaryDark" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </button>
  );
}
