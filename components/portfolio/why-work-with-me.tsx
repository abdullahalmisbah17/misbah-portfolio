"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Rocket,
  CheckCircle2,
  ArrowUpRight,
  Target,
  Users,
  Sparkles,
  ArrowLeft,
  Layers3,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./language-provider";

const pageContent = {
  en: {
    label: "WHY WORK WITH ME",
    title: "More Than Just",
    highlight: "Writing Code.",
    description:
      "Building a successful website is not only about writing code. It's about understanding your needs, solving problems, and creating a useful experience for your users.",
    reasonsTitle: "What You Can Expect",
    reasonsDescription:
      "I focus on the things that make a real difference in a web development project.",
    reasons: [
      {
        icon: Code2,
        title: "Clean & Maintainable Code",
        description:
          "I aim to write organized, readable, and maintainable code that makes future improvements easier.",
      },
      {
        icon: Lightbulb,
        title: "Problem-Solving Mindset",
        description:
          "I try to understand the actual problem before choosing a solution, rather than simply writing code.",
      },
      {
        icon: MessageSquare,
        title: "Clear Communication",
        description:
          "I value clear discussions, regular updates, and understanding project requirements before development.",
      },
      {
        icon: Smartphone,
        title: "Responsive Development",
        description:
          "I focus on building interfaces that work smoothly across mobile, tablet, and desktop screens.",
      },
      {
        icon: ShieldCheck,
        title: "Attention to Detail",
        description:
          "I pay attention to functionality, usability, consistency, and the overall user experience.",
      },
      {
        icon: Rocket,
        title: "Continuous Improvement",
        description:
          "I keep learning modern technologies and improving my skills through practical development.",
      },
    ],
    approachLabel: "HOW I WORK",
    approachTitle: "My Development Approach",
    approachDescription:
      "I believe good development starts with understanding and ends with delivering something useful.",
    approaches: [
      "Understand your goals and project requirements.",
      "Plan a practical and suitable technical solution.",
      "Build the application with attention to quality and usability.",
      "Test the functionality and refine the experience.",
    ],
    techLabel: "MY TOOLKIT",
    techTitle: "Technologies I Work With",
    techDescription:
      "I use modern tools and technologies to develop web applications.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
      "WordPress",
      "Git & GitHub",
    ],
    ctaTitle: "Have a Project in Mind?",
    ctaDescription:
      "Let's discuss your idea, understand your requirements, and explore how we can work together.",
    contact: "Let's Talk",
    meeting: "Book a Meeting",
    back: "Back to Home",
  },

  bn: {
    label: "আমার সাথে কেন কাজ করবেন",
    title: "শুধু কোড লেখা নয়,",
    highlight: "সমাধান তৈরি।",
    description:
      "একটি ভালো ওয়েবসাইট তৈরি করা মানে শুধু কোড লেখা নয়। এর জন্য প্রয়োজন আপনার চাহিদা বোঝা, সমস্যার সমাধান করা এবং ব্যবহারকারীদের জন্য কার্যকর অভিজ্ঞতা তৈরি করা।",
    reasonsTitle: "আমার কাছ থেকে যা আশা করতে পারেন",
    reasonsDescription:
      "একটি ওয়েব ডেভেলপমেন্ট প্রজেক্টে যেসব বিষয় গুরুত্বপূর্ণ, সেগুলোর ওপর আমি গুরুত্ব দিই।",
    reasons: [
      {
        icon: Code2,
        title: "পরিচ্ছন্ন ও রক্ষণাবেক্ষণযোগ্য কোড",
        description:
          "আমি এমনভাবে কোড লেখার চেষ্টা করি, যাতে সেটি সহজে পড়া, বোঝা এবং ভবিষ্যতে পরিবর্তন করা যায়।",
      },
      {
        icon: Lightbulb,
        title: "সমস্যা সমাধানের মানসিকতা",
        description:
          "শুধু কোড লেখা নয়, আগে সমস্যাটি ভালোভাবে বোঝার চেষ্টা করি এবং তারপর উপযুক্ত সমাধান খুঁজি।",
      },
      {
        icon: MessageSquare,
        title: "স্পষ্ট যোগাযোগ",
        description:
          "প্রজেক্ট শুরু করার আগে প্রয়োজনীয় বিষয়গুলো আলোচনা করা এবং কাজের অগ্রগতি জানানোকে গুরুত্ব দিই।",
      },
      {
        icon: Smartphone,
        title: "রেসপনসিভ ডেভেলপমেন্ট",
        description:
          "মোবাইল, ট্যাবলেট এবং ডেস্কটপ—সব ধরনের স্ক্রিনে ভালোভাবে কাজ করে এমন ইন্টারফেস তৈরিতে গুরুত্ব দিই।",
      },
      {
        icon: ShieldCheck,
        title: "বিস্তারিত বিষয়ে মনোযোগ",
        description:
          "ফাংশনালিটি, ব্যবহারযোগ্যতা, ডিজাইনের সামঞ্জস্য এবং সামগ্রিক User Experience-এর দিকে খেয়াল রাখি।",
      },
      {
        icon: Rocket,
        title: "নিয়মিত উন্নতি",
        description:
          "আধুনিক প্রযুক্তি শেখা এবং বাস্তব প্রজেক্টের মাধ্যমে নিজের দক্ষতা উন্নত করার চেষ্টা করি।",
      },
    ],
    approachLabel: "কীভাবে কাজ করি",
    approachTitle: "আমার কাজের পদ্ধতি",
    approachDescription:
      "আমি বিশ্বাস করি, ভালো ডেভেলপমেন্ট শুরু হয় প্রয়োজন বোঝার মাধ্যমে এবং শেষ হয় কার্যকর সমাধান তৈরির মাধ্যমে।",
    approaches: [
      "আপনার লক্ষ্য ও প্রজেক্টের প্রয়োজনীয়তা বোঝা।",
      "বাস্তবসম্মত ও উপযুক্ত টেকনিক্যাল সমাধনার পরিকল্পনা করা।",
      "কোডের মান ও ব্যবহারযোগ্যতার দিকে খেয়াল রেখে তৈরি করা।",
      "ফাংশনালিটি পরীক্ষা করা এবং প্রয়োজনীয় উন্নতি করা।",
    ],
    techLabel: "আমার টুলকিট",
    techTitle: "যেসব প্রযুক্তি নিয়ে কাজ করি",
    techDescription:
      "ওয়েব অ্যাপ্লিকেশন তৈরির জন্য আধুনিক টুলস ও প্রযুক্তি ব্যবহার করি।",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
      "WordPress",
      "Git ও GitHub",
    ],
    ctaTitle: "আপনার কি কোনো প্রজেক্টের পরিকল্পনা আছে?",
    ctaDescription:
      "চলুন আপনার আইডিয়া ও প্রয়োজনীয়তা নিয়ে আলোচনা করি এবং একসাথে কাজ করার সুযোগ খুঁজে দেখি।",
    contact: "আলোচনা করুন",
    meeting: "মিটিং বুক করুন",
    back: "হোমে ফিরে যান",
  },
};

