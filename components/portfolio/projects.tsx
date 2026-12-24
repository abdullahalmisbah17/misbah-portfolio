/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
  X,
  Github,
  ExternalLink,
  Code2,
  Layers3,
  ChevronRight,
} from "lucide-react";

import { useLanguage } from "./language-provider";
import ProjectPreview from "./project-preview";
import { createClient } from "@/lib/supabase/client";

/* =========================================
   TYPES
========================================= */

type Language = "en" | "bn";

type BilingualText = {
  en: string;
  bn: string;
};

type BilingualFeatures = {
  en: string[];
  bn: string[];
};

type CategoryFilter = "All" | "Frontend" | "Full Stack";

type Project = {
  id: string;
  image: string;
  title: BilingualText;
  category: "Frontend" | "Full Stack";
  description: BilingualText;
  technologies: string[];
  features: BilingualFeatures;
  githubUrl: string;
  liveUrl: string;
  demo: boolean;
  featured: boolean;
  sortOrder: number;
};

type DatabaseProject = {
  id: string;
  image: string | null;
  title: unknown;
  category: string;
  description: unknown;
  technologies: string[] | null;
  features: unknown;
  github_url: string | null;
  live_url: string | null;
  demo: boolean | null;
  featured: boolean | null;
  sort_order: number | null;
};

/* =========================================
   HELPER FUNCTIONS
========================================= */

function normalizeText(value: unknown): BilingualText {
  if (typeof value === "string") {
    return {
      en: value,
      bn: value,
    };
  }

  if (value && typeof value === "object") {
    const item = value as Record<string, unknown>;

    return {
      en:
        typeof item.en === "string"
          ? item.en
          : typeof item.bn === "string"
            ? item.bn
            : "",
      bn:
        typeof item.bn === "string"
          ? item.bn
          : typeof item.en === "string"
            ? item.en
            : "",
    };
  }

  return {
    en: "",
    bn: "",
  };
}

function normalizeFeatures(value: unknown): BilingualFeatures {
  if (Array.isArray(value)) {
    const features = value.filter(
      (item): item is string => typeof item === "string",
    );

    return {
      en: features,
      bn: features,
    };
  }

  if (value && typeof value === "object") {
    const item = value as Record<string, unknown>;

    return {
      en: Array.isArray(item.en)
        ? item.en.filter(
            (feature): feature is string => typeof feature === "string",
          )
        : [],
      bn: Array.isArray(item.bn)
        ? item.bn.filter(
            (feature): feature is string => typeof feature === "string",
          )
        : [],
    };
  }

  return {
    en: [],
    bn: [],
  };
}

function mapDatabaseProject(row: DatabaseProject): Project {
  return {
    id: row.id,
    image: row.image ?? "",
    title: normalizeText(row.title),
    category: row.category === "Full Stack" ? "Full Stack" : "Frontend",
    description: normalizeText(row.description),
    technologies: Array.isArray(row.technologies)
      ? row.technologies.filter(
          (item): item is string => typeof item === "string",
        )
      : [],
    features: normalizeFeatures(row.features),
    githubUrl: row.github_url ?? "",
    liveUrl: row.live_url ?? "",
    demo: Boolean(row.demo),
    featured: Boolean(row.featured),
    sortOrder: row.sort_order ?? 0,
  };
}

/* =========================================
   PROJECTS COMPONENT
========================================= */

