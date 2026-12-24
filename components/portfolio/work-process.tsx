/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  Code2,
  Rocket,
  ArrowUpRight,
  Check,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "HOW I WORK",
    title: "My Work Process",
    subtitle:
      "A clear and organized process helps turn your ideas into a successful digital product.",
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
  },
  bn: {
    label: "যেভাবে কাজ করি",
    title: "আমার কাজের প্রক্রিয়া",
    subtitle:
      "একটি সুন্দর ও পরিকল্পিত প্রক্রিয়ার মাধ্যমে আপনার আইডিয়াকে সফল ডিজিটাল প্রোডাক্টে রূপ দিতে চাই।",
    steps: [
      {
        number: "01",
        title: "আলোচনা ও পরিকল্পনা",
        description:
          "প্রথমে আপনার আইডিয়া, লক্ষ্য, প্রয়োজনীয়তা এবং প্রত্যাশা বুঝে একটি পরিষ্কার পরিকল্পনা তৈরি করি।",
        features: [
          "আপনার প্রয়োজন বোঝা",
          "প্রজেক্টের লক্ষ্য নির্ধারণ",
          "ডেভেলপমেন্ট পরিকল্পনা",
        ],
      },
      {
        number: "02",
        title: "ডিজাইন ও ডেভেলপমেন্ট",
        description:
          "আধুনিক প্রযুক্তি ও পরিষ্কার কোড ব্যবহার করে সুন্দর, রেসপনসিভ এবং ব্যবহারবান্ধব ওয়েবসাইট তৈরি করি।",
        features: [
          "ইউজার ইন্টারফেস তৈরি",
          "Frontend ও Backend ডেভেলপমেন্ট",
          "Database ও API সংযুক্ত করা",
        ],
      },
      {
        number: "03",
        title: "টেস্টিং ও উন্নয়ন",
        description:
          "ওয়েবসাইট ভালোভাবে পরীক্ষা করি, সমস্যা সমাধান করি এবং পারফরম্যান্স উন্নত করি।",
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
          "সবকিছু প্রস্তুত হলে ওয়েবসাইট Deploy করি এবং সম্পূর্ণ প্রজেক্ট হস্তান্তর করি।",
        features: [
          "ওয়েবসাইট Deploy",
          "চূড়ান্ত মান যাচাই",
          "প্রজেক্ট হস্তান্তর",
        ],
      },
    ],
    bottomTitle: "আপনার কি কোনো প্রজেক্ট আইডিয়া আছে?",
    bottomDescription:
      "আপনার আইডিয়া নিয়ে আলোচনা করি এবং সেটিকে বাস্তবে রূপ দিই।",
    button: "আলোচনা শুরু করুন",
  },
};

const icons = [MessageCircle, ClipboardList, Code2, Rocket];

export default function WorkProcess() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#071A17] pb-24 pt-36">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 bg-[#10B981]/5 blur-[120px]" />

      <div className="site-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="section-label">{t.label}</span>

          <h1 className="mt-5 text-3xl font-bold text-[#ECFDF5] sm:text-4xl lg:text-5xl">
            {t.title}
          </h1>

          <p className="mt-5 text-sm leading-8 text-[#A7BDB5] sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group relative border border-[#24443A] bg-[#102923]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/70 hover:bg-[#102923]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399] transition-colors group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                    <Icon size={23} />
                  </div>

                  <span className="text-4xl font-bold text-[#24443A] transition-colors group-hover:text-[#10B981]/40">
                    {step.number}
                  </span>
                </div>

                <h2 className="mt-7 text-xl font-bold text-[#ECFDF5]">
                  {step.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#A7BDB5]">
                  {step.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {step.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-[#A7BDB5]"
                    >
                      <Check size={16} className="shrink-0 text-[#34D399]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#10B981] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 border border-[#24443A] bg-[#102923]/60 p-8 text-center md:flex-row md:text-left"
        >
          <div>
            <h2 className="text-xl font-bold text-[#ECFDF5]">
              {t.bottomTitle}
            </h2>

            <p className="mt-2 text-sm leading-7 text-[#A7BDB5]">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
          >
            {t.button}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
