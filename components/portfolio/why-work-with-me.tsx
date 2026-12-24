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
} from "lucide-react";

import Link from "next/link";
import { useLanguage } from "./language-provider";

const pageContent = {
  en: {
    label: "WHY WORK WITH ME",
    title: "More Than Just",
    highlight: "Writing Code",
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
    approachTitle: "My Development Approach",
    approachDescription:
      "I believe good development starts with understanding and ends with delivering something useful.",
    approaches: [
      "Understand your goals and project requirements.",
      "Plan a practical and suitable technical solution.",
      "Build the application with attention to quality and usability.",
      "Test the functionality and refine the experience.",
    ],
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
    title: "শুধু কোড লেখা নয়,",
    highlight: "সমাধান তৈরি",
    description:
      "একটি ভালো ওয়েবসাইট তৈরি করা মানে শুধু কোড লেখা নয়। এর জন্য প্রয়োজন আপনার প্রয়োজন বোঝা, সমস্যার সমাধান করা এবং ব্যবহারকারীদের জন্য কার্যকর অভিজ্ঞতা তৈরি করা।",
    reasonsTitle: "আমার কাছ থেকে যা আশা করতে পারেন",
    reasonsDescription:
      "একটি ওয়েব ডেভেলপমেন্ট প্রজেক্টে যেসব বিষয় গুরুত্বপূর্ণ, সেগুলোর ওপর আমি গুরুত্ব দিই।",
    reasons: [
      {
        icon: Code2,
        title: "পরিচ্ছন্ন ও রক্ষণাবেক্ষণযোগ্য কোড",
        description:
          "আমি এমনভাবে কোড লেখার চেষ্টা করি, যাতে সেটি সহজে পড়া, বোঝা এবং ভবিষ্যতে পরিবর্তন করা যায়।",
      },
      {
        icon: Lightbulb,
        title: "সমস্যা সমাধানের মানসিকতা",
        description:
          "শুধু কোড লেখা নয়, আগে সমস্যাটি ভালোভাবে বোঝার চেষ্টা করি এবং তারপর উপযুক্ত সমাধান খুঁজি।",
      },
      {
        icon: MessageSquare,
        title: "স্পষ্ট যোগাযোগ",
        description:
          "প্রজেক্ট শুরু করার আগে প্রয়োজনীয় বিষয়গুলো আলোচনা করা এবং কাজের অগ্রগতি জানানোকে গুরুত্ব দিই।",
      },
      {
        icon: Smartphone,
        title: "রেসপনসিভ ডেভেলপমেন্ট",
        description:
          "মোবাইল, ট্যাবলেট এবং ডেস্কটপ—সব ধরনের স্ক্রিনে ভালোভাবে কাজ করে এমন ইন্টারফেস তৈরিতে গুরুত্ব দিই।",
      },
      {
        icon: ShieldCheck,
        title: "বিস্তারিত বিষয়ের প্রতি মনোযোগ",
        description:
          "ফাংশনালিটি, ব্যবহারযোগ্যতা, ডিজাইনের সামঞ্জস্য এবং সামগ্রিক User Experience-এর দিকে খেয়াল রাখি।",
      },
      {
        icon: Rocket,
        title: "নিয়মিত উন্নতি",
        description:
          "আধুনিক প্রযুক্তি শেখা এবং বাস্তব প্রজেক্টের মাধ্যমে নিজের দক্ষতা উন্নত করার চেষ্টা করি।",
      },
    ],
    approachTitle: "আমার কাজের পদ্ধতি",
    approachDescription:
      "আমি বিশ্বাস করি, ভালো ডেভেলপমেন্ট শুরু হয় প্রয়োজন বোঝার মাধ্যমে এবং শেষ হয় কার্যকর সমাধান তৈরির মাধ্যমে।",
    approaches: [
      "আপনার লক্ষ্য ও প্রজেক্টের প্রয়োজনীয়তা বোঝা।",
      "বাস্তবসম্মত ও উপযুক্ত টেকনিক্যাল সমাধনা পরিকল্পনা করা।",
      "কোডের মান ও ব্যবহারযোগ্যতার দিকে খেয়াল রেখে তৈরি করা।",
      "ফাংশনালিটি পরীক্ষা করা এবং প্রয়োজনীয় উন্নতি করা।",
    ],
    techTitle: "যেসব প্রযুক্তি নিয়ে কাজ করি",
    techDescription:
      "ওয়েব অ্যাপ্লিকেশন তৈরির জন্য আধুনিক টুলস ও প্রযুক্তি ব্যবহার করি।",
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
      "চলুন আপনার আইডিয়া ও প্রয়োজনীয়তা নিয়ে আলোচনা করি এবং একসাথে কাজ করার সুযোগ খুঁজে দেখি।",
    contact: "আলোচনা করুন",
    meeting: "মিটিং বুক করুন",
    back: "হোমে ফিরে যান",
  },
};

export default function WhyWorkWithMe() {
  const { language } = useLanguage();
  const t = pageContent[language];

  return (
    <main className="min-h-screen overflow-hidden bg-[#071A17] pb-24 pt-32 text-[#ECFDF5]">
      <div className="site-container">
        {/* Hero */}
        <motion.section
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
        </motion.section>

        {/* Reasons */}
        <section className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">{t.reasonsTitle}</span>

            <p className="mt-5 text-sm leading-7 text-[#A7BDB5]">
              {t.reasonsDescription}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.article
                  key={reason.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1,
                  }}
                  className="group border border-[#24443A] bg-[#102923] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399] transition-colors group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">{reason.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-[#A7BDB5]">
                    {reason.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Development Approach */}
        <section className="mt-24 grid items-start gap-12 lg:grid-cols-2">
          <div>
            <span className="section-label">{t.approachTitle}</span>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
              {t.approachTitle}
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#A7BDB5]">
              {t.approachDescription}
            </p>
          </div>

          <div className="space-y-4">
            {t.approaches.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-4 border border-[#24443A] bg-[#102923] p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#10B981]/30 bg-[#10B981]/10 text-sm font-bold text-[#34D399]">
                  0{index + 1}
                </span>

                <p className="pt-1 text-sm leading-7 text-[#ECFDF5]">{item}</p>

                <CheckCircle2
                  size={18}
                  className="ml-auto mt-1 shrink-0 text-[#34D399]"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technologies */}
        <section className="mt-24 border border-[#24443A] bg-[#102923] p-7 sm:p-10">
          <div className="flex items-center gap-3">
            <Target className="text-[#34D399]" size={25} />
            <h2 className="text-2xl font-bold">{t.techTitle}</h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-[#A7BDB5]">
            {t.techDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {t.technologies.map((technology) => (
              <span
                key={technology}
                className="border border-[#24443A] bg-[#071A17] px-4 py-3 text-sm font-medium text-[#A7BDB5] transition hover:border-[#10B981] hover:text-[#34D399]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 border border-[#10B981]/30 bg-[#102923] p-8 text-center sm:p-12"
        >
          <Users size={32} className="mx-auto text-[#34D399]" />

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">{t.ctaTitle}</h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#A7BDB5]">
            {t.ctaDescription}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-[#10B981] px-6 py-4 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
            >
              {t.contact}
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/book-meeting"
              className="inline-flex items-center gap-2 border border-[#10B981]/40 px-6 py-4 text-sm font-semibold text-[#34D399] transition hover:bg-[#10B981]/10"
            >
              {t.meeting}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
