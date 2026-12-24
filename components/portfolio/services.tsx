"use client";

import { motion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  ShoppingCart,
  Globe,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "WHAT I OFFER",
    title: "Services & Solutions",
    subtitle:
      "I build practical digital solutions that help businesses establish their online presence and deliver better experiences to their customers.",

    services: [
      {
        title: "Custom Website Development",
        description:
          "Professional, responsive websites designed to represent your brand, communicate your message, and provide a great experience across all devices.",
        features: [
          "Business & Portfolio Websites",
          "Landing Page Development",
          "Responsive & Modern UI",
        ],
        icon: MonitorSmartphone,
        number: "01",
        tag: "Modern Web Design",
      },
      {
        title: "E-commerce Development",
        description:
          "Functional online stores with product management, shopping cart, and checkout experiences to help businesses sell products online.",
        features: [
          "Product & Category Management",
          "Shopping Cart & Checkout",
          "Payment Gateway Integration",
        ],
        icon: ShoppingCart,
        number: "02",
        tag: "Online Store",
      },
      {
        title: "Full Stack Web Applications",
        description:
          "Complete web applications combining interactive frontend experiences with backend functionality, authentication, and database integration.",
        features: [
          "Frontend & Backend Integration",
          "Authentication & User Management",
          "Database & REST API Integration",
        ],
        icon: Code2,
        number: "03",
        tag: "Complete Solutions",
      },
      {
        title: "WordPress Website Development",
        description:
          "User-friendly WordPress websites with customizable layouts that make it easier to manage and update your website content.",
        features: [
          "Business & Personal Websites",
          "WordPress Customization",
          "Responsive Website Layouts",
        ],
        icon: Globe,
        number: "04",
        tag: "WordPress Solutions",
      },
    ],

    discuss: "Discuss This Service",
    ctaTitle: "Have an idea for your next project?",
    ctaDescription:
      "Let's discuss your requirements and find the right solution to bring your idea to life.",
    ctaButton: "Start a Conversation",
    note: "Every project starts with understanding your goals.",
  },

  bn: {
    label: "আমার সেবাসমূহ",
    title: "আপনার জন্য যেসব সমাধান দিতে পারি",
    subtitle:
      "আপনার ব্যবসার অনলাইন উপস্থিতি তৈরি এবং গ্রাহকদের উন্নত অভিজ্ঞতা দিতে কার্যকর ও আধুনিক ডিজিটাল সমাধান তৈরি করি।",

    services: [
      {
        title: "কাস্টম ওয়েবসাইট ডেভেলপমেন্ট",
        description:
          "আপনার ব্র্যান্ডের পরিচয় তুলে ধরতে এবং সব ডিভাইসে সুন্দর অভিজ্ঞতা দিতে আধুনিক ও রেসপনসিভ ওয়েবসাইট তৈরি।",
        features: [
          "বিজনেস ও পোর্টফোলিও ওয়েবসাইট",
          "ল্যান্ডিং পেজ ডেভেলপমেন্ট",
          "রেসপনসিভ ও আধুনিক UI",
        ],
        icon: MonitorSmartphone,
        number: "01",
        tag: "আধুনিক ওয়েব ডিজাইন",
      },
      {
        title: "ই-কমার্স ডেভেলপমেন্ট",
        description:
          "অনলাইনে পণ্য বিক্রির জন্য প্রোডাক্ট ম্যানেজমেন্ট, শপিং কার্ট এবং চেকআউট সুবিধাসহ কার্যকর অনলাইন স্টোর তৈরি।",
        features: [
          "প্রোডাক্ট ও ক্যাটাগরি ম্যানেজমেন্ট",
          "শপিং কার্ট ও চেকআউট",
          "পেমেন্ট গেটওয়ে ইন্টিগ্রেশন",
        ],
        icon: ShoppingCart,
        number: "02",
        tag: "অনলাইন স্টোর",
      },
      {
        title: "ফুল স্ট্যাক ওয়েব অ্যাপ্লিকেশন",
        description:
          "ইন্টারঅ্যাকটিভ ফ্রন্টএন্ড, ব্যাকএন্ড ফাংশনালিটি, অথেনটিকেশন এবং ডেটাবেজ ইন্টিগ্রেশনসহ সম্পূর্ণ ওয়েব অ্যাপ্লিকেশন তৈরি।",
        features: [
          "ফ্রন্টএন্ড ও ব্যাকএন্ড ইন্টিগ্রেশন",
          "অথেনটিকেশন ও ইউজার ম্যানেজমেন্ট",
          "ডেটাবেজ ও REST API ইন্টিগ্রেশন",
        ],
        icon: Code2,
        number: "03",
        tag: "সম্পূর্ণ ওয়েব সমাধান",
      },
      {
        title: "WordPress ওয়েবসাইট ডেভেলপমেন্ট",
        description:
          "সহজে কনটেন্ট আপডেট ও ম্যানেজ করার সুবিধাসহ কাস্টমাইজযোগ্য এবং রেসপনসিভ WordPress ওয়েবসাইট তৈরি।",
        features: [
          "বিজনেস ও পার্সোনাল ওয়েবসাইট",
          "WordPress কাস্টমাইজেশন",
          "রেসপনসিভ ওয়েবসাইট লেআউট",
        ],
        icon: Globe,
        number: "04",
        tag: "WordPress সমাধান",
      },
    ],

    discuss: "এই সার্ভিস নিয়ে আলোচনা করুন",
    ctaTitle: "আপনার কি নতুন কোনো প্রজেক্টের পরিকল্পনা আছে?",
    ctaDescription:
      "আপনার প্রয়োজন নিয়ে আলোচনা করি এবং আইডিয়াটি বাস্তবায়নের উপযুক্ত সমাধান খুঁজে বের করি।",
    ctaButton: "আলোচনা শুরু করুন",
    note: "প্রতিটি প্রজেক্ট শুরু হয় আপনার লক্ষ্য বোঝার মাধ্যমে।",
  },
};

