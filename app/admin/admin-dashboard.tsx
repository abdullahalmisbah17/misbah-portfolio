"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import MessagesManager from "./messages-manager";
import ProjectsManager from "./projects-manager";
import SkillsManager from "./skills-manager";
import ServicesManager from "./services-manager";
import BlogManager from "./blog-manager";
import ProfileManager from "./profile-manager";

import {
  LayoutDashboard,
  FolderKanban,
  Mail,
  Code2,
  BriefcaseBusiness,
  BookOpen,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  Plus,
  Search,
  Globe,
  ChevronRight,
  Layers3,
  Activity,
  Sparkles,
  ExternalLink,
  Clock3,
} from "lucide-react";

type AdminDashboardProps = {
  userEmail: string;
  dashboardStats: {
    projects: number | null;
    messages: number | null;
    skills: number | null;
    blogPosts: number | null;
  };
};

const navigation = [
  {
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboard,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: FolderKanban,
  },
  {
    label: "Messages",
    href: "#messages",
    icon: Mail,
  },
  {
    label: "Skills",
    href: "#skills",
    icon: Code2,
  },
  {
    label: "Services",
    href: "#services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Blog",
    href: "#blog",
    icon: BookOpen,
  },
];

const preferences = [
  {
    label: "My Profile",
    href: "#profile",
    icon: UserRound,
  },
  {
    label: "Management",
    href: "#management",
    icon: Settings,
  },
];

const modules = [
  {
    id: "projects",
    title: "Projects",
    description: "Showcase and organize your development work.",
    icon: FolderKanban,
    number: "01",
  },
  {
    id: "messages",
    title: "Messages",
    description: "Manage inquiries from your website visitors.",
    icon: Mail,
    number: "02",
  },
  {
    id: "skills",
    title: "Skills",
    description: "Manage your technologies and expertise.",
    icon: Code2,
    number: "03",
  },
  {
    id: "services",
    title: "Services",
    description: "Manage the services on your portfolio.",
    icon: BriefcaseBusiness,
    number: "04",
  },
  {
    id: "blog",
    title: "Blog",
    description: "Create and publish articles.",
    icon: BookOpen,
    number: "05",
  },
  {
    id: "profile",
    title: "Profile",
    description: "Manage your personal portfolio information.",
    icon: UserRound,
    number: "06",
  },
];

const quickActions = [
  {
    title: "Manage Projects",
    desc: "Organize your latest work",
    href: "#projects",
    icon: Plus,
  },
  {
    title: "Check Messages",
    desc: "Review visitor inquiries",
    href: "#messages",
    icon: Mail,
  },
  {
    title: "Update Skills",
    desc: "Manage your technologies",
    href: "#skills",
    icon: Code2,
  },
];

