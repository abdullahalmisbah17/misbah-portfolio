"use client";

import { motion } from "framer-motion";
import {
  MessageSquareQuote,
  MessageCircle,
  Star,
  ArrowUpRight,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "CLIENT FEEDBACK",
    title: "Your Feedback",
    highlight: "Matters",
    description:
      "Every collaboration is an opportunity to learn, improve, and build something meaningful.",
    badge: "Building meaningful connections",
    emptyTitle: "Your feedback could be featured here.",
    emptyDescription:
      "I believe honest feedback helps build trust and encourages continuous improvement. After our first collaboration, your experience and feedback may become part of this section.",
    points: [
      "Honest communication",
      "Continuous improvement",
      "Long-term relationships",
    ],
    cta: "Let's Work Together",
    footer: "Every great collaboration starts with a conversation.",
  },
  bn: {
    label: "ক্লায়েন্টের মতামত",
    title: "আপনার মতামত",
    highlight: "আমার কাছে গুরুত্বপূর্ণ",
    description:
      "প্রতিটি একসঙ্গে কাজ করার অভিজ্ঞতা নতুন কিছু শেখার, উন্নতি করার এবং অর্থবহ কিছু তৈরি করার সুযোগ।",
    badge: "অর্থবহ সম্পর্ক গড়ে তোলা",
    emptyTitle: "আপনার মতামত এখানে যুক্ত হতে পারে।",
    emptyDescription:
      "আমি বিশ্বাস করি, সৎ মতামত বিশ্বাস তৈরি করতে এবং প্রতিনিয়ত উন্নতি করতে সাহায্য করে। আমাদের প্রথম কাজের অভিজ্ঞতার পর আপনার মতামত এই Section-এ যুক্ত হতে পারে।",
    points: ["সৎ যোগাযোগ", "ক্রমাগত উন্নতি", "দীর্ঘমেয়াদি সম্পর্ক"],
    cta: "একসঙ্গে কাজ শুরু করি",
    footer: "প্রতিটি ভালো কাজের শুরু হয় একটি আলোচনার মাধ্যমে।",
  },
};

export default function ClientFeedback() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section
      id="client-feedback"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="section-label">{t.label}</span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t.title} <span className="gradient-text">{t.highlight}</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#24443A] bg-[#102923] p-8 text-center sm:p-12"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <MessageSquareQuote size={30} />
            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-xs font-medium text-emerald-400">
              <Sparkles size={14} />
              {t.badge}
            </div>

            <h3 className="mt-6 text-xl font-bold text-[#ECFDF5] sm:text-2xl">
              {t.emptyTitle}
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-[#A7BDB5]">
              {t.emptyDescription}
            </p>

            <div className="my-8 flex flex-wrap justify-center gap-3">
              {t.points.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 rounded-full border border-[#24443A] bg-[#071A17] px-4 py-2 text-xs text-[#ECFDF5]"
                >
                  <Star size={13} className="text-emerald-400" />
                  {point}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-[#071A17] transition-all duration-300 hover:bg-emerald-400"
            >
              {t.cta}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center"
        >
          <div className="flex items-center gap-2 text-emerald-400">
            <HeartHandshake size={20} />
            <MessageCircle size={18} />
          </div>

          <p className="text-sm text-[#A7BDB5]">{t.footer}</p>
        </motion.div>
      </div>
    </section>
  );
}