export default function Projects() {
  const { language } = useLanguage();

  const currentLanguage: Language = language === "bn" ? "bn" : "en";

  const isBangla = currentLanguage === "bn";

  const supabase = useMemo(() => createClient(), []);

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  /* =========================================
     FETCH PROJECTS
  ========================================= */

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("projects")
        .select(
          `
            id,
            image,
            title,
            category,
            description,
            technologies,
            features,
            github_url,
            live_url,
            demo,
            featured,
            sort_order
          `,
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      const formattedProjects = (data ?? []).map((row) =>
        mapDatabaseProject(row as DatabaseProject),
      );

      setProjects(formattedProjects);
    } catch (err) {
      setError(
        isBangla
          ? "প্রজেক্ট লোড করা যায়নি। আবার চেষ্টা করুন।"
          : "Unable to load projects. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [supabase, isBangla]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  /* =========================================
     FILTER PROJECTS
  ========================================= */

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  const categories: {
    value: CategoryFilter;
    label: string;
  }[] = [
    {
      value: "All",
      label: isBangla ? "সব প্রজেক্ট" : "All Projects",
    },
    {
      value: "Frontend",
      label: "Frontend",
    },
    {
      value: "Full Stack",
      label: "Full Stack",
    },
  ];

  /* =========================================
     MODAL CONTROLS
  ========================================= */

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  /* =========================================
     TEXT CONTENT
  ========================================= */

  const sectionTitle = isBangla ? "আমার প্রজেক্ট" : "My Projects";

  const sectionDescription = isBangla
    ? "আমার তৈরি করা কিছু বাস্তব প্রজেক্ট। প্রতিটি প্রজেক্টে নতুন কিছু শেখা এবং বাস্তব সমস্যার সমাধানের চেষ্টা করেছি।"
    : "A collection of projects I've built, combining thoughtful design, modern technologies, and real-world problem solving.";

  const viewProjectText = isBangla ? "প্রজেক্ট দেখুন" : "View Project";

  const technologiesText = isBangla ? "ব্যবহৃত প্রযুক্তি" : "Technologies Used";

  const featuresText = isBangla ? "প্রধান ফিচারসমূহ" : "Key Features";

  const githubText = isBangla ? "GitHub দেখুন" : "View GitHub";

  const liveDemoText = isBangla ? "Live Demo দেখুন" : "Live Demo";

  /* =========================================
     MAIN SECTION
  ========================================= */

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-28">
      {/* Background Glow */}

      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-emerald-500/[0.045] blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =====================================
            SECTION HEADING - CENTER
        ===================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-center text-center sm:mb-16"
        >
          <p className="mb-4 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-emerald-400 sm:text-sm">
            <span className="h-px w-8 bg-emerald-400" />

            {isBangla ? "আমার কাজ" : "SELECTED WORK"}

            <span className="h-px w-8 bg-emerald-400" />
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {sectionTitle}
            <span className="text-emerald-400">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            {sectionDescription}
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-zinc-500">
            <span className="text-2xl font-semibold text-emerald-400">
              {String(projects.length).padStart(2, "0")}
            </span>

            <span>{isBangla ? "টি প্রজেক্ট" : "Projects"}</span>
          </div>
        </motion.div>

        {/* =====================================
            CATEGORY FILTER - CENTER
        ===================================== */}

        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((category) => {
            const isActive = activeCategory === category.value;

            return (
              <button
                key={category.value}
                type="button"
                onClick={() => setActiveCategory(category.value)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-emerald-400 bg-emerald-400 text-[#07110c]"
                    : "border-white/10 bg-white/[0.025] text-zinc-400 hover:border-emerald-400/40 hover:text-emerald-300"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* =====================================
            LOADING STATE
        ===================================== */}

        {loading && (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[16/10] rounded-xl bg-white/[0.06]" />

                <div className="mt-5 h-3 w-24 rounded bg-white/[0.07]" />

                <div className="mt-4 h-6 w-3/4 rounded bg-white/[0.07]" />

                <div className="mt-3 h-4 w-full rounded bg-white/[0.05]" />

                <div className="mt-2 h-4 w-2/3 rounded bg-white/[0.05]" />
              </div>
            ))}
          </div>
        )}

        {/* =====================================
            ERROR STATE 
        ===================================== */}

        {!loading && error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] px-6 py-12 text-center">
            <p className="text-sm text-red-300">{error}</p>

            <button
              type="button"
              onClick={fetchProjects}
              className="mt-5 rounded-full border border-red-400/30 px-5 py-2 text-sm text-red-200 transition hover:bg-red-400/10"
            >
              {isBangla ? "আবার চেষ্টা করুন" : "Try Again"}
            </button>
          </div>
        )}

        {/* =====================================
            EMPTY STATE
        ===================================== */}

        {!loading && !error && filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <Layers3 className="mx-auto mb-4 h-9 w-9 text-zinc-600" />

            <h3 className="text-lg font-semibold text-white">
              {isBangla ? "কোনো প্রজেক্ট পাওয়া যায়নি" : "No Projects Found"}
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              {isBangla
                ? "এই ক্যাটাগরিতে এখনো কোনো প্রজেক্ট প্রকাশ করা হয়নি।"
                : "There are no published projects in this category yet."}
            </p>
          </div>
        )}

        {/* =====================================
            PROJECT GRID
        ===================================== */}

        {!loading && !error && filteredProjects.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    layout: { duration: 0.3 },
                  }}
                  className="group min-w-0"
                >
                  {/* Project Image */}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${viewProjectText}: ${project.title[currentLanguage]}`}
                    className="block w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#101813] text-left outline-none transition duration-500 hover:border-emerald-400/40 hover:shadow-[0_15px_50px_rgba(16,185,129,0.09)] focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ProjectPreview
                      src={project.image}
                      alt={project.title[currentLanguage]}
                    />
                  </button>

                  {/* Project Information */}

                  <div className="pt-5">
                    {/* Category */}

                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-400">
                      {project.category}
                    </p>

                    {/* Title */}

                    <h3 className="text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-300 sm:text-2xl">
                      {project.title[currentLanguage]}
                    </h3>

                    {/* Description */}

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-400">
                      {project.description[currentLanguage]}
                    </p>

                    {/* Technologies */}

                    {project.technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-x-2.5 gap-y-2">
                        {project.technologies.slice(0, 4).map((technology) => (
                          <span
                            key={technology}
                            className="text-xs font-medium text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300"
                          >
                            {technology}
                          </span>
                        ))}

                        {project.technologies.length > 4 && (
                          <span className="text-xs text-emerald-400">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    {/* View Project - Text Only */}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-6 border-b border-emerald-400/40 pb-1.5 text-sm font-medium text-emerald-300 transition-colors duration-300 hover:border-emerald-300 hover:text-emerald-200"
                    >
                      {viewProjectText}
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* =====================================
            BOTTOM NOTE
        ===================================== */}

        {!loading && !error && projects.length > 0 && (
          <div className="mt-20 flex flex-col items-center justify-center gap-3 border-t border-white/[0.07] pt-8 text-center">
            <Code2 className="h-5 w-5 text-emerald-400" />

            <p className="max-w-lg text-sm leading-7 text-zinc-500">
              {isBangla
                ? "প্রতিটি প্রজেক্ট আমার শেখার ও উন্নতির যাত্রার একটি অংশ।"
                : "Every project represents a step in my journey of learning and building."}
            </p>
          </div>
        )}
      </div>

      {/* =====================================
          PROJECT DETAILS MODAL
      ===================================== */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              transition={{ duration: 0.3 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title[currentLanguage]}
              className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c110e] shadow-2xl"
            >
              {/* Close Button */}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Image */}

              <div className="relative overflow-hidden border-b border-white/10">
                <ProjectPreview
                  src={selectedProject.image}
                  alt={selectedProject.title[currentLanguage]}
                />
              </div>

              {/* Modal Content */}

              <div className="max-h-[55vh] overflow-y-auto p-6 sm:p-8">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
                  {selectedProject.category}
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {selectedProject.title[currentLanguage]}
                </h2>

                <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
                  {selectedProject.description[currentLanguage]}
                </p>

                {/* Features */}

                {selectedProject.features[currentLanguage].length > 0 && (
                  <div className="mt-8">
                    <h3 className="mb-4 text-base font-semibold text-white">
                      {featuresText}
                    </h3>

                    <ul className="grid gap-3 sm:grid-cols-2">
                      {selectedProject.features[currentLanguage].map(
                        (feature, index) => (
                          <li
                            key={`${index}-${feature}`}
                            className="flex items-start gap-3 text-sm leading-6 text-zinc-400"
                          >
                            <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />

                            {feature}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}

                {/* Technologies */}

                {selectedProject.technologies.length > 0 && (
                  <div className="mt-8">
                    <h3 className="mb-4 text-base font-semibold text-white">
                      {technologiesText}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2 text-xs font-medium text-zinc-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}

                <div className="mt-9 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                    >
                      <Github className="h-4 w-4" />

                      {githubText}
                    </a>
                  )}

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#07110c] transition hover:bg-emerald-300"
                    >
                      {liveDemoText}

                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