export default function WhyWorkWithMe() {
  const { language } = useLanguage();
  const t = pageContent[language];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071A17] pb-20 pt-28 text-[#ECFDF5] sm:pb-28 sm:pt-36">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#10B981]/[0.06] blur-[130px]"
      />

      <div className="site-container relative">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/5 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#34D399] sm:text-xs">
            <Sparkles size={14} />
            {t.label}
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[72px]">
            {t.title}
            <span className="gradient-text block">{t.highlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
            {t.description}
          </p>

          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 px-5 py-2.5 text-xs font-medium text-[#A7BDB5] transition-all hover:border-[#34D399] hover:text-[#34D399]"
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>
        </motion.section>

        {/* Reasons */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">{t.label}</span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t.reasonsTitle}
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.reasonsDescription}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {t.reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.article
                  key={reason.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.08,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-[#24443A] bg-[#102923]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/50 hover:bg-[#102923] sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#10B981]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10 text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-medium tracking-widest text-[#52766B]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold tracking-tight sm:text-xl">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#A7BDB5]">
                    {reason.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Development Approach */}
        <section className="mt-20 grid items-start gap-10 sm:mt-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <span className="section-label">{t.approachLabel}</span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t.approachTitle}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-8 text-[#A7BDB5] sm:text-base">
              {t.approachDescription}
            </p>

            <div className="mt-8 hidden h-20 w-20 items-center justify-center rounded-2xl border border-[#10B981]/20 bg-[#10B981]/5 text-[#34D399] lg:flex">
              <Layers3 size={36} strokeWidth={1.5} />
            </div>
          </div>

          <div className="relative space-y-4">
            {/* Connecting line */}
            <div
              aria-hidden="true"
              className="absolute bottom-10 left-8 top-10 w-px bg-gradient-to-b from-[#10B981]/60 via-[#10B981]/30 to-transparent"
            />

            {t.approaches.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="relative flex items-center gap-4 rounded-2xl border border-[#24443A] bg-[#102923] p-4 transition-colors hover:border-[#10B981]/50 sm:gap-5 sm:p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#102923] text-sm font-bold text-[#34D399]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="flex-1 text-sm leading-7 text-[#ECFDF5] sm:text-base">
                  {item}
                </p>

                <CheckCircle2
                  size={20}
                  strokeWidth={1.7}
                  className="hidden shrink-0 text-[#34D399] sm:block"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technologies */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-20 overflow-hidden rounded-3xl border border-[#24443A] bg-[#102923]/60 p-6 sm:mt-28 sm:p-10 lg:p-12"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399]">
              <Target size={24} strokeWidth={1.8} />
            </div>

            <div>
              <span className="text-[11px] font-semibold tracking-[0.15em] text-[#34D399]">
                {t.techLabel}
              </span>

              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.techTitle}
              </h2>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.techDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            {t.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-[#24443A] bg-[#071A17] px-4 py-2.5 text-xs font-medium text-[#A7BDB5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399] sm:text-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mt-20 overflow-hidden rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#102923] via-[#0B211B] to-[#0D3025] px-6 py-12 text-center sm:mt-28 sm:px-10 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[90px]"
          />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399]">
              <Users size={28} strokeWidth={1.8} />
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t.ctaTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
              {t.ctaDescription}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34D399]"
              >
                {t.contact}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/book-meeting"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10B981]/40 px-6 py-3.5 text-sm font-semibold text-[#34D399] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#10B981]/10"
              >
                {t.meeting}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
