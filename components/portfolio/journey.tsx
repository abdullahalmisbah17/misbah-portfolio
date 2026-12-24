"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BookOpen,
  Target,
  Rocket,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  ArrowDown,
  Layers3,
  Server,
  Wrench,
  Sparkles,
  Quote,
  CheckCircle2,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const journeyData = {
  en: {
    label: "THE STORY BEHIND THE CODE",
    title: "Built Through",
    highlight: "Curiosity & Growth.",
    description:
      "A journey of continuous learning, practical experience, and the determination to build meaningful digital solutions.",
    explore: "Explore My Journey",
    education: "Education & Learning",
    educationDescription:
      "The experiences that have shaped my knowledge, discipline, and professional direction.",

    timeline: [
      {
        year: "2023 – 2027",
        title: "B.A. (Hons) in Islamic Studies",
        place: "International Islamic University Chittagong (IIUC)",
        description:
          "Pursuing my undergraduate degree while developing my technical knowledge and professional skills.",
        icon: GraduationCap,
        status: "Ongoing",
        active: true,
      },
      {
        year: "Web Development Training",
        title: "Full Stack Web Development",
        place: "Ahmad's Education, Signboard, Dhaka, Bangladesh",
        description:
          "Completed an 8-month web development learning program, building a foundation in frontend and backend technologies.",
        icon: Code2,
        status: "Completed",
        active: false,
      },
      {
        year: "Islamic Studies",
        title: "Daora (Dawra-e-Hadith)",
        place: "Al-Jamiah Al-Islamiah Patiya, Chittagong, Bangladesh",
        description:
          "Completed Daora (Dawra-e-Hadith) studies at Al-Jamiah Al-Islamiah Patiya.",
        icon: BookOpen,
        status: "Completed",
        active: false,
      },
      {
        year: "Islamic Studies",
        title: "Ifta Studies",
        place: "Jamiyatun Nur Al Aalamia, Chittagong, Bangladesh",
        description: "Completed Ifta studies at Jamiyatun Nur Al Aalamia.",
        icon: BookOpen,
        status: "Completed",
        active: false,
      },
    ],

    skillsLabel: "THE TOOLBOX",
    skillsTitle: "Technologies Behind My Work",
    skillsDescription:
      "I combine modern development technologies with practical learning to create useful digital experiences.",

    skillGroups: [
      {
        title: "Frontend Development",
        description: "Interfaces and interactive experiences",
        icon: Layers3,
        skills: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        title: "Backend & Database",
        description: "Application logic and data management",
        icon: Server,
        skills: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "MongoDB"],
      },
      {
        title: "Tools & Platforms",
        description: "Development and collaboration",
        icon: Wrench,
        skills: ["Git", "GitHub", "WordPress"],
      },
    ],

    goalLabel: "LOOKING FORWARD",
    goalTitle: "Where I'm Heading",
    goalDescription:
      "My goal is to become a skilled Full Stack Web Developer, collaborate with clients around the world, and build useful digital products that solve real problems.",

    goals: [
      "Build modern, scalable web applications.",
      "Strengthen problem-solving and development skills.",
      "Work with international clients through freelancing.",
      "Keep learning and adapting to new technologies.",
    ],

    quote:
      "Great things take time. I believe in learning consistently, building practically, and improving every day.",

    ctaLabel: "LET'S BUILD SOMETHING MEANINGFUL",
    ctaTitle: "Have a project in mind?",
    ctaDescription:
      "I'd love to hear about your ideas and explore how we can turn them into a meaningful digital experience.",
    contact: "Get In Touch",
    meeting: "Book a Meeting",
  },

  bn: {
    label: "কোডের পেছনের গল্প",
    title: "কৌতূহল ও শেখার",
    highlight: "মাধ্যমে এগিয়ে চলা।",
    description:
      "নিয়মিত শেখা, বাস্তব অভিজ্ঞতা অর্জন এবং অর্থপূর্ণ ডিজিটাল সমাধান তৈরির সংকল্প নিয়ে আমার এই পথচলা।",
    explore: "আমার যাত্রা দেখুন",
    education: "শিক্ষা ও শেখার অভিজ্ঞতা",
    educationDescription:
      "যেসব অভিজ্ঞতা আমার জ্ঞান, শৃঙ্খলা ও পেশাগত লক্ষ্যকে গড়ে তুলেছে।",

    timeline: [
      {
        year: "২০২৩ – ২০২৭",
        title: "বি.এ. (অনার্স) ইসলামিক স্টাডিজ",
        place: "ইন্টারন্যাশনাল ইসলামিক ইউনিভার্সিটি চট্টগ্রাম (IIUC)",
        description:
          "স্নাতক পর্যায়ে পড়াশোনার পাশাপাশি প্রযুক্তিগত জ্ঞান ও পেশাগত দক্ষতা তৈরি করছি।",
        icon: GraduationCap,
        status: "চলমান",
        active: true,
      },
      {
        year: "ওয়েব ডেভেলপমেন্ট প্রশিক্ষণ",
        title: "ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট",
        place: "আহমেদ'স এডুকেশন, সাইনবোর্ড, ঢাকা, বাংলাদেশ",
        description:
          "৮ মাসের ওয়েব ডেভেলপমেন্ট প্রশিক্ষণের মাধ্যমে ফ্রন্টএন্ড ও ব্যাকএন্ড প্রযুক্তিতে ভিত্তি তৈরি করেছি।",
        icon: Code2,
        status: "সম্পন্ন",
        active: false,
      },
      {
        year: "ইসলামিক শিক্ষা",
        title: "দাওরা (দাওরায়ে হাদিস)",
        place: "আল-জামিয়া আল-ইসলামিয়া পটিয়া, চট্টগ্রাম, বাংলাদেশ",
        description:
          "আল-জামিয়া আল-ইসলামিয়া পটিয়া থেকে দাওরা (দাওরায়ে হাদিস) সম্পন্ন করেছি।",
        icon: BookOpen,
        status: "সম্পন্ন",
        active: false,
      },
      {
        year: "ইসলামিক শিক্ষা",
        title: "ইফতা অধ্যয়ন",
        place: "জামিয়াতুন নূর আল আলামিয়া, চট্টগ্রাম, বাংলাদেশ",
        description: "জামিয়াতুন নূর আল আলামিয়া থেকে ইফতা সম্পন্ন করেছি।",
        icon: BookOpen,
        status: "সম্পন্ন",
        active: false,
      },
    ],

    skillsLabel: "আমার প্রযুক্তিগত দক্ষতা",
    skillsTitle: "যেসব প্রযুক্তি নিয়ে কাজ করি",
    skillsDescription:
      "আধুনিক প্রযুক্তি শেখার পাশাপাশি বাস্তব প্রজেক্ট তৈরি করে নিজের ডেভেলপমেন্ট দক্ষতা বাড়াচ্ছি।",

    skillGroups: [
      {
        title: "ফ্রন্টএন্ড ডেভেলপমেন্ট",
        description: "ইন্টারফেস ও ইন্টারঅ্যাকটিভ অভিজ্ঞতা",
        icon: Layers3,
        skills: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        title: "ব্যাকএন্ড ও ডেটাবেস",
        description: "অ্যাপ্লিকেশন লজিক ও ডেটা ব্যবস্থাপনা",
        icon: Server,
        skills: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "MongoDB"],
      },
      {
        title: "টুলস ও প্ল্যাটফর্ম",
        description: "ডেভেলপমেন্ট ও সহযোগিতা",
        icon: Wrench,
        skills: ["Git", "GitHub", "WordPress"],
      },
    ],

    goalLabel: "সামনের পথচলা",
    goalTitle: "আমার ভবিষ্যৎ লক্ষ্য",
    goalDescription:
      "আমার লক্ষ্য একজন দক্ষ ফুল স্ট্যাক ওয়েব ডেভেলপার হওয়া, বিশ্বের বিভিন্ন দেশের ক্লায়েন্টদের সঙ্গে কাজ করা এবং বাস্তব সমস্যার কার্যকর ডিজিটাল সমাধান তৈরি করা।",

    goals: [
      "আধুনিক ও স্কেলেবল ওয়েব অ্যাপ্লিকেশন তৈরি করা।",
      "সমস্যা সমাধান ও ডেভেলপমেন্ট দক্ষতা বাড়ানো।",
      "ফ্রিল্যান্সিংয়ের মাধ্যমে আন্তর্জাতিক ক্লায়েন্টদের সঙ্গে কাজ করা।",
      "নতুন প্রযুক্তির সঙ্গে নিয়মিত নিজেকে উন্নত করা।",
    ],

    quote:
      "ভালো কিছু অর্জন করতে সময় লাগে। নিয়মিত শেখা, বাস্তবে কাজ করা এবং প্রতিদিন নিজেকে উন্নত করায় আমি বিশ্বাসী।",

    ctaLabel: "চলুন অর্থপূর্ণ কিছু তৈরি করি",
    ctaTitle: "আপনার কি কোনো প্রজেক্টের পরিকল্পনা আছে?",
    ctaDescription:
      "আপনার পরিকল্পনা সম্পর্কে জানতে এবং সেটিকে সুন্দর ডিজিটাল অভিজ্ঞতায় রূপ দিতে আমি আগ্রহী।",
    contact: "যোগাযোগ করুন",
    meeting: "মিটিং বুক করুন",
  },
};

