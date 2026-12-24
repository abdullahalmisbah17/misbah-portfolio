"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BookOpen,
  Target,
  Rocket,
  CalendarDays,
  MapPin,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const journeyData = {
  en: {
    label: "MY JOURNEY",
    title: "The Journey Behind",
    highlight: "My Growth",
    description:
      "Every step of my journey has helped me learn, improve, and move closer to my goals. Here is how my journey is shaping my future.",
    education: "Education & Learning",
    goal: "My Future Goal",

    timeline: [
      {
        year: "2023 – 2027",
        title: "B.A. (Hons) in Islamic Studies",
        place: "International Islamic University Chittagong (IIUC)",
        description:
          "Pursuing my undergraduate degree while developing my technical knowledge and professional skills.",
        icon: GraduationCap,
        status: "Ongoing",
      },
      {
        year: "Web Development Training",
        title: "Full Stack Web Development",
        place: "Ahmad's Education, Signboard, Dhaka, Bangladesh",
        description:
          "Completed an 8-month web development learning program, building a foundation in frontend and backend technologies.",
        icon: Code2,
        status: "Completed",
      },
      {
        year: "Islamic Studies",
        title: "Daora (Dawra-e-Hadith)",
        place: "Al-Jamiah Al-Islamiah Patiya, Chittagong, Bangladesh",
        description:
          "Completed Daora (Dawra-e-Hadith) studies at Al-Jamiah Al-Islamiah Patiya.",
        icon: BookOpen,
        status: "Completed",
      },
      {
        year: "Islamic Studies",
        title: "Ifta Studies",
        place: "Jamiyatun Nur Al Aalamia, Chittagong, Bangladesh",
        description: "Completed Ifta studies at Jamiyatun Nur Al Aalamia.",
        icon: BookOpen,
        status: "Completed",
      },
    ],

    skillsTitle: "Technologies I'm Learning & Using",
    skillsDescription:
      "I keep improving my development skills by learning modern technologies and applying them through practical projects.",

    skills: [
      "HTML & CSS",
      "JavaScript & TypeScript",
      "React & Next.js",
      "Tailwind CSS",
      "Node.js & Express.js",
      "Supabase & PostgreSQL",
      "MongoDB",
      "Git & GitHub",
      "WordPress",
    ],

    goalTitle: "Where I'm Heading",
    goalDescription:
      "My goal is to become a skilled Full Stack Web Developer, work with clients around the world, and build useful digital products.",

    goals: [
      "Build modern, scalable web applications.",
      "Strengthen problem-solving and development skills.",
      "Work with international clients through freelancing.",
      "Keep learning and adapting to new technologies.",
    ],

    quote:
      "Great things take time. I believe in learning consistently, building practically, and improving every day.",
  },

  bn: {
    label: "আমার যাত্রা",
    title: "আমার এগিয়ে যাওয়ার",
    highlight: "গল্প",
    description:
      "আমার জীবনের প্রতিটি অভিজ্ঞতা আমাকে নতুন কিছু শিখতে এবং নিজের লক্ষ্যের দিকে এগিয়ে যেতে সাহায্য করেছে।",

    education: "শিক্ষা ও শেখার অভিজ্ঞতা",
    goal: "ভবিষ্যৎ লক্ষ্য",

    timeline: [
      {
        year: "২০২৩ – ২০২৭",
        title: "বি.এ. (অনার্স) ইসলামিক স্টাডিজ",
        place: "ইন্টারন্যাশনাল ইসলামিক ইউনিভার্সিটি চট্টগ্রাম (IIUC)",
        description:
          "স্নাতক পর্যায়ে পড়াশোনার পাশাপাশি প্রযুক্তিগত জ্ঞান ও পেশাগত দক্ষতা তৈরি করছি।",
        icon: GraduationCap,
        status: "চলমান",
      },
      {
        year: "ওয়েব ডেভেলপমেন্ট প্রশিক্ষণ",
        title: "ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট",
        place: "আহমেদ'স এডুকেশন, সাইনবোর্ড, ঢাকা, বাংলাদেশ",
        description:
          "৮ মাসের ওয়েব ডেভেলপমেন্ট প্রশিক্ষণের মাধ্যমে ফ্রন্টএন্ড ও ব্যাকএন্ড প্রযুক্তিতে ভিত্তি তৈরি করেছি।",
        icon: Code2,
        status: "সম্পন্ন",
      },
      {
        year: "ইসলামিক শিক্ষা",
        title: "দাওরা (দাওরায়ে হাদিস)",
        place: "আল-জামিয়া আল-ইসলামিয়া পটিয়া, চট্টগ্রাম, বাংলাদেশ",
        description:
          "আল-জামিয়া আল-ইসলামিয়া পটিয়া থেকে দাওরা (দাওরায়ে হাদিস) সম্পন্ন করেছি।",
        icon: BookOpen,
        status: "সম্পন্ন",
      },
      {
        year: "ইসলামিক শিক্ষা",
        title: "ইফতা অধ্যয়ন",
        place: "জামিয়াতুন নূর আল আলামিয়া, চট্টগ্রাম, বাংলাদেশ",
        description: "জামিয়াতুন নূর আল আলামিয়া থেকে ইফতা সম্পন্ন করেছি।",
        icon: BookOpen,
        status: "সম্পন্ন",
      },
    ],

    skillsTitle: "যেসব প্রযুক্তি শিখছি ও ব্যবহার করছি",
    skillsDescription:
      "আধুনিক প্রযুক্তি শেখার পাশাপাশি বাস্তব প্রজেক্ট তৈরি করে নিজের ডেভেলপমেন্ট দক্ষতা বাড়ানোর চেষ্টা করছি।",

    skills: [
      "HTML ও CSS",
      "JavaScript ও TypeScript",
      "React ও Next.js",
      "Tailwind CSS",
      "Node.js ও Express.js",
      "Supabase ও PostgreSQL",
      "MongoDB",
      "Git ও GitHub",
      "WordPress",
    ],

    goalTitle: "আমার ভবিষ্যৎ লক্ষ্য",
    goalDescription:
      "আমার লক্ষ্য একজন দক্ষ ফুল স্ট্যাক ওয়েব ডেভেলপার হওয়া, বিশ্বের বিভিন্ন দেশের ক্লায়েন্টদের সাথে কাজ করা এবং কার্যকর ডিজিটাল পণ্য তৈরি করা।",

    goals: [
      "আধুনিক ও স্কেলেবল ওয়েব অ্যাপ্লিকেশন তৈরি করা।",
      "সমস্যা সমাধান ও ডেভেলপমেন্ট দক্ষতা বাড়ানো।",
      "ফ্রিল্যান্সিংয়ের মাধ্যমে আন্তর্জাতিক ক্লায়েন্টদের সাথে কাজ করা।",
      "নতুন প্রযুক্তি সম্পর্কে নিয়মিত শেখা।",
    ],

    quote:
      "ভালো কিছু অর্জন করতে সময় লাগে। নিয়মিত শেখা, বাস্তবে কাজ করা এবং প্রতিদিন নিজেকে উন্নত করায় আমি বিশ্বাসী।",
  },
};

