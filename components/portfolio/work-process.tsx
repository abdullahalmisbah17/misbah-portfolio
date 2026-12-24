"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  Code2,
  Rocket,
  ArrowUpRight,
  Check,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "HOW I WORK",
    title: "From Idea to",
    highlight: "Digital Reality.",
    subtitle:
      "A clear and organized process helps turn your ideas into a successful digital product.",
    processTitle: "My Work Process",
    processDescription:
      "Four focused steps from our first conversation to the final delivery.",
    steps: [
      {
        number: "01",
        title: "Discussion & Planning",
        description:
          "First, I understand your idea, goals, requirements, and expectations to create a clear project plan.",
        features: [
          "Understand your requirements",
          "Discuss project goals",
          "Plan the development",
        ],
      },
      {
        number: "02",
        title: "Design & Development",
        description:
          "I build a modern, responsive, and user-friendly website using suitable technologies and clean code.",
        features: [
          "Create the user interface",
          "Develop frontend and backend",
          "Integrate database and APIs",
        ],
      },
      {
        number: "03",
        title: "Testing & Refinement",
        description:
          "I carefully test the application, fix issues, and improve performance to ensure a smooth experience.",
        features: [
          "Test functionality",
          "Fix bugs and errors",
          "Check responsiveness",
        ],
      },
      {
        number: "04",
        title: "Launch & Delivery",
        description:
          "After everything is ready, I deploy the project and deliver the completed website.",
        features: [
          "Deploy the website",
          "Final quality check",
          "Project handover",
        ],
      },
    ],
    bottomTitle: "Have a project in mind?",
    bottomDescription:
      "Let's discuss your idea and turn it into something meaningful.",
    button: "Start a Conversation",
    meeting: "Book a Meeting",
  },

  bn: {
    label: "যেভাবে কাজ করি",
    title: "আপনার আইডিয়া থেকে",
    highlight: "ডিজিটাল বাস্তবতা।",
    subtitle:
      "একটি সুন্দর ও পরিকল্পিত প্রক্রিয়ার মাধ্যমে আপনার আইডিয়াকে সফল ডিজিটাল প্রোডাক্টে রূপ দিতে চাই।",
    processTitle: "আমার কাজের প্রক্রিয়া",
    processDescription:
      "প্রথম আলোচনা থেকে চূড়ান্ত ডেলিভারি পর্যন্ত চারটি গুরুত্বপূর্ণ ধাপ।",
    steps: [
      {
        number: "01",
        title: "আলোচনা ও পরিকল্পনা",
        description:
          "প্রথমে আপনার আইডিয়া, লক্ষ্য, প্রয়োজনীয়তা এবং প্রত্যাশা বুঝে একটি পরিষ্কার পরিকল্পনা তৈরি করি।",
        features: [
          "আপনার প্রয়োজন বোঝা",
          "প্রজেক্টের লক্ষ্য নির্ধারণ",
          "ডেভেলপমেন্ট পরিকল্পনা",
        ],
      },
      {
        number: "02",
        title: "ডিজাইন ও ডেভেলপমেন্ট",
        description:
          "আধুনিক প্রযুক্তি ও পরিষ্কার কোড ব্যবহার করে সুন্দর, রেসপনসিভ এবং ব্যবহারবান্ধব ওয়েবসাইট তৈরি করি।",
        features: [
          "ইউজার ইন্টারফেস তৈরি",
          "Frontend ও Backend ডেভেলপমেন্ট",
          "Database ও API সংযুক্ত করা",
        ],
      },
      {
        number: "03",
        title: "টেস্টিং ও পরিমার্জন",
        description:
          "ওয়েবসাইট ভালোভাবে পরীক্ষা করি, সমস্যা সমাধান করি এবং পারফরম্যান্স উন্নত করি।",
        features: [
          "ফাংশনালিটি পরীক্ষা",
          "Bug ও Error সমাধান",
          "রেসপনসিভনেস যাচাই",
        ],
      },
      {
        number: "04",
        title: "লঞ্চ ও ডেলিভারি",
        description:
          "সবকিছু প্রস্তুত হলে ওয়েবসাইট Deploy করি এবং সম্পূর্ণ প্রজেক্ট হস্তান্তর করি।",
        features: [
          "ওয়েবসাইট Deploy",
          "চূড়ান্ত মান যাচাই",
          "প্রজেক্ট হস্তান্তর",
        ],
      },
    ],
    bottomTitle: "আপনার কি কোনো প্রজেক্ট আইডিয়া আছে?",
    bottomDescription:
      "আপনার আইডিয়া নিয়ে আলোচনা করি এবং সেটিকে বাস্তবে রূপ দিই।",
    button: "আলোচনা শুরু করুন",
    meeting: "মিটিং বুক করুন",
  },
};

const icons = [MessageCircle, ClipboardList, Code2, Rocket];

export default function WorkProcess() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071A17] pb-20 pt-28 text-[#ECFDF5] sm:pb-28 sm:pt-36">
      {/* Background glow */}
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
            {t.subtitle}
          </p>

          <a
            href="#process"
            className="mx-auto mt-8 flex h-10 w-10 items-center justify-center rounded-full border border-[#10B981]/25 text-[#34D399] transition hover:border-[#34D399] hover:bg-[#10B981]/10"
            aria-label={t.processTitle}
          >
            <ArrowDown size={18} />
          </a>
        </motion.section>

        {/* Process */}
        <section id="process" className="mt-20 scroll-mt-28 sm:mt-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">{t.label}</span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t.processTitle}
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
              {t.processDescription}
            </p>
          </div>

          <div className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
            {/* Desktop center line */}
            <div
              aria-hidden="true"
              className="absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-[#10B981]/50 via-[#10B981]/25 to-transparent md:block"
            />

            <div className="grid gap-5 md:grid-cols-2 md:gap-6">
              {t.steps.map((step, index) => {
                const Icon = icons[index];

                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 2) * 0.1,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-[#24443A] bg-[#102923]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 hover:bg-[#102923] sm:p-8"
                  >
                    {/* Decorative glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#10B981]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Icon and step number */}
                    <div className="relative flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>

                      <span className="select-none text-5xl font-bold leading-none tracking-tight text-[#24443A] transition-colors duration-300 group-hover:text-[#10B981]/40 sm:text-6xl">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold tracking-tight sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
                      {step.description}
                    </p>

                    <div className="my-6 h-px bg-[#24443A]/70" />

                    <ul className="space-y-4">
                      {step.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-sm text-[#A7BDB5]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#10B981]/20 bg-[#10B981]/10 text-[#34D399]">
                            <Check size={14} strokeWidth={2} />
                          </span>

                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Hover accent */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#10B981] to-[#34D399] transition-all duration-500 group-hover:w-full"
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto mt-20 max-w-5xl overflow-hidden rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#102923] via-[#0B211B] to-[#0D3025] px-6 py-12 text-center sm:mt-28 sm:px-10 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[90px]"
          />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399]">
              <Rocket size={28} strokeWidth={1.8} />
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t.bottomTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base sm:leading-8">
              {t.bottomDescription}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34D399]"
              >
                {t.button}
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
