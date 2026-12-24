/* eslint-disable @next/next/no-html-link-for-pages */

"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Video,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const calendlyUrl = "https://calendly.com/abdullahalmisbah17/30min";

export default function BookMeeting() {
  const { language } = useLanguage();

  const content = {
    en: {
      label: "LET'S CONNECT",
      title: "Let's Discuss Your",
      highlight: "Next Project",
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
      topics: [
        "Your project ideas and requirements",
        "Website design and development",
        "Business solutions and technical advice",
        "Potential collaboration opportunities",
      ],
      back: "Back to Home",
    },
    bn: {
      label: "চলুন যোগাযোগ করি",
      title: "আপনার পরবর্তী",
      highlight: "প্রজেক্ট নিয়ে আলোচনা করি",
      description:
        "আপনার কোনো প্রজেক্ট আইডিয়া, ব্যবসায়িক প্রয়োজন অথবা আমার সাথে যোগাযোগ করার ইচ্ছা আছে? বিনামূল্যে ৩০ মিনিটের একটি মিটিং বুক করুন।",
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
      topics: [
        "আপনার প্রজেক্টের আইডিয়া ও প্রয়োজনীয়তা",
        "ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট",
        "ব্যবসায়িক সমাধান ও টেকনিক্যাল পরামর্শ",
        "একসাথে কাজ করার সম্ভাবনা",
      ],
      back: "হোমে ফিরে যান",
    },
  };

  const t = content[language];

  return (
    <main className="min-h-screen overflow-hidden bg-[#071A17] pb-20 pt-32 text-[#ECFDF5]">
      <section className="site-container">
        {/* Heading */}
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

        {/* Meeting Information */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3"
        >
          <div className="border border-[#24443A] bg-[#102923] p-6">
            <Clock3 className="text-[#34D399]" size={26} />
            <h3 className="mt-5 font-semibold">{t.duration}</h3>
            <p className="mt-2 text-sm text-[#A7BDB5]">
              {t.durationDescription}
            </p>
          </div>

          <div className="border border-[#24443A] bg-[#102923] p-6">
            <Video className="text-[#34D399]" size={26} />
            <h3 className="mt-5 font-semibold">{t.platform}</h3>
            <p className="mt-2 text-sm text-[#A7BDB5]">
              {t.platformDescription}
            </p>
          </div>

          <div className="border border-[#24443A] bg-[#102923] p-6">
            <CalendarDays className="text-[#34D399]" size={26} />
            <h3 className="mt-5 font-semibold">{t.free}</h3>
            <p className="mt-2 text-sm text-[#A7BDB5]">{t.freeDescription}</p>
          </div>
        </motion.div>

        {/* Booking Area */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-12 max-w-5xl border border-[#24443A] bg-[#102923] p-5 sm:p-8 lg:p-10"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">{t.bookingTitle}</h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.bookingDescription}
            </p>
          </div>

          {/* Calendly Embed */}
          <div className="mt-8 overflow-hidden border border-[#24443A] bg-white">
            <iframe
              src={calendlyUrl}
              title="Book a meeting with Abdullah Al Misbah"
              width="100%"
              height="700"
              frameBorder="0"
              loading="lazy"
            />
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-[#A7BDB5]">
            {t.note}
          </p>

          <div className="mt-7 flex justify-center">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#10B981] px-6 py-4 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
            >
              <CalendarDays size={18} />
              {t.button}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.section>

        {/* Discussion Topics */}
        <section className="mx-auto mt-16 max-w-3xl">
          <div className="flex items-center gap-3">
            <MessageCircle className="text-[#34D399]" size={24} />
            <h2 className="text-xl font-bold sm:text-2xl">{t.topicsTitle}</h2>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.topics.map((topic, index) => (
              <div
                key={index}
                className="flex items-start gap-3 border border-[#24443A] bg-[#102923]/70 p-4"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-[#10B981]/15 text-xs font-bold text-[#34D399]">
                  {index + 1}
                </span>

                <p className="text-sm leading-6 text-[#A7BDB5]">{topic}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