export default function Journey() {
  const { language } = useLanguage();
  const t = journeyData[language];

  return (
    <main className="min-h-screen overflow-hidden bg-[#071A17] pb-24 pt-32 text-[#ECFDF5]">
      <div className="site-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-label">{t.label}</span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {t.title} <span className="gradient-text">{t.highlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#A7BDB5] sm:text-lg">
            {t.description}
          </p>
        </motion.div>

        {/* Education Timeline */}
        <section className="mx-auto mt-20 max-w-4xl">
          <div className="mb-10 flex items-center gap-3">
            <CalendarDays className="text-[#34D399]" size={23} />

            <h2 className="text-xl font-bold sm:text-2xl">{t.education}</h2>
          </div>

          <div className="relative space-y-8 border-l border-[#24443A] pl-7 sm:pl-10">
            {t.timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="relative border border-[#24443A] bg-[#102923] p-6 sm:p-8"
                >
                  {/* Timeline Icon */}
                  <div className="absolute -left-[42px] top-7 flex h-8 w-8 items-center justify-center border border-[#10B981] bg-[#071A17] sm:-left-[57px]">
                    <Icon size={16} className="text-[#34D399]" />
                  </div>

                  {/* Year & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-wider text-[#34D399]">
                      {item.year}
                    </span>

                    <span className="border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-semibold text-[#34D399]">
                      {item.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>

                  {/* Institution */}
                  <div className="mt-3 flex items-start gap-2 text-sm text-[#A7BDB5]">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#34D399]"
                    />

                    <span>{item.place}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-7 text-[#A7BDB5]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Technologies */}
        <section className="mx-auto mt-24 max-w-4xl">
          <div className="flex items-center gap-3">
            <Code2 className="text-[#34D399]" size={24} />

            <h2 className="text-xl font-bold sm:text-2xl">{t.skillsTitle}</h2>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A7BDB5]">
            {t.skillsDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {t.skills.map((skill) => (
              <span
                key={skill}
                className="border border-[#24443A] bg-[#102923] px-4 py-3 text-sm font-medium text-[#A7BDB5] transition hover:border-[#10B981] hover:text-[#34D399]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Future Goal */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-24 max-w-4xl border border-[#10B981]/30 bg-[#102923] p-7 sm:p-10"
        >
          <div className="flex items-center gap-3">
            <Target className="text-[#34D399]" size={26} />

            <h2 className="text-2xl font-bold">{t.goalTitle}</h2>
          </div>

          <p className="mt-5 text-sm leading-8 text-[#A7BDB5] sm:text-base">
            {t.goalDescription}
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {t.goals.map((goal, index) => (
              <div key={index} className="flex gap-3">
                <Rocket size={18} className="mt-1 shrink-0 text-[#34D399]" />

                <p className="text-sm leading-7 text-[#ECFDF5]">{goal}</p>
              </div>
            ))}
          </div>

          <div className="mt-9 border-l-2 border-[#10B981] pl-5">
            <p className="text-base italic leading-8 text-[#A7BDB5]">
              “{t.quote}”
            </p>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
