/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { ArrowUpRight, MapPin, Sparkles, Code2 } from "lucide-react";

import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

import { personalInfo } from "@/lib/site-data";
import { useLanguage } from "./language-provider";
import { createClient } from "@/lib/supabase/client";

// ============================================
// PROFILE TYPE
// ============================================

type Profile = {
  id?: string;
  full_name: string | null;
  professional_title: string | null;
  typing_titles: string[] | null;
  profile_image: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  short_bio: string | null;
  about: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  whatsapp_url: string | null;
  resume_url: string | null;
  is_published?: boolean;
};

// ============================================
// LANGUAGE CONTENT
// ============================================

const content = {
  en: {
    availability: "AVAILABLE FOR FREELANCE WORK",
    greeting: "Hello, I'm",
    firstName: "Abdullah Al",
    lastName: "Misbah",
    roles: [
      "Full Stack Web Developer",
      "Next.js Developer",
      "React Developer",
      "WordPress Developer",
    ],
    description:
      "I build modern, responsive, and user-friendly web applications using modern technologies. I enjoy turning ideas into meaningful digital experiences.",
    projects: "View My Projects",
    contact: "Contact Me",
    location: "Based in Dhaka, Bangladesh",
    follow: "Follow me",
    profileLabel: "DEVELOPER PROFILE",
    codeLabel: "Building digital experiences",
  },

  bn: {
    availability: "ফ্রিল্যান্স কাজের জন্য উপলব্ধ",
    greeting: "আসসালামু আলাইকুম, আমি",
    firstName: "আব্দুল্লাহ আল",
    lastName: "মিসবাহ",
    roles: [
      "ফুল স্ট্যাক ওয়েব ডেভেলপার",
      "নেক্সট জেএস ডেভেলপার",
      "রিঅ্যাক্ট ডেভেলপার",
      "ওয়ার্ডপ্রেস ডেভেলপার",
    ],
    description:
      "আমি আধুনিক প্রযুক্তি ব্যবহার করে সুন্দর, রেসপনসিভ এবং ব্যবহারবান্ধব ওয়েব অ্যাপ্লিকেশন তৈরি করি। নতুন আইডিয়াকে বাস্তব ডিজিটাল অভিজ্ঞতায় রূপ দিতে ভালোবাসি।",
    projects: "আমার প্রজেক্ট দেখুন",
    contact: "যোগাযোগ করুন",
    location: "ঢাকা, বাংলাদেশ",
    follow: "আমার সাথে যুক্ত হোন",
    profileLabel: "ডেভেলপার প্রোফাইল",
    codeLabel: "ডিজিটাল অভিজ্ঞতা তৈরি করছি",
  },
};

// ============================================
// HERO COMPONENT
// ============================================

