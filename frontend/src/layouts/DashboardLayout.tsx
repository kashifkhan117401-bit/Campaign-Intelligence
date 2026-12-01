import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  FileBarChart2,
  Film,
  Globe,
  History,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
  Youtube,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { BrandLogo } from "../components/BrandLogo";
import { OnboardingModal } from "../components/OnboardingModal";
import { InstructionBotTour } from "../components/InstructionBotTour";
import { MoonIcon, SunIcon } from "../components/site/Icons";

const NAV_ITEMS = [
  { label: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { label: "YouTube Analyzer", path: "/analyzer", icon: Youtube },
  { label: "Audience Intelligence", path: "/audience", icon: Users },
  { label: "AI Content Studio", path: "/content-studio", icon: Sparkles },
  { label: "Video Publishing Studio", path: "/video-studio", icon: Film },
  { label: "Ads Strategy Planner", path: "/ads-planner", icon: Megaphone },
  { label: "PDF Reports", path: "/reports", icon: FileBarChart2 },
  { label: "Campaign History", path: "/history", icon: History },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const { mode, toggleMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [tourHighlightRoute, setTourHighlightRoute] = useState<string | null>(null);

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    const match = NAV_ITEMS.find((item) => item.label.toLowerCase().includes(q));
    if (match) {
      navigate(match.path);
    } else if (q.includes("youtube.com") || q.includes("youtu.be")) {
      navigate(`/analyzer?url=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate(`/history?q=${encodeURIComponent(searchQuery.trim())}`);
    }
    setSearchQuery("");
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const displayName = user?.profile?.full_name || user?.email?.split("@")[0] || "Creator";
  const initials = displayName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b-2 border-dark/15 dark:border-light/15 px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <BrandLogo size={36} variant="emerald" className="shadow-sm" />
          {(!collapsed || isMobile) && (
            <div className="truncate">
              <p className="text-sm font-extrabold leading-tight tracking-tight text-dark dark:text-light">
                Campaign Intelligence
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary dark:text-primaryDark">
                Audience Engine
              </p>
            </div>
          )}
        </div>
        {isMobile ? (
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-dark/65 hover:bg-dark/10 hover:text-dark dark:text-light/65 dark:hover:bg-light/10 dark:hover:text-light"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden rounded-lg p-1.5 text-dark/65 hover:bg-dark/10 hover:text-dark dark:text-light/65 dark:hover:bg-light/10 dark:hover:text-light lg:inline-flex"
            aria-label="Toggle sidebar width"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isTourSpotlight = tourHighlightRoute === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all border-2 ${
                  isTourSpotlight
                    ? "bg-primary/15 text-primary border-primary ring-2 ring-primary/30 dark:bg-primaryDark/20 dark:text-primaryDark dark:border-primaryDark dark:ring-primaryDark/40"
                    : isActive
                    ? "bg-dark text-light border-dark shadow-[3px_3px_0px_0px_#B63E96] dark:bg-light dark:text-dark dark:border-light dark:shadow-[3px_3px_0px_0px_#58E6D9]"
                    : "text-dark/75 border-transparent hover:bg-dark/5 hover:text-dark dark:text-light/75 dark:hover:bg-light/10 dark:hover:text-light"
                }`
              }
              title={collapsed && !isMobile ? item.label : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t-2 border-dark/15 dark:border-light/15 p-3 space-y-2">
        {(!collapsed || isMobile) && (
          <div className="flex items-center justify-between px-2 text-[11px] font-medium text-dark/65 dark:text-light/65">
            <NavLink
              to="/privacy"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary dark:hover:text-primaryDark transition"
            >
              Privacy &amp; Security
            </NavLink>
            <span className="opacity-40">•</span>
            <NavLink
              to="/terms"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary dark:hover:text-primaryDark transition"
            >
              Terms
            </NavLink>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-dark/75 hover:bg-rose-500/10 hover:text-rose-600 dark:text-light/75 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 transition"
          title="Sign out"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-light text-dark dark:bg-dark dark:text-light font-mont transition-colors duration-200">
      <OnboardingModal />
      <InstructionBotTour surface="workspace" onHighlightRouteChange={setTourHighlightRoute} />

      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r-2 border-dark/15 dark:border-light/15 bg-white dark:bg-[#161616] transition-all duration-200 lg:block ${
          collapsed ? "w-[74px]" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              className="relative h-full w-72 border-r-2 border-dark/20 dark:border-light/20 bg-white dark:bg-[#161616]"
            >
              <SidebarContent isMobile />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b-2 border-dark/15 dark:border-light/15 bg-light/95 dark:bg-dark/95 px-4 backdrop-blur-xl sm:px-6 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border-2 border-dark/20 dark:border-light/20 bg-white dark:bg-[#222222] p-2 text-dark dark:text-light lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <form onSubmit={handleGlobalSearch} className="relative hidden sm:block sm:w-72 md:w-96">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark/45 dark:text-light/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to module or paste YouTube URL..."
                className="w-full rounded-xl border-2 border-dark/20 dark:border-light/20 bg-white dark:bg-[#141414] py-2 pl-9 pr-3 text-xs font-medium text-dark dark:text-light placeholder-dark/45 dark:placeholder-light/45 focus:border-primary dark:focus:border-primaryDark focus:outline-none transition"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("ci:start-tour"))}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border-2 border-dark/20 dark:border-light/25 bg-white dark:bg-[#222222] px-3 py-1.5 text-xs font-bold text-dark dark:text-light hover:border-primary dark:hover:border-primaryDark transition"
              title="Start Campaign Guide Tour"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white p-0.5 border border-dark/15 shrink-0">
                <img
                  src="/images/hero-campaign-ai.png"
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              Campaign Guide
            </button>

            <NavLink
              to="/"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border-2 border-dark/20 dark:border-light/25 bg-white dark:bg-[#222222] px-3 py-2 text-xs font-bold text-dark dark:text-light hover:border-primary dark:hover:border-primaryDark transition"
              title="View Public Website"
            >
              <Globe className="h-3.5 w-3.5 text-primary dark:text-primaryDark" />
              Website
            </NavLink>

            {/* Synced Website Light / Dark Theme Switcher */}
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

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border-2 border-dark/20 dark:border-light/25 bg-white dark:bg-[#222222] p-2 text-dark dark:text-light hover:border-primary dark:hover:border-primaryDark transition"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary dark:bg-primaryDark" />
              </button>
              {notifOpen && (
                <div className="tm-card absolute right-0 mt-2 w-72 p-4 z-40">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-dark dark:text-light">Workspace Status</p>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-xs font-semibold text-dark/60 hover:text-dark dark:text-light/60 dark:hover:text-light"
                    >
                      Close
                    </button>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs text-dark/80 dark:text-light/80">
                    <p className="rounded-lg border border-dark/15 dark:border-light/15 bg-light dark:bg-[#161616] p-2.5">
                      Real-time background processing active for YouTube comment analysis and PDF exports.
                    </p>
                    <button
                      onClick={() => {
                        setNotifOpen(false);
                        navigate("/settings");
                      }}
                      className="tm-btn-primary w-full py-1.5 text-xs"
                    >
                      Check API Integration Status
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigate("/settings")}
              className="flex items-center gap-2.5 rounded-xl border-2 border-dark/20 dark:border-light/25 bg-white dark:bg-[#222222] py-1 pl-1.5 pr-3 hover:border-primary dark:hover:border-primaryDark transition"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-dark text-light dark:bg-light dark:text-dark text-xs font-extrabold">
                {initials}
              </div>
              <div className="hidden text-left md:block">
                <p className="text-xs font-bold leading-none text-dark dark:text-light">{displayName}</p>
                <p className="mt-0.5 text-[10px] text-dark/60 dark:text-light/60">{user?.email}</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content (Harmonized to Website Light/Dark Theme) */}
        <main className="ci-app-theme flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-7xl"
          >
            <Outlet />
          </motion.div>
        </main>

        <footer className="border-t-2 border-dark/15 dark:border-light/15 px-4 py-3 text-center text-[11px] font-medium text-dark/65 dark:text-light/65 sm:flex sm:items-center sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} Kashif Hafeez. All rights reserved.</span>
          <div className="mt-1 flex items-center justify-center gap-3 sm:mt-0">
            <NavLink to="/privacy" className="hover:text-primary dark:hover:text-primaryDark transition">
              Privacy &amp; Security
            </NavLink>
            <span className="opacity-40">•</span>
            <NavLink to="/terms" className="hover:text-primary dark:hover:text-primaryDark transition">
              Terms &amp; Conditions
            </NavLink>
          </div>
        </footer>
      </div>
    </div>
  );
}
