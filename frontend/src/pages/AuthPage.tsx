import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { LegalModal, type LegalDocType } from "../components/LegalModal";
import { MoonIcon, SunIcon } from "../components/site/Icons";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useToast } from "../contexts/ToastContext";
import { authApi } from "../services/api";
import { getApiErrorMessage } from "../utils/format";

type AuthMode = "login" | "register" | "reset";

export function AuthPage({ initialMode = "login" }: { initialMode?: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetRequested, setResetRequested] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // CAPTCHA & Legal Consent
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaImg, setCaptchaImg] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [loadingCaptcha, setLoadingCaptcha] = useState(false);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const { login, register } = useAuth();
  const { mode: themeMode, toggleMode } = useTheme();
  const { notify } = useToast();
  const navigate = useNavigate();

  const loadCaptcha = useCallback(async () => {
    setLoadingCaptcha(true);
    setCaptchaError(null);
    try {
      const res = await authApi.captcha();
      setCaptchaToken(res.captcha_token);
      setCaptchaImg(res.image_data_url);
      setCaptchaAnswer("");
    } catch (err) {
      setCaptchaImg("");
      setCaptchaError(getApiErrorMessage(err));
    } finally {
      setLoadingCaptcha(false);
    }
  }, []);

  useEffect(() => {
    if (mode !== "reset") {
      void loadCaptcha();
    }
  }, [mode, loadCaptcha]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode !== "reset") {
      if (!acceptedTerms) {
        notify("error", "Agreement required", "Please accept the Terms & Conditions and Privacy & Security Policy.");
        return;
      }
      if (!captchaAnswer.trim()) {
        notify("error", "CAPTCHA required", "Please enter the security verification code.");
        return;
      }
    }
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(email, password, { captcha_token: captchaToken, captcha_answer: captchaAnswer.trim() });
        notify("success", "Welcome back", "Signed in to Campaign Intelligence.");
        navigate("/dashboard");
      } else if (mode === "register") {
        await register({
          email,
          password,
          full_name: fullName,
          company_name: companyName,
          captcha_token: captchaToken,
          captcha_answer: captchaAnswer.trim(),
          accepted_terms: acceptedTerms,
        });
        notify("success", "Account created", "Let's configure your intelligence workspace.");
        navigate("/dashboard");
      } else if (!resetRequested) {
        const res = await authApi.requestPasswordReset(email);
        setResetRequested(true);
        if (res.dev_reset_token) {
          setResetToken(res.dev_reset_token);
          notify("info", "Dev reset token generated", "Token auto-filled for local development.");
        } else {
          notify("info", "Check your email", res.message);
        }
      } else {
        await authApi.confirmPasswordReset(resetToken, newPassword);
        notify("success", "Password updated", "You can now sign in with your new password.");
        setMode("login");
        setResetRequested(false);
      }
    } catch (err) {
      notify("error", "Authentication failed", getApiErrorMessage(err));
      if (mode !== "reset") {
        void loadCaptcha();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ci-workspace-bg font-mont flex min-h-screen flex-col lg:flex-row">
      {/* Left Brand Showcase (Website Editorial Aesthetic) */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden border-b-2 border-dark dark:border-light/20 bg-light dark:bg-[#161616] p-8 lg:border-b-0 lg:border-r-2 lg:p-14 transition-colors duration-200">
        <div className="flex items-center justify-between gap-3.5 relative z-10">
          <Link to="/" className="flex items-center gap-3.5 group">
            <BrandLogo size={46} variant="emerald" className="shadow-md" />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-dark dark:text-light group-hover:text-primary dark:group-hover:text-primaryDark transition-colors">
                Campaign Intelligence
              </h1>
              <p className="text-xs font-semibold text-primary dark:text-primaryDark">
                Every city. Every community. Every conversation, one engine.
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border-2 border-dark dark:border-light px-3 py-1.5 text-xs font-bold text-dark dark:text-light hover:bg-dark hover:text-light dark:hover:bg-light dark:hover:text-dark transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={toggleMode}
              aria-label={`Switch to ${themeMode === "light" ? "dark" : "light"} mode`}
              className={`flex items-center justify-center rounded-full p-1.5 w-8 h-8 border-2 transition-colors ${
                themeMode === "light"
                  ? "bg-dark text-light border-dark"
                  : "bg-light text-dark border-light"
              }`}
            >
              {themeMode === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="my-10 max-w-xl relative z-10">
          <span className="tm-badge border-2 border-primary/40 bg-primary/10 text-primary dark:border-primaryDark/40 dark:bg-primaryDark/10 dark:text-primaryDark">
            Campaign Intelligence Engine
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-dark dark:text-light sm:text-5xl">
            Know Pakistan&apos;s audience before you spend a rupee.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-dark/75 dark:text-light/75">
            Analyze up to 2,000 real audience comments per video, uncover buyer objections and unanswered questions,
            generate SEO-backed scripts, schedule automatic YouTube uploads, and export executive PDF reports.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Real-time Sentiment & Emotion Intelligence",
              "Transparent Audience Opportunity Scoring",
              "AI Script, SEO & Multi-Platform Content Studio",
              "FFmpeg Video Studio + OAuth Publishing",
              "3-Tier YouTube Ads Strategy & Budget Planner",
              "18-Section ReportLab Executive PDF Exports",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-dark/85 dark:text-light/85">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary dark:text-primaryDark" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-dark/65 dark:text-light/65 relative z-10">
          <ShieldCheck className="h-4 w-4 text-primary dark:text-primaryDark shrink-0" />
          <span>Encrypted OAuth token storage, prompt-injection defense, and full user data isolation.</span>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex flex-1 items-center justify-center bg-light dark:bg-dark p-6 sm:p-10 transition-colors duration-200">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="tm-card w-full max-w-md p-7 sm:p-8"
        >
          <div className="mb-6 flex rounded-xl border-2 border-dark/20 dark:border-light/20 bg-light dark:bg-[#141414] p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setResetRequested(false);
              }}
              className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
                mode === "login"
                  ? "bg-dark text-light dark:bg-light dark:text-dark shadow-sm"
                  : "text-dark/65 hover:text-dark dark:text-light/65 dark:hover:text-light"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setResetRequested(false);
              }}
              className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
                mode === "register"
                  ? "bg-dark text-light dark:bg-light dark:text-dark shadow-sm"
                  : "text-dark/65 hover:text-dark dark:text-light/65 dark:hover:text-light"
              }`}
            >
              Create Account
            </button>
          </div>

          <h3 className="text-xl font-extrabold text-dark dark:text-light">
            {mode === "login"
              ? "Sign in to your workspace"
              : mode === "register"
                ? "Start your Campaign Intelligence workspace"
                : "Reset your password"}
          </h3>
          <p className="mt-1 text-xs font-medium text-dark/65 dark:text-light/65">
            {mode === "login"
              ? "Access your saved analyses, content packs, and publishing studio."
              : mode === "register"
                ? "Create your free creator or agency account in seconds."
                : "Enter your email to receive a password reset token."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-dark/80 dark:text-light/80">Full Name</label>
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark/45 dark:text-light/45" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="tm-input pl-9"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-dark/80 dark:text-light/80">
                    Company / Channel (Optional)
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Creator Studio LLC"
                    className="tm-input"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-dark/80 dark:text-light/80">Email Address</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark/45 dark:text-light/45" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="tm-input pl-9"
                />
              </div>
            </div>

            {mode !== "reset" && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-bold text-dark/80 dark:text-light/80">Password</label>
                  {mode === "login" && (
                    <button
                      type="button"
                      onClick={() => setMode("reset")}
                      className="text-xs font-bold text-primary hover:underline dark:text-primaryDark"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark/45 dark:text-light/45" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="tm-input pl-9"
                  />
                </div>
              </div>
            )}

            {mode === "reset" && resetRequested && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-dark/80 dark:text-light/80">Reset Token</label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark/45 dark:text-light/45" />
                    <input
                      type="text"
                      required
                      value={resetToken}
                      onChange={(e) => setResetToken(e.target.value)}
                      placeholder="Paste reset token"
                      className="tm-input pl-9"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-dark/80 dark:text-light/80">New Password</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="tm-input"
                  />
                </div>
              </>
            )}

            {mode !== "reset" && (
              <>
                {/* Security CAPTCHA */}
                <div className="rounded-xl border-2 border-dark/20 dark:border-light/20 bg-light dark:bg-[#141414] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-dark/80 dark:text-light/80">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary dark:text-primaryDark" />
                      Security Verification (CAPTCHA)
                    </label>
                    <button
                      type="button"
                      onClick={() => void loadCaptcha()}
                      disabled={loadingCaptcha}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-primary dark:text-primaryDark hover:underline"
                    >
                      <RefreshCw className={`h-3 w-3 ${loadingCaptcha ? "animate-spin" : ""}`} />
                      Refresh
                    </button>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <div className="flex h-14 w-[180px] shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 border-dark/25 dark:border-primaryDark/40 bg-dark">
                      {captchaImg ? (
                        <img
                          src={captchaImg}
                          alt="Security CAPTCHA challenge"
                          className="h-full w-full select-none object-contain"
                          draggable={false}
                        />
                      ) : captchaError ? (
                        <button
                          type="button"
                          onClick={() => void loadCaptcha()}
                          className="px-2 text-center text-[11px] font-medium text-rose-300 hover:text-rose-200"
                        >
                          Failed to load — tap to retry
                        </button>
                      ) : (
                        <span className="text-[11px] text-light/70">Loading...</span>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={8}
                      autoComplete="off"
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value.toUpperCase())}
                      placeholder="5-char code"
                      className="tm-input flex-1 font-mono text-sm tracking-widest uppercase"
                    />
                  </div>
                </div>

                {/* Privacy & Terms Consent */}
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-dark/80 dark:text-light/80">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 rounded border-dark/40 dark:border-light/40 accent-primary dark:accent-primaryDark"
                  />
                  <span className="leading-relaxed">
                    I agree to the{" "}
                    <button
                      type="button"
                      onClick={() => setLegalDoc("terms")}
                      className="font-bold text-primary dark:text-primaryDark underline hover:opacity-80"
                    >
                      Terms &amp; Conditions
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      onClick={() => setLegalDoc("privacy")}
                      className="font-bold text-primary dark:text-primaryDark underline hover:opacity-80"
                    >
                      Privacy &amp; Security Policy
                    </button>
                    .
                  </span>
                </label>
              </>
            )}

            <button type="submit" disabled={submitting} className="tm-btn-primary w-full py-3">
              <span>
                {submitting
                  ? "Processing..."
                  : mode === "login"
                    ? "Sign In"
                    : mode === "register"
                      ? "Create Account"
                      : resetRequested
                        ? "Confirm New Password"
                        : "Request Reset Token"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 space-y-2 border-t-2 border-dark/15 dark:border-light/15 pt-4 text-center text-[11px] font-medium text-dark/65 dark:text-light/65">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setLegalDoc("privacy")}
                className="hover:text-primary dark:hover:text-primaryDark transition"
              >
                Privacy &amp; Security
              </button>
              <span className="opacity-40">•</span>
              <button
                type="button"
                onClick={() => setLegalDoc("terms")}
                className="hover:text-primary dark:hover:text-primaryDark transition"
              >
                Terms &amp; Conditions
              </button>
            </div>
            <p className="text-[10px] opacity-75">
              © {new Date().getFullYear()} Kashif Hafeez. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>

      <LegalModal
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
        onSwitch={(next) => setLegalDoc(next)}
      />
    </div>
  );
}
