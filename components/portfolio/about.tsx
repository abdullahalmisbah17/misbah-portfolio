"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Lightbulb,
  Layers3,
  MonitorSmartphone,
  ShoppingCart,
  Globe,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";

import { useLanguage } from "./language-provider";
import { createClient } from "@/lib/supabase/client";

// ============================================
// STATIC CONTENT / FALLBACK
// ============================================

const content = {
  en: {
    badge: "GET TO KNOW ME",
    title: "A Little About Me",
    heading: "Turning Ideas Into",
    highlight: "Digital Experiences.",
    description:
      "I'm a Full Stack Web Developer passionate about building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into practical digital solutions through clean code and thoughtful design.",
    secondDescription:
      "I work across frontend and backend technologies, focusing on creating smooth user experiences, reliable functionality, and maintainable applications. I'm always learning and improving my development skills.",
    button: "Let's Work Together",
    projectsButton: "Explore My Work",
    imageLabel: "FULL STACK WEB DEVELOPER",

    cards: [
      {
        title: "Frontend Development",
        description:
          "Building modern, responsive, and interactive user interfaces.",
        icon: Code2,
      },
      {
        title: "Backend Development",
        description:
          "Developing APIs, authentication systems, and database solutions.",
        icon: Database,
      },
      {
        title: "Problem Solving",
        description:
          "Finding practical and effective solutions to development challenges.",
        icon: Lightbulb,
      },
      {
        title: "Clean Architecture",
        description: "Writing organized, reusable, and maintainable code.",
        icon: Layers3,
      },
    ],

    approachTitle: "My Development Approach",
    approachDescription:
      "I believe great web applications are built with a balance of good design, clean code, performance, and a better user experience.",

    approachItems: [
      "Responsive and user-friendly design",
      "Clean and maintainable code",
      "Performance-focused development",
      "Continuous learning and improvement",
    ],
  },

  bn: {
    badge: "আমার সম্পর্কে জানুন",
    title: "আমার পরিচয়",
    heading: "আইডিয়াকে রূপ দিই",
    highlight: "ডিজিটাল অভিজ্ঞতায়।",
    description:
      "আমি একজন Full Stack Web Developer। আধুনিক, Responsive এবং User-friendly Web Application তৈরি করতে ভালোবাসি। Clean Code এবং সুন্দর Design-এর মাধ্যমে বিভিন্ন আইডিয়াকে বাস্তব Digital Solution-এ রূপ দিতে কাজ করি।",
    secondDescription:
      "Frontend এবং Backend উভয় দিকেই কাজ করি। আমার লক্ষ্য হলো সুন্দর User Experience, নির্ভরযোগ্য Functionality এবং সহজে Maintain করা যায় এমন Application তৈরি করা। পাশাপাশি প্রতিনিয়ত নতুন কিছু শিখছি এবং নিজের দক্ষতা উন্নত করছি।",
    button: "একসাথে কাজ করি",
    projectsButton: "আমার কাজ দেখুন",
    imageLabel: "FULL STACK WEB DEVELOPER",

    cards: [
      {
        title: "Frontend Development",
        description: "আধুনিক, Responsive এবং Interactive User Interface তৈরি।",
        icon: Code2,
      },
      {
        title: "Backend Development",
        description: "API, Authentication System এবং Database নিয়ে কাজ করা।",
        icon: Database,
      },
      {
        title: "Problem Solving",
        description:
          "Development-এর বিভিন্ন সমস্যার কার্যকর সমাধান খুঁজে বের করা।",
        icon: Lightbulb,
      },
      {
        title: "Clean Architecture",
        description: "পরিষ্কার, Reusable এবং Maintainable Code লেখা।",
        icon: Layers3,
      },
    ],

    approachTitle: "আমার Development Approach",
    approachDescription:
      "আমি বিশ্বাস করি একটি ভালো Web Application তৈরি করতে সুন্দর Design, Clean Code, Performance এবং User Experience-এর সমন্বয় প্রয়োজন।",

    approachItems: [
      "Responsive এবং User-friendly Design",
      "Clean এবং Maintainable Code",
      "Performance-focused Development",
      "প্রতিনিয়ত শেখা এবং দক্ষতা উন্নয়ন",
    ],
  },
};

