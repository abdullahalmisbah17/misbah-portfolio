"use client";

import type { MouseEvent, MouseEventHandler, ReactNode } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  LockKeyhole,
} from "lucide-react";

import { personalInfo } from "@/lib/site-data";
import { useLanguage } from "./language-provider";

export default function Footer() {
  const { language } = useLanguage();
  const pathname = usePathname();

  const currentYear = new Date().getFullYear();

  const handleSectionNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const [targetPath, hash] = href.split("#");

    if (!hash) return;
    if (pathname !== (targetPath || "/")) return;

    const target = document.getElementById(hash);

    if (!target) return;

    event.preventDefault();

    window.history.pushState(null, "", href);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const content = {
    en: {
      available: "AVAILABLE FOR NEW PROJECTS",
      ctaTitle: "Have an idea in mind?",
      ctaHighlight: "Let's build it together.",
      ctaDescription:
        "I'm always excited to work on meaningful projects and turn great ideas into digital experiences.",
      startProject: "Start a Project",
      brandDescription:
        "I'm Abdullah Al Misbah, a Full Stack Web Developer passionate about building modern, responsive, and user-friendly web applications.",
      role: "FULL STACK WEB DEVELOPER",
      explore: "Explore",
      more: "Discover More",
      contactTitle: "Let's Connect",
      home: "Home",
      about: "About Me",
      skills: "My Skills",
      projects: "Projects",
      services: "Services",
      contact: "Contact",
      journey: "My Journey",
      process: "Work Process",
      faq: "FAQ",
      whyMe: "Why Work With Me",
      meeting: "Book a Meeting",
      admin: "Admin Login",
      location: "Dhaka, Bangladesh",
      rights: "All rights reserved.",
      madeWith: "Designed & developed with",
      backToTop: "Back to top",
    },

    bn: {
      available: "নতুন প্রজেক্টের জন্য প্রস্তুত",
      ctaTitle: "আপনার কি কোনো আইডিয়া আছে?",
      ctaHighlight: "চলুন একসাথে তৈরি করি।",
      ctaDescription:
        "অর্থবহ প্রজেক্টে কাজ করতে এবং চমৎকার আইডিয়াকে বাস্তব ডিজিটাল অভিজ্ঞতায় রূপ দিতে আমি সবসময় আগ্রহী।",
      startProject: "প্রজেক্ট শুরু করুন",
      brandDescription:
        "আমি আব্দুল্লাহ আল মিসবাহ। একজন ফুল স্ট্যাক ওয়েব ডেভেলপার হিসেবে আধুনিক, রেসপনসিভ এবং ব্যবহারবান্ধব ওয়েব অ্যাপ্লিকেশন তৈরি করতে ভালোবাসি।",
      role: "ফুল স্ট্যাক ওয়েব ডেভেলপার",
      explore: "এক্সপ্লোর করুন",
      more: "আরও জানুন",
      contactTitle: "যোগাযোগ করুন",
      home: "হোম",
      about: "আমার সম্পর্কে",
      skills: "দক্ষতা",
      projects: "প্রজেক্ট",
      services: "সেবাসমূহ",
      contact: "যোগাযোগ",
      journey: "আমার যাত্রা",
      process: "কাজের প্রক্রিয়া",
      faq: "প্রশ্নোত্তর",
      whyMe: "আমার সাথে কেন কাজ করবেন",
      meeting: "মিটিং বুক করুন",
      admin: "অ্যাডমিন লগইন",
      location: "ঢাকা, বাংলাদেশ",
      rights: "সর্বস্বত্ব সংরক্ষিত।",
      madeWith: "তৈরি করা হয়েছে",
      backToTop: "উপরে ফিরে যান",
    },
  };

  const t = content[language];

  const exploreLinks = [
    { label: t.home, href: "/#home" },
    { label: t.about, href: "/#about" },
    { label: t.skills, href: "/#skills" },
    { label: t.projects, href: "/#projects" },
    { label: t.services, href: "/#services" },
    { label: t.contact, href: "/#contact" },
  ];

  const moreLinks = [
    { label: t.journey, href: "/journey" },
    { label: t.whyMe, href: "/why-work-with-me" },
    { label: t.process, href: "/work-process" },
    { label: t.faq, href: "/faq" },
    { label: t.meeting, href: "/book-meeting" },
  ];

  const socialLinks = [
    {
      label: "GitHub",
      href: personalInfo.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: personalInfo.linkedin,
      icon: Linkedin,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/${personalInfo.whatsapp}`,
      icon: MessageCircle,
    },
  ];

  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden border-t border-[#24443A] bg-[#071A17]"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#10B981]/[0.06] blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#10B981]/[0.05] blur-[120px]" />

      <div className="site-container relative">
        {/* CTA Section */}
        <div className="relative py-12 sm:py-14">
          <div className="relative overflow-hidden rounded-2xl border border-[#10B981]/20 bg-gradient-to-br from-[#102923] via-[#0C241E] to-[#102923] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#10B981]/10 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-28 left-1/3 h-60 w-60 rounded-full bg-[#34D399]/[0.07] blur-[80px]" />

            <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#34D399]/20 bg-[#10B981]/10 px-3 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                  </span>

                  <span className="text-[10px] font-bold tracking-[2px] text-[#34D399]">
                    {t.available}
                  </span>
                </div>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#ECFDF5] sm:text-4xl lg:text-5xl">
                  {t.ctaTitle}

                  <span className="mt-2 block bg-gradient-to-r from-[#34D399] to-[#10B981] bg-clip-text text-transparent">
                    {t.ctaHighlight}
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#A7BDB5] sm:text-base">
                  {t.ctaDescription}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/book-meeting"
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#071A17] shadow-lg shadow-[#10B981]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#34D399] hover:shadow-[#10B981]/20"
                >
                  {t.startProject}

                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#071A17]/10 transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/#home"
              onClick={(event) => handleSectionNavigation(event, "/#home")}
              aria-label="Abdullah Al Misbah - Home"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-lg font-black text-[#34D399] transition-all duration-300 group-hover:border-[#10B981] group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                AM
              </div>

              <div>
                <h3 className="text-base font-bold tracking-wide text-[#ECFDF5]">
                  Abdullah Al Misbah
                </h3>

                <p className="mt-1 text-[9px] font-bold tracking-[2px] text-[#34D399]">
                  {t.role}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#A7BDB5]">
              {t.brandDescription}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[#24443A] bg-[#102923]/60 text-[#A7BDB5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/50 hover:bg-[#10B981]/10 hover:text-[#34D399]"
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                );
              })}
            </div>

            {/* Tech Label */}
            <div className="mt-6 flex items-center gap-2 text-xs text-[#6F9184]">
              <Code2 size={15} className="text-[#34D399]" />
              <span>Building for the web, one idea at a time.</span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <FooterHeading>{t.explore}</FooterHeading>

            <div className="mt-5 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  {...link}
                  onClick={(event) => handleSectionNavigation(event, link.href)}
                />
              ))}
            </div>
          </div>

          {/* More Links */}
          <div className="lg:col-span-2">
            <FooterHeading>{t.more}</FooterHeading>

            <div className="mt-5 flex flex-col gap-3">
              {moreLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}

              {/* Admin Login */}
              <Link
                href="/admin"
                className="group mt-2 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#6F9184] transition-colors duration-300 hover:text-[#34D399]"
              >
                <LockKeyhole
                  size={14}
                  className="text-[#34D399] transition-transform duration-300 group-hover:scale-110"
                />

                {t.admin}
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <FooterHeading>{t.contactTitle}</FooterHeading>

            <div className="mt-5 flex flex-col gap-4">
              <ContactItem
                icon={<Mail size={17} />}
                href={`mailto:${personalInfo.email}`}
                value={personalInfo.email}
              />

              <ContactItem
                icon={<Phone size={17} />}
                href={`tel:${personalInfo.phone}`}
                value={personalInfo.phone}
              />

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#24443A] bg-[#102923] text-[#34D399]">
                  <MapPin size={17} />
                </span>

                <div className="pt-1">
                  <p className="text-sm text-[#A7BDB5]">{t.location}</p>
                </div>
              </div>
            </div>

            <Link
              href="/book-meeting"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] transition-colors hover:text-[#ECFDF5]"
            >
              {t.meeting}

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#24443A] py-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-xs leading-6 text-[#7F9B90] sm:text-left">
              © {currentYear} Abdullah Al Misbah. {t.rights}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#7F9B90]">
              {t.madeWith}

              <Sparkles size={14} className="text-[#34D399]" />

              <span className="font-semibold text-[#34D399]">
                Passion & Code
              </span>
            </div>

            {/* Back To Top */}
            <button
              type="button"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });

                if (window.location.hash) {
                  window.history.replaceState(
                    null,
                    "",
                    window.location.pathname + window.location.search,
                  );
                }
              }}
              aria-label={t.backToTop}
              className="group inline-flex items-center gap-3 rounded-full border border-[#24443A] bg-[#102923]/60 py-2 pl-4 pr-2 text-xs font-semibold text-[#A7BDB5] transition-all duration-300 hover:border-[#10B981]/50 hover:text-[#34D399]"
            >
              {t.backToTop}

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981]/10 text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                <ArrowUp size={15} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Footer Heading */
function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 text-sm font-bold text-[#ECFDF5]">
      <span className="h-5 w-1 rounded-full bg-[#10B981]" />
      {children}
    </h4>
  );
}

/* Footer Link */
function FooterLink({
  label,
  href,
  onClick,
}: {
  label: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex w-fit items-center gap-2 text-sm text-[#8DA99C] transition-all duration-300 hover:translate-x-1 hover:text-[#34D399]"
    >
      <ArrowUpRight
        size={13}
        className="text-[#34D399] opacity-0 transition-all duration-300 group-hover:opacity-100"
      />

      {label}
    </Link>
  );
}

/* Contact Item */
function ContactItem({
  icon,
  href,
  value,
}: {
  icon: ReactNode;
  href: string;
  value: string;
}) {
  return (
    <a href={href} className="group flex min-w-0 items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#24443A] bg-[#102923] text-[#34D399] transition-all duration-300 group-hover:border-[#10B981]/50 group-hover:bg-[#10B981]/10">
        {icon}
      </span>

      <span className="break-all text-sm text-[#A7BDB5] transition-colors duration-300 group-hover:text-[#34D399]">
        {value}
      </span>
    </a>
  );
}
