"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  CircleHelp,
  MessageCircle,
  ArrowUpRight,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "EVERYTHING YOU NEED TO KNOW",
    title: "Frequently Asked",
    highlight: "Questions.",
    description:
      "Curious about my services, technologies, or workflow? Here are answers to some common questions.",
    faqs: [
      {
        question: "What technologies do you work with?",
        answer:
          "I work with HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express.js, Supabase, PostgreSQL, and MongoDB.",
      },
      {
        question: "Can you build a fully responsive website?",
        answer:
          "Yes. I aim to build responsive websites that work smoothly across mobile phones, tablets, laptops, and desktop screens.",
      },
      {
        question: "Can you develop a full-stack web application?",
        answer:
          "Yes. I can work on both frontend and backend features, including user interfaces, APIs, database integration, and authentication using suitable technologies.",
      },
      {
        question: "How long does a project take?",
        answer:
          "The timeline depends on the project's features, complexity, and requirements. After discussing your idea, I can provide an estimated timeline.",
      },
      {
        question: "How much do you charge for a project?",
        answer:
          "Pricing depends on the project scope, features, and complexity. I prefer discussing the requirements first before providing a quotation.",
      },
      {
        question: "How can we discuss a project?",
        answer:
          "You can contact me through email, WhatsApp, or book a 30-minute meeting through my Calendly link.",
      },
    ],
    bottomTitle: "Still have questions?",
    bottomDescription:
      "Let's discuss your idea and find the right solution for your project.",
    cta: "Contact Me",
    meeting: "Book a Meeting",
  },
  bn: {
    label: "আপনার যা জানা প্রয়োজন",
    title: "সাধারণ কিছু",
    highlight: "প্রশ্ন ও উত্তর।",
    description:
      "আমার সার্ভিস, প্রযুক্তি এবং কাজের পদ্ধতি সম্পর্কে কিছু সাধারণ প্রশ্নের উত্তর এখানে দেওয়া হয়েছে।",
    faqs: [
      {
        question: "আপনি কোন কোন Technology ব্যবহার করেন?",
        answer:
          "আমি HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express.js, Supabase, PostgreSQL এবং MongoDB নিয়ে কাজ করি।",
      },
      {
        question: "আপনি কি Responsive Website তৈরি করতে পারেন?",
        answer:
          "হ্যাঁ। আমি এমন Responsive Website তৈরির চেষ্টা করি, যা Mobile, Tablet, Laptop এবং Desktop-এ সুন্দরভাবে কাজ করে।",
      },
      {
        question: "আপনি কি Full Stack Web Application তৈরি করতে পারেন?",
        answer:
          "হ্যাঁ। উপযুক্ত Technology ব্যবহার করে Frontend, Backend, API, Database Integration এবং Authentication নিয়ে কাজ করতে পারি।",
      },
      {
        question: "একটি Project তৈরি করতে কত সময় লাগে?",
        answer:
          "এটি Project-এর Features, Complexity এবং Requirements-এর ওপর নির্ভর করে। আপনার ধারণা ও প্রয়োজনীয় বিষয়গুলো জানার পর সম্ভাব্য সময় জানাতে পারব।",
      },
      {
        question: "একটি Project-এর জন্য কত টাকা চার্জ করেন?",
        answer:
          "Project-এর পরিধি, Features এবং Complexity অনুযায়ী মূল্য নির্ধারণ করা হয়। মূল্য জানানোর আগে আমি Project-এর Requirements বুঝে নিতে চাই।",
      },
      {
        question: "আপনার সঙ্গে Project নিয়ে কীভাবে আলোচনা করব?",
        answer:
          "আপনি Email, WhatsApp অথবা Calendly-এর মাধ্যমে ৩০ মিনিটের একটি Meeting বুক করে আমার সঙ্গে আলোচনা করতে পারেন।",
      },
    ],
    bottomTitle: "এখনো কি কোনো প্রশ্ন আছে?",
    bottomDescription:
      "আপনার ধারণা নিয়ে আলোচনা করি এবং Project-এর জন্য উপযুক্ত সমাধান খুঁজে বের করি।",
    cta: "যোগাযোগ করুন",
    meeting: "মিটিং বুক করুন",
  },
};

export default function FAQ() {
  const { language } = useLanguage();
  const t = content[language];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="section-padding relative overflow-hidden bg-[#071A17] text-[#ECFDF5]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="site-container relative z-10">
        {/* ================= HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span className="section-label inline-flex items-center gap-2">
            <Sparkles size={15} />
            {t.label}
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {t.title} <span className="gradient-text">{t.highlight}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* ================= FAQ ACCORDION ================= */}

        <div className="mx-auto max-w-3xl space-y-4">
          {t.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;
            const questionId = `faq-question-${index}`;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-emerald-500/50 bg-[#102923] shadow-[0_0_30px_rgba(16,185,129,0.08)]"
                    : "border-[#24443A] bg-[#102923]/60 hover:border-emerald-500/30 hover:bg-[#102923]"
                }`}
              >
                {/* Question */}

                <h2>
                  <button
                    id={questionId}
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-emerald-400 sm:p-6"
                  >
                    <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                      {/* Number */}

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-all duration-300 sm:h-11 sm:w-11 ${
                          isOpen
                            ? "bg-emerald-500 text-[#071A17]"
                            : "bg-[#183D32] text-emerald-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Question text */}

                      <span
                        className={`text-sm font-semibold leading-6 transition-colors sm:text-base ${
                          isOpen ? "text-emerald-400" : "text-[#ECFDF5]"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>

                    {/* Arrow */}

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-emerald-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h2>

                {/* Answer */}

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mx-4 border-t border-[#24443A] sm:mx-6">
                        <p className="py-5 pl-0 text-sm leading-7 text-[#A7BDB5] sm:pl-[3.75rem]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#102923] p-7 text-center sm:mt-16 sm:p-12"
        >
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/10 blur-[80px]" />

          <div className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-emerald-500/10 blur-[80px]" />

          <div className="relative z-10">
            {/* Icon */}

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <CircleHelp size={28} />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#ECFDF5] sm:text-3xl">
              {t.bottomTitle}
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.bottomDescription}
            </p>

            {/* Buttons */}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#071A17] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400"
              >
                <MessageCircle size={17} />

                {t.cta}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/book-meeting"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#315348] bg-[#183D32]/50 px-5 py-3 text-sm font-semibold text-[#ECFDF5] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:text-emerald-400"
              >
                <CalendarDays size={17} />

                {t.meeting}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
