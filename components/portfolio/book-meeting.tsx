/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Video,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Check,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const calendlyUrl = "https://calendly.com/abdullahalmisbah17/30min";

const content = {
  en: {
    label: "LET'S BUILD SOMETHING TOGETHER",
    title: "Let's Discuss Your",
    highlight: "Next Project.",
    description:
      "Have a project idea, business requirement, or simply want to connect? Book a free 30-minute meeting and let's discuss how I can help.",

    duration: "30 Minutes",
    durationDescription: "A focused one-on-one conversation",

    platform: "Google Meet",
    platformDescription: "Online video meeting",

    free: "Free Meeting",
    freeDescription: "No payment required",

    bookingTitle: "Schedule Your Meeting",
    bookingDescription:
      "Choose a date and time that works for you using my Calendly booking calendar.",

    button: "Open Calendly",

    note: "After selecting your preferred time, Calendly will guide you through the booking confirmation.",

    topicsTitle: "What can we discuss?",
    topicsDescription:
      "A short conversation can be the first step toward something great.",

    topics: [
      "Your project ideas and requirements",
      "Website design and development",
      "Business solutions and technical advice",
      "Potential collaboration opportunities",
    ],

    contact: "Prefer to send a message?",
    contactButton: "Contact Me",
  },

  bn: {
    label: "চলুন একসাথে কিছু তৈরি করি",
    title: "আপনার পরবর্তী",
    highlight: "প্রজেক্ট নিয়ে আলোচনা করি।",
    description:
      "আপনার কোনো প্রজেক্ট আইডিয়া, ব্যবসায়িক প্রয়োজন অথবা আমার সঙ্গে যোগাযোগ করার ইচ্ছা আছে? বিনামূল্যে ৩০ মিনিটের একটি মিটিং বুক করুন।",

    duration: "৩০ মিনিট",
    durationDescription: "একান্তে আলোচনা করার সুযোগ",

    platform: "Google Meet",
    platformDescription: "অনলাইন ভিডিও মিটিং",

    free: "সম্পূর্ণ বিনামূল্যে",
    freeDescription: "কোনো পেমেন্ট প্রয়োজন নেই",

    bookingTitle: "আপনার মিটিং শিডিউল করুন",
    bookingDescription:
      "Calendly ক্যালেন্ডার থেকে আপনার সুবিধামতো তারিখ ও সময় নির্বাচন করুন।",

    button: "Calendly খুলুন",

    note: "সময় নির্বাচন করার পর Calendly আপনাকে বুকিং নিশ্চিত করার পরবর্তী ধাপগুলো দেখাবে।",

    topicsTitle: "যেসব বিষয়ে আলোচনা করতে পারেন",
    topicsDescription:
      "একটি ছোট আলোচনা হতে পারে নতুন কিছু শুরু করার প্রথম ধাপ।",

    topics: [
      "আপনার প্রজেক্টের আইডিয়া ও প্রয়োজনীয়তা",
      "ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট",
      "ব্যবসায়িক সমাধান ও টেকনিক্যাল পরামর্শ",
      "একসাথে কাজ করার সম্ভাবনা",
    ],

    contact: "মেসেজ পাঠাতে চান?",
    contactButton: "যোগাযোগ করুন",
  },
};

export default function BookMeeting() {
  const { language } = useLanguage();
  const t = content[language];

  const meetingInfo = [
    {
      icon: Clock3,
      title: t.duration,
      description: t.durationDescription,
    },
    {
      icon: Video,
      title: t.platform,
      description: t.platformDescription,
    },
    {
      icon: CalendarDays,
      title: t.free,
      description: t.freeDescription,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071A17] pb-16 pt-28 text-[#ECFDF5] sm:pb-24 sm:pt-32">
      {/* Background decoration */}

      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 top-[35%] h-80 w-80 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="site-container relative z-10">
        {/* ================= HERO ================= */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="section-label inline-flex items-center gap-2">
            <Sparkles size={15} />
            {t.label}
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t.title} <span className="gradient-text">{t.highlight}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8 lg:text-lg">
            {t.description}
          </p>
        </motion.section>

        {/* ================= MEETING INFO ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-14 sm:grid-cols-3"
        >
          {meetingInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#24443A] bg-[#102923]/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-[#102923] sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-[#34D399] transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-[#071A17]">
                  <Icon size={25} />
                </div>

                <h2 className="mt-5 text-base font-semibold text-[#ECFDF5] sm:text-lg">
                  {item.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#A7BDB5]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* ================= BOOKING AREA ================= */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border border-[#24443A] bg-[#102923] p-4 sm:mt-12 sm:p-8 lg:p-10"
        >
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-emerald-500/10 blur-[90px]" />

          <div className="relative z-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-[#34D399]">
              <CalendarDays size={28} />
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.bookingTitle}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.bookingDescription}
            </p>
          </div>

          {/* Calendly Embed */}

          <div className="relative z-10 mt-8 overflow-hidden rounded-2xl border border-[#24443A] bg-white">
            <iframe
              src={calendlyUrl}
              title="Book a meeting with Abdullah Al Misbah"
              className="block h-[700px] w-full border-0 sm:h-[750px]"
              loading="lazy"
            />
          </div>

          {/* Booking Note */}

          <p className="relative z-10 mx-auto mt-5 max-w-xl text-center text-xs leading-6 text-[#A7BDB5] sm:text-sm">
            {t.note}
          </p>

          {/* Direct Calendly Link */}

          <div className="relative z-10 mt-6 flex justify-center">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-1 hover:bg-[#34D399] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              <CalendarDays size={18} />

              {t.button}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.section>

        {/* ================= DISCUSSION TOPICS ================= */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-[#34D399]">
              <MessageCircle size={24} />
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.topicsTitle}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.topicsDescription}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.topics.map((topic, index) => (
              <div
                key={topic}
                className="flex items-start gap-4 rounded-2xl border border-[#24443A] bg-[#102923]/60 p-5 transition-colors duration-300 hover:border-emerald-500/30"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-[#34D399]">
                  <Check size={19} />
                </span>

                <div>
                  <span className="text-xs font-medium text-emerald-500/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="mt-1 text-sm font-medium leading-6 text-[#ECFDF5] sm:text-base">
                    {topic}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ================= ALTERNATIVE CONTACT ================= */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:mt-16"
        >
          <p className="text-sm text-[#A7BDB5]">{t.contact}</p>

          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] transition-colors hover:text-[#6EE7B7]"
          >
            <MessageCircle size={17} />

            {t.contactButton}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </main>
  );
}