export default function AdminDashboard({
  userEmail,
  dashboardStats,
}: AdminDashboardProps) {
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [search, setSearch] = useState("");
  const [liveStats, setLiveStats] = useState(dashboardStats);

  // ==========================================
  // CLOSE MOBILE MENU
  // ==========================================

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // ==========================================
  // MOBILE SCROLL LOCK + ESCAPE KEY
  // ==========================================

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        closeMobileMenu();
      }
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen, closeMobileMenu]);

  // ==========================================
  // SUPABASE REALTIME STATISTICS
  // ==========================================

  useEffect(() => {
    const supabase = createClient();

    let active = true;

    const refreshStats = async () => {
      const [projectsResult, messagesResult] = await Promise.all([
        supabase.from("projects").select("*", {
          count: "exact",
          head: true,
        }),

        supabase.from("contact_messages").select("*", {
          count: "exact",
          head: true,
        }),
      ]);

      if (!active) return;

      setLiveStats((prev) => ({
        ...prev,

        projects: projectsResult.error
          ? prev.projects
          : (projectsResult.count ?? 0),

        messages: messagesResult.error
          ? prev.messages
          : (messagesResult.count ?? 0),
      }));
    };

    const channel = supabase
      .channel("admin-dashboard-statistics")

      // Projects Realtime
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "projects",
        },
        (payload) => {
          console.log("DASHBOARD PROJECT EVENT:", payload);
          refreshStats();
        },
      )

      // Contact Messages Realtime
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "contact_messages",
        },
        (payload) => {
          console.log("DASHBOARD MESSAGE EVENT:", payload);
          refreshStats();
        },
      )

      .subscribe((status, err) => {
        console.log("DASHBOARD REALTIME STATUS:", status);

        if (err) {
          console.error("DASHBOARD REALTIME ERROR:", err);
        }

        if (status === "SUBSCRIBED") {
          console.log("Dashboard Realtime Connected Successfully!");
        }
      });

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // ==========================================
  // SEARCH MODULES
  // ==========================================

  const filteredModules = modules.filter((module) =>
    `${module.title} ${module.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const initial = userEmail.charAt(0).toUpperCase();

  const stats = [
    {
      key: "projects",
      label: "Projects",
      icon: FolderKanban,
    },
    {
      key: "messages",
      label: "Messages",
      icon: Mail,
    },
    {
      key: "skills",
      label: "Skills",
      icon: Code2,
    },
    {
      key: "blogPosts",
      label: "Blog Posts",
      icon: BookOpen,
    },
  ] as const;

  // ==========================================
  // LOGOUT
  // ==========================================

  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      setLoggingOut(false);
      alert("Logout failed. Please try again.");
      return;
    }

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#071A17] text-[#ECFDF5]">
      {/* ====================================== */}
      {/* DESKTOP SIDEBAR */}
      {/* ====================================== */}

      <aside className="group/sidebar fixed inset-y-0 left-0 z-40 hidden w-[76px] overflow-hidden border-r border-[#24443A] bg-[#0A211B] transition-[width] duration-300 ease-in-out hover:w-[260px] focus-within:w-[260px] lg:flex lg:flex-col">
        {/* BRAND */}

        <Link
          href="/admin"
          className="flex h-[82px] min-w-[260px] items-center gap-3 border-b border-[#24443A] px-[18px]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-[#071A17]">
            <Layers3 size={22} />
          </div>

          <div className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
            <h2 className="text-sm font-bold tracking-wider">
              MISBAH
              <span className="text-[#34D399]">.</span>
            </h2>

            <p className="text-[9px] tracking-[2px] text-[#78958A]">
              ADMIN STUDIO
            </p>
          </div>
        </Link>

        {/* NAVIGATION */}

        <div className="min-w-[260px] flex-1 overflow-y-auto px-3 py-7">
          <p className="mb-4 h-3 whitespace-nowrap px-3 text-[9px] font-bold tracking-[2px] text-[#668277] opacity-0 transition-opacity group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {navigation.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  title={item.label}
                  className={`flex h-11 items-center gap-4 rounded-xl px-[15px] transition ${
                    index === 0
                      ? "bg-[#10B981]/10 text-[#34D399]"
                      : "text-[#91AAA0] hover:bg-[#102923] hover:text-white"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />

                  <span className="whitespace-nowrap text-sm font-medium opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
                    {item.label}
                  </span>

                  {index === 0 && (
                    <span className="ml-auto mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399] opacity-0 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="my-7 h-px bg-[#24443A]" />

          <p className="mb-4 h-3 whitespace-nowrap px-3 text-[9px] font-bold tracking-[2px] text-[#668277] opacity-0 transition-opacity group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
            PREFERENCES
          </p>

          <nav className="space-y-1">
            {preferences.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  title={item.label}
                  className="flex h-11 items-center gap-4 rounded-xl px-[15px] text-[#91AAA0] transition hover:bg-[#102923] hover:text-white"
                >
                  <Icon size={20} className="shrink-0" />

                  <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* SIDEBAR BOTTOM */}

        <div className="min-w-[260px] border-t border-[#24443A] p-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit Website"
            className="flex h-11 items-center gap-4 rounded-xl px-[15px] text-[#91AAA0] transition hover:bg-[#102923] hover:text-[#34D399]"
          >
            <Globe size={20} className="shrink-0" />

            <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
              Visit Website
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Logout"
            className="mt-1 flex h-11 w-full items-center gap-4 rounded-xl px-[15px] text-[#F87171] transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={20} className="shrink-0" />

            <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100 group-focus-within/sidebar:opacity-100">
              {loggingOut ? "Signing out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>

      {/* ====================================== */}
      {/* MOBILE SIDEBAR DRAWER */}
      {/* ====================================== */}

      {mobileOpen && (
        <div
          id="mobile-admin-navigation"
          className="fixed inset-0 z-[100] lg:hidden"
        >
          {/* BACKDROP */}

          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={closeMobileMenu}
            className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm"
          />

          {/* DRAWER */}

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
            className="absolute inset-y-0 left-0 z-10 flex h-full w-[min(300px,85vw)] flex-col overflow-hidden border-r border-[#24443A] bg-[#0A211B] shadow-2xl"
          >
            {/* MOBILE BRAND */}

            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#24443A] px-5">
              <Link
                href="/admin"
                onClick={closeMobileMenu}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-[#071A17]">
                  <Layers3 size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold tracking-wider">
                    MISBAH
                    <span className="text-[#34D399]">.</span>
                  </p>

                  <p className="text-[9px] tracking-[2px] text-[#78958A]">
                    ADMIN STUDIO
                  </p>
                </div>
              </Link>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#24443A] bg-[#102923] text-[#34D399] transition hover:bg-[#10B981]/20"
              >
                <X size={22} />
              </button>
            </div>

            {/* MOBILE NAVIGATION */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6">
              <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-[#668277]">
                WORKSPACE
              </p>

              <nav className="space-y-1">
                {navigation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-medium transition ${
                        index === 0
                          ? "bg-[#10B981]/10 text-[#34D399]"
                          : "text-[#91AAA0] hover:bg-[#102923] hover:text-white"
                      }`}
                    >
                      <Icon size={20} className="shrink-0" />

                      <span>{item.label}</span>

                      {index === 0 && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="my-6 h-px bg-[#24443A]" />

              <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-[#668277]">
                PREFERENCES
              </p>

              <nav className="space-y-1">
                {preferences.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm text-[#91AAA0] transition hover:bg-[#102923] hover:text-white"
                    >
                      <Icon size={20} className="shrink-0" />

                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* MOBILE SIDEBAR BOTTOM */}

            <div className="shrink-0 space-y-1 border-t border-[#24443A] bg-[#0A211B] p-4 pb-[max(16px,env(safe-area-inset-bottom))]">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm text-[#91AAA0] transition hover:bg-[#102923] hover:text-[#34D399]"
              >
                <Globe size={20} className="shrink-0" />

                <span>Visit Website</span>

                <ArrowUpRight size={15} className="ml-auto" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-sm text-[#F87171] transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut size={20} className="shrink-0" />

                <span>{loggingOut ? "Signing out..." : "Logout"}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ====================================== */}
      {/* MAIN CONTENT */}
      {/* ====================================== */}

      <div className="min-w-0 lg:ml-[76px]">
        {/* TOPBAR */}

        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-[#24443A] bg-[#071A17]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-9">
          {/* TOPBAR LEFT */}

          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            {/* HAMBURGER BUTTON */}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-admin-navigation" : undefined}
              className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/30 bg-[#102923] text-[#34D399] shadow-sm transition hover:border-[#34D399] hover:bg-[#10B981]/20 active:scale-95 lg:hidden"
            >
              <Menu size={24} strokeWidth={2.2} />
            </button>

            {/* TOPBAR TITLE */}

            <div className="min-w-0">
              <p className="truncate text-[9px] text-[#78958A] sm:text-[10px]">
                WORKSPACE / ADMIN
              </p>

              <h1 className="truncate text-xs font-semibold sm:text-base">
                Dashboard Overview
              </h1>
            </div>
          </div>

          {/* TOPBAR RIGHT */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            {/* DESKTOP SEARCH */}

            <label className="hidden h-10 w-48 items-center gap-2 rounded-xl border border-[#24443A] bg-[#102923] px-3 md:flex lg:w-56">
              <Search size={16} className="shrink-0 text-[#78958A]" />

              <input
                type="search"
                aria-label="Search dashboard sections"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search sections..."
                className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[#668277]"
              />
            </label>

            {/* WEBSITE LINK */}

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title="View Website"
              className="hidden h-10 items-center gap-2 rounded-xl border border-[#24443A] px-3 text-xs text-[#A7BDB5] transition hover:border-[#10B981] hover:text-[#34D399] sm:flex"
            >
              <Globe size={15} />
              Website
              <ArrowUpRight size={14} />
            </Link>

            {/* ADMIN PROFILE */}

            <div className="flex items-center gap-2 border-l border-[#24443A] pl-2 sm:pl-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#34D399]/30 bg-[#10B981]/15 text-sm font-bold text-[#34D399]">
                {initial}
              </div>

              <div className="hidden max-w-[150px] xl:block">
                <p className="text-xs font-semibold">Administrator</p>

                <p className="truncate text-[10px] text-[#78958A]">
                  {userEmail}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}

        <div className="mx-auto max-w-[1500px] space-y-9 px-4 py-7 sm:px-6 lg:px-9 lg:py-10">
          {/* ================================== */}
          {/* WELCOME */}
          {/* ================================== */}

          <section
            id="overview"
            className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-[#245342] bg-gradient-to-br from-[#153F30] via-[#0D3025] to-[#0A211B] p-6 sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#10B981]/15 blur-[90px]" />

            <div className="relative z-10 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#34D399]/20 bg-[#10B981]/10 px-3 py-1.5 text-[10px] font-bold tracking-[1.5px] text-[#6EE7B7]">
                <Sparkles size={13} />
                YOUR PERSONAL WORKSPACE
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Welcome back,
                <br />
                <span className="text-[#34D399]">Administrator.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#B2C9BF]">
                Manage your portfolio, organize your content and keep your
                digital presence up to date — all from one place.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#management"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
                >
                  Explore Workspace
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#47705E] bg-white/5 px-5 py-3 text-sm font-semibold text-[#ECFDF5] transition hover:bg-white/10"
                >
                  Preview Portfolio
                  <ExternalLink size={15} />
                </Link>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-[-35px] right-8 hidden text-[#ECFDF5]/5 lg:block">
              <Layers3 size={240} strokeWidth={0.8} />
            </div>
          </section>

          {/* ================================== */}
          {/* STATISTICS */}
          {/* ================================== */}

          <section>
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                  OVERVIEW
                </p>

                <h2 className="text-xl font-bold sm:text-2xl">
                  Workspace Statistics
                </h2>
              </div>

              <span className="hidden text-xs text-[#78958A] sm:block">
                Live database statistics
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                const value = liveStats[stat.key];

                return (
                  <div
                    key={stat.key}
                    className="group min-w-0 rounded-2xl border border-[#24443A] bg-[#102923] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 sm:p-5"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#34D399] transition group-hover:bg-[#10B981]/20">
                        <Icon size={20} />
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="text-[#668277] transition group-hover:text-[#34D399]"
                      />
                    </div>

                    <p className="text-xs font-medium text-[#A7BDB5] sm:text-sm">
                      {stat.label}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight">
                      {value === null ? "—" : value}
                    </h3>

                    <p className="mt-2 text-[10px] text-[#78958A]">
                      {value === null
                        ? "Database not configured"
                        : "Total records"}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================================== */}
          {/* MANAGEMENT MODULES */}
          {/* ================================== */}

          <section id="management" className="scroll-mt-24">
            <div className="mb-5">
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                CONTENT MANAGEMENT
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Manage Your Portfolio
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                Organize every part of your professional online presence.
              </p>
            </div>

            {/* MOBILE SEARCH */}

            <label className="mb-5 flex h-12 items-center gap-3 rounded-xl border border-[#24443A] bg-[#102923] px-4 md:hidden">
              <Search size={18} className="shrink-0 text-[#78958A]" />

              <input
                type="search"
                aria-label="Search dashboard sections on mobile"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search dashboard sections..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#668277]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-[#78958A] hover:text-[#34D399]"
                >
                  <X size={19} />
                </button>
              )}
            </label>

            {search && (
              <p className="mb-4 text-xs text-[#91AAA0]">
                Showing {filteredModules.length} matching sections.
              </p>
            )}

            {/* MODULE CARDS */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredModules.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    className="group block rounded-2xl border border-[#24443A] bg-[#0D251E] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 hover:bg-[#102923] focus-visible:outline-2 focus-visible:outline-[#34D399] sm:p-6"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10 text-[#34D399] transition group-hover:bg-[#10B981]/20">
                        <Icon size={23} />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-[#466B5B]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-base font-bold">{item.title}</h3>

                    <p className="mt-2 min-h-10 text-xs leading-6 text-[#91AAA0]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#24443A] pt-4">
                      <span className="text-xs font-semibold text-[#34D399]">
                        Configure module
                      </span>

                      <ChevronRight
                        size={18}
                        className="text-[#668277] transition group-hover:translate-x-1 group-hover:text-[#34D399]"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* EMPTY SEARCH */}

            {filteredModules.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#315344] p-10 text-center">
                <Search className="mx-auto mb-3 text-[#78958A]" size={25} />

                <p className="text-sm font-semibold">No sections found</p>

                <p className="mt-2 text-xs text-[#78958A]">
                  Try searching with another keyword.
                </p>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 rounded-lg border border-[#24443A] px-4 py-2 text-xs text-[#34D399] transition hover:bg-[#102923]"
                >
                  Clear search
                </button>
              </div>
            )}
          </section>

          {/* ================================== */}
          {/* PROJECTS MANAGEMENT */}
          {/* ================================== */}

          <section id="projects" className="scroll-mt-24 space-y-5">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                PORTFOLIO CONTENT
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Projects Management
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                Manage, publish and organize your portfolio projects.
              </p>
            </div>

            <ProjectsManager />
          </section>

          {/* ================================== */}
          {/* MESSAGES MANAGEMENT */}
          {/* ================================== */}

          <section id="messages" className="scroll-mt-24 space-y-5">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                COMMUNICATION
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Messages Management
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                View, organize and respond to messages from your visitors.
              </p>
            </div>

            <MessagesManager />
          </section>

          {/* ================================== */}
          {/* SKILLS MANAGEMENT */}
          {/* ================================== */}

          <section id="skills" className="scroll-mt-24 space-y-5">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                TECHNICAL EXPERTISE
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Skills Management
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                Manage your technical skills, technologies and expertise.
              </p>
            </div>

            <SkillsManager />
          </section>

          {/* ================================== */}
          {/* SERVICES MANAGEMENT */}
          {/* ================================== */}

          <section id="services" className="scroll-mt-24 space-y-5">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                WHAT I OFFER
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Services Management
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                Manage your portfolio services in English and Bangla.
              </p>
            </div>

            <ServicesManager />
          </section>

          {/* ================================== */}
          {/* BLOG MANAGEMENT */}
          {/* ================================== */}

          <section id="blog" className="scroll-mt-24 space-y-5">
            <BlogManager />
          </section>

          {/* ================================== */}
          {/* PROFILE MANAGEMENT */}
          {/* ================================== */}

          <section id="profile" className="scroll-mt-24 space-y-5">
            <div>
              <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                PERSONAL INFORMATION
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">
                Profile Management
              </h2>

              <p className="mt-2 text-sm text-[#91AAA0]">
                Manage your personal information, profile photo and social
                links.
              </p>
            </div>

            <ProfileManager />
          </section>

          {/* ================================== */}
          {/* BOTTOM PANELS */}
          {/* ================================== */}

          <section className="grid gap-5 xl:grid-cols-2">
            {/* RECENT ACTIVITY */}

            <div className="rounded-2xl border border-[#24443A] bg-[#102923] p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                    ACTIVITY
                  </p>

                  <h2 className="text-lg font-bold">Recent Activity</h2>
                </div>

                <Activity size={21} className="text-[#34D399]" />
              </div>

              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#315344] bg-[#0B211B]/60 px-5 py-9 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/10 text-[#34D399]">
                  <Clock3 size={22} />
                </div>

                <h3 className="text-sm font-semibold">Nothing here yet</h3>

                <p className="mt-2 max-w-xs text-xs leading-6 text-[#78958A]">
                  Your content updates and activities will appear here after we
                  connect the management modules.
                </p>
              </div>
            </div>

            {/* QUICK ACTIONS */}

            <div className="rounded-2xl border border-[#24443A] bg-[#102923] p-5 sm:p-6">
              <div className="mb-6">
                <p className="mb-1 text-[10px] font-bold tracking-[2px] text-[#34D399]">
                  QUICK ACCESS
                </p>

                <h2 className="text-lg font-bold">Quick Actions</h2>

                <p className="mt-2 text-xs text-[#91AAA0]">
                  Shortcuts to your workspace sections.
                </p>
              </div>

              <div className="space-y-3">
                {quickActions.map((action) => {
                  const Icon = action.icon;

                  return (
                    <Link
                      key={action.title}
                      href={action.href}
                      className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-[#24443A] bg-[#0B211B] p-4 transition hover:border-[#10B981]/50 hover:bg-[#123329]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#34D399]">
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold">
                            {action.title}
                          </p>

                          <p className="mt-1 text-[10px] text-[#78958A]">
                            {action.desc}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-[#78958A]"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ================================== */}
          {/* FOOTER */}
          {/* ================================== */}

          <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#24443A] py-6 text-center sm:flex-row">
            <p className="text-xs text-[#668277]">
              © 2026 Misbah Studio. All rights reserved.
            </p>

            <p className="text-xs text-[#668277]">
              Designed for your digital workspace.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