// ============================================
// PROFILE TYPE
// ============================================

type AboutProfile = {
  full_name: string | null;
  professional_title: string | null;
  profile_image: string | null;

  about_description_en: string | null;
  about_description_bn: string | null;

  about_second_description_en: string | null;
  about_second_description_bn: string | null;
};

// ============================================
// ABOUT SERVICE TYPE
// ============================================

type AboutService = {
  id: string;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  icon: string;
  sort_order: number;
  is_published: boolean;
};

// ============================================
// ICON MAPPING
// ============================================

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Database,
  Lightbulb,
  Layers3,
  MonitorSmartphone,
  ShoppingCart,
  Globe,
  BriefcaseBusiness,
};

// ============================================
// ABOUT COMPONENT
// ============================================

export default function About() {
  const { language } = useLanguage();

  const data = content[language];

  const [profile, setProfile] = useState<AboutProfile | null>(null);

  const [services, setServices] = useState<AboutService[]>([]);

  // ============================================
  // FETCH PROFILE FROM SUPABASE
  // ============================================

  useEffect(() => {
    const supabase = createClient();

    let isActive = true;

    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(
          `
            full_name,
            professional_title,
            profile_image,
            about_description_en,
            about_description_bn,
            about_second_description_en,
            about_second_description_bn
          `,
        )
        .eq("is_published", true)
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error("ABOUT PROFILE FETCH ERROR:", error);
        return;
      }

      if (isActive && data) {
        setProfile(data as AboutProfile);
      }
    };

    fetchProfile();

    // REALTIME PROFILE UPDATES

    const channel = supabase
      .channel("about-profile-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profiles",
        },
        () => {
          fetchProfile();
        },
      )
      .subscribe();

    return () => {
      isActive = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // ============================================
  // FETCH ABOUT SERVICES FROM SUPABASE
  // ============================================

  useEffect(() => {
    const supabase = createClient();

    let isActive = true;

    const fetchServices = async () => {
      const { data, error } = await supabase
        .from("about_services")
        .select(
          `
            id,
            title_en,
            title_bn,
            description_en,
            description_bn,
            icon,
            sort_order,
            is_published
          `,
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) {
        console.error("ABOUT SERVICES FETCH ERROR:", error);
        return;
      }

      if (isActive && data) {
        setServices(data as AboutService[]);
      }
    };

    fetchServices();

    // REALTIME ABOUT SERVICES UPDATES

    const channel = supabase
      .channel("about-services-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "about_services",
        },
        () => {
          fetchServices();
        },
      )
      .subscribe();

    return () => {
      isActive = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // ============================================
  // DYNAMIC PROFILE INFORMATION
  // ============================================

  const profileName = profile?.full_name?.trim() || "Abdullah Al Misbah";

  const professionalTitle =
    profile?.professional_title?.trim() || "Full Stack Web Developer";

  // ============================================
  // DYNAMIC ABOUT CONTENT
  // ============================================

  const aboutDescription =
    (language === "en"
      ? profile?.about_description_en
      : profile?.about_description_bn
    )?.trim() || data.description;

  const aboutSecondDescription =
    (language === "en"
      ? profile?.about_second_description_en
      : profile?.about_second_description_bn
    )?.trim() || data.secondDescription;

  // ============================================
  // DYNAMIC ABOUT SERVICES
  // ============================================

  const displayCards =
    services.length > 0
      ? services.map((service) => ({
          id: service.id,
          title:
            (language === "en" ? service.title_en : service.title_bn)?.trim() ||
            service.title_en,
          description:
            (language === "en"
              ? service.description_en
              : service.description_bn
            )?.trim() || service.description_en,
          icon: iconMap[service.icon] || Code2,
        }))
      : data.cards.map((card, index) => ({
          id: `fallback-${index}`,
          title: card.title,
          description: card.description,
          icon: card.icon,
        }));

  // ============================================
  // ABOUT PROFILE IMAGE
  // ============================================

  const profileImage = "/about-developer.png";

  const profileImageAlt = profile?.full_name
    ? `${profile.full_name} - ${data.imageLabel}`
    : "Misbah in a web development workspace";

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#071A17] py-24 sm:py-28"
    >
      {/* Background Glow */}

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#10B981]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#10B981]/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================================== */}
        {/* SECTION HEADING */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#10B981]/20 bg-[#102923] px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#34D399]">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            {data.badge}
          </span>

          <h2 className="text-3xl font-bold text-[#ECFDF5] sm:text-4xl md:text-5xl">
            {data.title}
            <span className="text-[#10B981]">.</span>
          </h2>
        </motion.div>

        {/* ================================== */}
        {/* MAIN ABOUT CONTENT */}
        {/* ================================== */}

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* PROFILE IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-[#10B981]/20" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.7rem] border border-[#24443A] bg-[#102923]">
              <Image
                src={profileImage}
                alt={profileImageAlt}
                width={1344}
                height={1024}
                unoptimized
                className="h-full w-full object-contain object-center"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A17] via-[#071A17]/70 to-transparent p-6 pt-20">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#102923]/90 px-4 py-2 text-xs font-semibold tracking-wider text-[#34D399] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  {data.imageLabel}
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-full bg-[#10B981]/20 blur-3xl" />
          </motion.div>

          {/* INTRODUCTION */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[#ECFDF5] sm:text-2xl">
                {profileName}
              </h3>

              <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#34D399]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                {professionalTitle}
              </p>
            </div>

            <h3 className="text-3xl font-bold leading-tight text-[#ECFDF5] sm:text-4xl">
              {data.heading}

              <span className="block bg-gradient-to-r from-[#10B981] to-[#34D399] bg-clip-text text-transparent">
                {data.highlight}
              </span>
            </h3>

            <p className="mt-7 whitespace-pre-line text-base leading-8 text-[#A7BDB5]">
              {aboutDescription}
            </p>

            <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#A7BDB5]">
              {aboutSecondDescription}
            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-1 hover:bg-[#34D399]"
              >
                {data.button}

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[#24443A] bg-[#102923] px-6 py-3.5 text-sm font-semibold text-[#ECFDF5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981] hover:text-[#34D399]"
              >
                {data.projectsButton}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ================================== */}
        {/* WHAT I DO - DYNAMIC SERVICES */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-28"
        >
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
              {language === "en" ? "What I Do" : "আমি যা করি"}
              <span className="text-[#10B981]">.</span>
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group rounded-2xl border border-[#24443A] bg-[#102923]/70 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#10B981]/50 hover:bg-[#102923]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10 text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                    <Icon size={23} />
                  </div>

                  <h4 className="mb-3 text-lg font-bold text-[#ECFDF5]">
                    {card.title}
                  </h4>

                  <p className="text-sm leading-7 text-[#A7BDB5]">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ================================== */}
        {/* DEVELOPMENT APPROACH */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl border border-[#24443A] bg-gradient-to-br from-[#102923] to-[#071A17] p-7 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
                {data.approachTitle}
                <span className="text-[#10B981]">.</span>
              </h3>

              <p className="mt-4 max-w-xl leading-8 text-[#A7BDB5]">
                {data.approachDescription}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {data.approachItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-[#24443A] bg-[#071A17]/70 p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10B981]/15 text-[#34D399]">
                    ✓
                  </span>

                  <span className="text-sm font-medium leading-6 text-[#ECFDF5]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