export default function Services() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#102923]/40 pt-10 pb-14 sm:pt-12 sm:pb-16"
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#10B981]/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#10B981]/5 blur-[120px]" />

      <div className="site-container relative z-10">
        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <span className="section-label">{t.label}</span>

          <h2 className="mt-4 text-3xl font-bold text-[#ECFDF5] sm:text-4xl md:text-5xl">
            {t.title}
            <span className="gradient-text">.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Services Grid */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden border border-[#24443A] bg-[#071A17]/80 p-6 transition-all duration-300 hover:border-[#10B981]/70 sm:p-7"
              >
                {/* Hover Background */}

                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#10B981]/0 blur-3xl transition-all duration-500 group-hover:bg-[#10B981]/10" />

                <div className="relative z-10">
                  {/* Top Row */}

                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      className="flex h-12 w-12 items-center justify-center border border-[#10B981]/40 bg-[#183D32] text-[#34D399] transition-colors duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]"
                    >
                      <Icon size={24} strokeWidth={1.6} />
                    </motion.div>

                    <span className="text-3xl font-bold text-[#34D399]/10">
                      {service.number}
                    </span>
                  </div>

                  {/* Service Tag */}

                  <div className="mt-5 flex items-center gap-2">
                    <Sparkles size={13} className="text-[#34D399]" />
                    <span className="text-xs font-medium tracking-wide text-[#34D399]">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title */}

                  <h3 className="mt-3 text-xl font-bold text-[#ECFDF5] transition-colors duration-300 group-hover:text-[#34D399] sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-3 min-h-[80px] text-sm leading-7 text-[#A7BDB5]">
                    {service.description}
                  </p>

                  {/* Features */}

                  <div className="mt-5 space-y-2.5 border-t border-[#24443A] pt-5">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#A7BDB5]"
                      >
                        <Check size={15} className="shrink-0 text-[#34D399]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Discuss Link */}

                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] transition-all duration-300 hover:gap-4"
                  >
                    {t.discuss}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 overflow-hidden border border-[#24443A] bg-[#071A17] p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#10B981]/10 blur-[100px]" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-lg font-bold text-[#ECFDF5] sm:text-xl">
                {t.ctaTitle}
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-7 text-[#A7BDB5]">
                {t.ctaDescription}
              </p>

              <p className="mt-3 text-xs text-[#34D399]">{t.note}</p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] transition-all duration-300 hover:bg-[#34D399] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
            >
              {t.ctaButton}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