const reveal = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Journey() {
  const { language } = useLanguage();
  const t = journeyData[language];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071A17] pt-28 pb-16 text-[#ECFDF5] sm:pt-36 sm:pb-20">
      {/* Background Decoration */}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[150px]" />

        <div className="absolute top-[30%] -right-40 h-80 w-80 rounded-full bg-[#10B981]/5 blur-[130px]" />

        <div className="absolute bottom-[15%] -left-40 h-80 w-80 rounded-full bg-[#10B981]/5 blur-[130px]" />
      </div>

      <div className="site-container relative z-10">
        {/* =================================
            HERO SECTION
        ================================= */}

        <motion.header
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/5 px-4 py-2">
            <Sparkles size={15} className="text-[#34D399]" />

            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#34D399] sm:text-xs">
              {t.label}
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            {t.title}

            <span className="gradient-text mt-2 block">{t.highlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:mt-7 sm:text-lg sm:leading-8">
            {t.description}
          </p>

          <a
            href="#education"
            className="group mx-auto mt-8 flex w-fit items-center gap-3 text-sm font-medium text-[#A7BDB5] transition-colors hover:text-[#34D399]"
          >
            {t.explore}

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#24443A] transition-all group-hover:translate-y-1 group-hover:border-[#10B981]">
              <ArrowDown size={15} />
            </span>
          </a>
        </motion.header>

        {/* =================================
            EDUCATION TIMELINE
        ================================= */}

        <section
          id="education"
          className="mx-auto mt-20 max-w-4xl scroll-mt-28 sm:mt-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
            className="mb-10 sm:mb-12"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10">
                <CalendarDays size={22} className="text-[#34D399]" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t.education}
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.educationDescription}
            </p>
          </motion.div>

          <div className="relative ml-4 space-y-6 border-l border-[#24443A] pl-8 sm:ml-5 sm:space-y-7 sm:pl-12">
            {t.timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group relative overflow-visible rounded-2xl border border-[#24443A] bg-[#102923]/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 hover:bg-[#102923] sm:p-7"
                >
                  {/* Timeline Icon */}

                  <div className="absolute -left-[49px] top-6 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/60 bg-[#071A17] transition-all duration-300 group-hover:bg-[#10B981] sm:-left-[69px] sm:h-10 sm:w-10">
                    <Icon
                      size={17}
                      className="text-[#34D399] transition-colors group-hover:text-[#071A17]"
                    />
                  </div>

                  {/* Card Top */}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#34D399] sm:text-sm">
                      {item.year}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium sm:text-xs ${
                        item.active
                          ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399]"
                          : "border-[#24443A] bg-[#071A17]/50 text-[#A7BDB5]"
                      }`}
                    >
                      {item.active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      ) : (
                        <CheckCircle2 size={12} />
                      )}

                      {item.status}
                    </span>
                  </div>

                  {/* Card Content */}

                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#ECFDF5] sm:text-xl">
                    {item.title}
                  </h3>

                  <div className="mt-3 flex items-start gap-2 text-sm text-[#A7BDB5]">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#34D399]"
                    />

                    <span className="leading-6">{item.place}</span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#A7BDB5]">
                    {item.description}
                  </p>

                  {/* Decorative Number */}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 bottom-3 select-none text-5xl font-bold text-[#ECFDF5]/[0.035] sm:right-7 sm:text-6xl"
                  >
                    0{index + 1}
                  </span>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* =================================
            TECHNOLOGIES
        ================================= */}

        <section className="mx-auto mt-20 max-w-4xl sm:mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-[#34D399]">
              {t.skillsLabel}
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.skillsTitle}
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.skillsDescription}
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.article
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group rounded-2xl border border-[#24443A] bg-[#102923]/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 hover:bg-[#102923] sm:p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 transition-colors group-hover:bg-[#10B981]">
                    <Icon
                      size={22}
                      className="text-[#34D399] transition-colors group-hover:text-[#071A17]"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-bold sm:text-lg">
                    {group.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#A7BDB5]">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#24443A] bg-[#071A17]/70 px-3 py-2 text-xs font-medium text-[#A7BDB5] transition-all duration-300 hover:border-[#10B981]/60 hover:text-[#34D399]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* =================================
            FUTURE GOALS
        ================================= */}

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl border border-[#10B981]/30 bg-[#102923]/70 p-6 sm:mt-24 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#10B981]/10 blur-[100px]"
          />

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10">
              <Target size={25} className="text-[#34D399]" />
            </div>

            <span className="mt-6 block text-xs font-semibold tracking-[0.18em] text-[#34D399]">
              {t.goalLabel}
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {t.goalTitle}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
              {t.goalDescription}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.goals.map((goal) => (
                <div
                  key={goal}
                  className="flex items-start gap-3 rounded-xl border border-[#24443A] bg-[#071A17]/40 p-4"
                >
                  <Rocket size={18} className="mt-1 shrink-0 text-[#34D399]" />

                  <p className="text-sm leading-6 text-[#ECFDF5]">{goal}</p>
                </div>
              ))}
            </div>

            {/* Personal Quote */}

            <div className="relative mt-9 border-l-2 border-[#10B981] pl-5 sm:pl-6">
              <Quote size={23} className="mb-3 text-[#34D399]" />

              <p className="max-w-2xl text-sm italic leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
                “{t.quote}”
              </p>
            </div>
          </div>
        </motion.section>

        {/* =================================
            FINAL CALL TO ACTION
        ================================= */}

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-20 max-w-3xl text-center sm:mt-24"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10">
            <Sparkles size={26} className="text-[#34D399]" />
          </div>

          <span className="mt-6 block text-[10px] font-semibold tracking-[0.18em] text-[#34D399] sm:text-xs">
            {t.ctaLabel}
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl">
            {t.ctaTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.ctaDescription}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-1 hover:bg-[#34D399] sm:w-auto"
            >
              {t.contact}

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/book-meeting"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#24443A] bg-[#102923]/50 px-6 py-3.5 text-sm font-semibold text-[#ECFDF5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981] hover:text-[#34D399] sm:w-auto"
            >
              {t.meeting}

              <CalendarDays size={17} className="text-[#34D399]" />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
