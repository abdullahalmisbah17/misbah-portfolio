/* eslint-disable @next/next/no-html-link-for-pages */

"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  CircleHelp,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "GOT QUESTIONS?",
    title: "Frequently Asked",
    highlight: "Questions",
    description:
      "Here are some common questions about my services, workflow, and development process.",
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
    cta: "Ask Me Anything",
  },
  bn: {
    label: "আপনার কি কোনো প্রশ্ন আছে?",
    title: "সাধারণ কিছু",
    highlight: "প্রশ্ন ও উত্তর",
    description:
      "আমার সার্ভিস, কাজের পদ্ধতি এবং ডেভেলপমেন্ট সম্পর্কে কিছু সাধারণ প্রশ্নের উত্তর এখানে দেওয়া হয়েছে।",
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
    cta: "আমাকে প্রশ্ন করুন",
  },
};

export default function FAQ() {
  const { language } = useLanguage();
  const t = content[language];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [language]);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="section-padding relative overflow-hidden bg-[#071A17] text-[#ECFDF5]"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="site-container relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="section-label">{t.label}</span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t.title} <span className="gradient-text">{t.highlight}</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl space-y-4">
          {t.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                className={`overflow-hidden border transition-all duration-300 ${
                  isOpen
                    ? "border-emerald-500/50 bg-[#102923]"
                    : "border-[#24443A] bg-[#102923]/70 hover:border-emerald-500/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center text-xs font-bold transition-colors ${
                        isOpen
                          ? "bg-emerald-500 text-[#071A17]"
                          : "bg-[#183D32] text-emerald-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-semibold leading-6 text-[#ECFDF5] sm:text-base">
                      {faq.question}
                    </span>
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-emerald-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="border-t border-[#24443A] px-5 pb-6 pt-5 pl-[4.5rem] text-sm leading-7 text-[#A7BDB5] sm:px-6 sm:pl-[5.5rem]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-14 max-w-3xl border border-emerald-500/20 bg-[#102923] p-7 text-center sm:p-9"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <CircleHelp size={25} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-[#ECFDF5]">
            {t.bottomTitle}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#A7BDB5]">
            {t.bottomDescription}
          </p>

          <a
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#071A17] transition-colors hover:bg-emerald-400"
          >
            <MessageCircle size={17} />
            {t.cta}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