export default function Hero() {
  const { language } = useLanguage();

  const currentLanguage = language === "bn" ? "bn" : "en";

  const t = content[currentLanguage];

  // ============================================
  // SUPABASE PROFILE STATE
  // ============================================

  const [profile, setProfile] = useState<Profile | null>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    let mounted = true;

    // Fetch profile from Supabase
    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error("HERO PROFILE ERROR:", error);
        return;
      }

      if (mounted && data) {
        setProfile({
          ...data,
          full_name: data.full_name ?? "Abdullah Al Misbah",
          professional_title:
            data.professional_title ?? "Full Stack Web Developer",
          typing_titles: Array.isArray(data.typing_titles)
            ? data.typing_titles
            : [],
          profile_image: data.profile_image ?? "",
          email: data.email ?? "",
          phone: data.phone ?? "",
          location: data.location ?? "Chittagong, Bangladesh",
          short_bio: data.short_bio ?? "",
          about: data.about ?? "",
          github_url: data.github_url ?? "",
          linkedin_url: data.linkedin_url ?? "",
          portfolio_url: data.portfolio_url ?? "",
          whatsapp_url: data.whatsapp_url ?? "",
          resume_url: data.resume_url ?? "",
        });
      }
    };

    // Initial profile fetch
    fetchProfile();

    // Subscribe to profile database changes
    const channel = supabase
      .channel("public-profile-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profiles",
        },
        () => {
          console.log("Profile updated! Fetching latest data...");
          fetchProfile();
        },
      )
      .subscribe((status) => {
        console.log("PROFILE REALTIME STATUS:", status);
      });

    // Cleanup
    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // ============================================
  // DYNAMIC NAME
  // ============================================

  const nameParts = (profile?.full_name || "Abdullah Al Misbah")
    .trim()
    .split(/\s+/);

  const dynamicFirstName =
    nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : nameParts[0];

  const dynamicLastName =
    nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  // ============================================
  // DYNAMIC DEVELOPER ROLES
  // ============================================

  const roles = useMemo(() => {
    // Bangla language
    if (currentLanguage === "bn") {
      return t.roles;
    }

    // Database typing titles
    const databaseRoles = profile?.typing_titles?.filter(
      (role) => typeof role === "string" && role.trim() !== "",
    );

    if (databaseRoles && databaseRoles.length > 0) {
      return databaseRoles;
    }

    // Fallback roles
    const title = profile?.professional_title?.trim();

    if (!title) {
      return t.roles;
    }

    return [title, ...t.roles.filter((role) => role !== title)];
  }, [
    profile?.typing_titles,
    profile?.professional_title,
    currentLanguage,
    t.roles,
  ]);

  // ============================================
  // DYNAMIC SOCIAL LINKS
  // ============================================

  const socialLinks = [
    {
      name: "WhatsApp",
      href: profile?.whatsapp_url || "https://wa.me/8801607578220",
      icon: SiWhatsapp,
    },
    {
      name: "GitHub",
      href: profile?.github_url || personalInfo.github,
      icon: SiGithub,
    },
    {
      name: "LinkedIn",
      href: profile?.linkedin_url || personalInfo.linkedin,
      icon: FaLinkedin,
    },
  ];

  // ============================================
  // TYPING ANIMATION
  // ============================================

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let timeout: ReturnType<typeof setTimeout>;

    if (!currentRole) return;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);

      setRoleIndex((previous) => (previous + 1) % roles.length);
    } else {
      const speed = isDeleting ? 45 : 90;

      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1),
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles]);
  // ============================================
  // RESET ANIMATION WHEN LANGUAGE OR ROLE CHANGES
  // ============================================

  const typingTitlesKey = (profile?.typing_titles ?? []).join("|");

  useEffect(() => {
    setRoleIndex(0);
    setDisplayText("");
    setIsDeleting(false);
  }, [currentLanguage, profile?.professional_title, typingTitlesKey]);
  // ============================================
  // HERO UI
  // ============================================

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#071A17] pt-28"
    >
      {/* Background Grid */}
      <div className="grid-background pointer-events-none absolute inset-0 opacity-50" />

      {/* Background Glows */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#10B981]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#34D399]/10 blur-[140px]" />

      <div className="site-container relative z-10 grid w-full items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* ================================== */}
        {/* LEFT CONTENT */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Availability */}
          <div className="mb-8 inline-flex items-center gap-3 border border-[#24443A] bg-[#102923]/80 px-4 py-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </span>

            <span className="text-[10px] font-semibold tracking-[1.5px] text-[#34D399] sm:text-xs">
              {t.availability}
            </span>
          </div>

          {/* Greeting */}
          <p className="mb-4 text-lg font-medium text-[#A7BDB5]">
            {t.greeting}
          </p>

          {/* Name */}
          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-[#ECFDF5] sm:text-6xl lg:text-7xl">
            {currentLanguage === "en" ? dynamicFirstName : t.firstName}

            <br />

            <span className="gradient-text">
              {currentLanguage === "en" ? dynamicLastName : t.lastName}

              <span className="text-[#34D399]">.</span>
            </span>
          </h1>

          {/* Developer Role */}
          <div className="mt-7 flex min-h-[42px] items-center text-lg font-semibold text-[#34D399] sm:text-2xl">
            <Code2 size={21} className="mr-3 shrink-0 text-[#10B981]" />

            <span className="inline-block whitespace-pre-wrap">
              {displayText}
            </span>

            {/* Typing Cursor */}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
              }}
              className="ml-1 inline-block h-6 w-[2px] bg-[#34D399]"
            />
          </div>

          {/* Description */}
          <p className="mt-7 max-w-xl text-sm leading-8 text-[#A7BDB5] sm:text-base">
            {currentLanguage === "en"
              ? profile?.short_bio || t.description
              : t.description}
          </p>

          {/* Location */}
          <div className="mt-6 flex items-center gap-2 text-sm text-[#A7BDB5]">
            <MapPin size={17} className="text-[#10B981]" />

            <span>
              {currentLanguage === "en"
                ? profile?.location || t.location
                : t.location}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-[#10B981] px-7 py-4 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-1 hover:bg-[#34D399] hover:shadow-[0_12px_35px_rgba(16,185,129,0.22)]"
            >
              {t.projects}

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 border border-[#24443A] bg-[#102923]/70 px-7 py-4 text-sm font-semibold text-[#ECFDF5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981] hover:bg-[#10B981]/10 hover:text-[#34D399]"
            >
              {t.contact}
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="mr-1 text-xs font-medium tracking-wide text-[#A7BDB5]">
              {t.follow}
            </span>

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="group flex h-11 w-11 items-center justify-center border border-[#24443A] bg-[#102923]/80 text-[#A7BDB5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981] hover:bg-[#10B981]/10 hover:text-[#34D399]"
                >
                  <Icon
                    size={19}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* ================================== */}
        {/* RIGHT PROFILE AREA */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          {/* Profile Card */}
          <div className="relative mx-auto aspect-square w-full max-w-[440px]">
            {/* Outer Frame */}
            <div className="absolute inset-0 border border-[#24443A]" />

            {/* Inner Frame */}
            <div className="absolute inset-5 border border-dashed border-[#10B981]/30" />

            {/* Background Glow */}
            <div className="absolute inset-16 rounded-full bg-[#10B981]/10 blur-[70px]" />

            {/* Profile Image */}
            <div className="absolute inset-12 overflow-hidden border-[3px] border-[#10B981] bg-[#102923] shadow-[0_0_70px_rgba(16,185,129,0.18)] sm:inset-14">
              <Image
                src={profile?.profile_image || "/abdu.jpg"}
                alt={`${profile?.full_name || "Abdullah Al Misbah"} - Full Stack Web Developer`}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 75vw, 400px"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#071A17]/70 to-transparent" />
            </div>

            {/* Top Decorative Element */}
            <div className="absolute -right-3 top-14 h-5 w-5 bg-[#10B981] shadow-[0_0_25px_#10B981]" />

            {/* Bottom Decorative Element */}
            <div className="absolute bottom-16 -left-3 h-3 w-3 bg-[#34D399] shadow-[0_0_20px_#34D399]" />

            {/* Profile Label */}
            <div className="absolute -left-3 top-7 flex items-center gap-2 border border-[#24443A] bg-[#102923] px-3 py-2 shadow-xl sm:-left-8">
              <Sparkles size={15} className="text-[#34D399]" />

              <span className="text-[9px] font-semibold tracking-[1.5px] text-[#ECFDF5] sm:text-[10px]">
                {t.profileLabel}
              </span>
            </div>

            {/* Bottom Info Card */}
            <div className="absolute -bottom-5 right-0 flex items-center gap-3 border border-[#24443A] bg-[#102923] px-4 py-3 shadow-xl sm:-right-7">
              <div className="flex h-9 w-9 items-center justify-center bg-[#10B981]/10">
                <Code2 size={19} className="text-[#34D399]" />
              </div>

              <div>
                <p className="text-[9px] font-semibold tracking-[1.3px] text-[#34D399]">
                  FULL STACK
                </p>

                <p className="mt-1 text-xs text-[#ECFDF5]">{t.codeLabel}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
