/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowUpRight,
  Menu,
  X,
  Globe,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const navigation = {
  en: [
    { label: "Home", href: "/#home", id: "home" },
    { label: "About", href: "/#about", id: "about" },
    { label: "Skills", href: "/#skills", id: "skills" },
    { label: "Projects", href: "/#projects", id: "projects" },
    { label: "Services", href: "/#services", id: "services" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ],
  bn: [
    { label: "হোম", href: "/#home", id: "home" },
    { label: "আমার সম্পর্কে", href: "/#about", id: "about" },
    { label: "দক্ষতা", href: "/#skills", id: "skills" },
    { label: "প্রজেক্ট", href: "/#projects", id: "projects" },
    { label: "সেবাসমূহ", href: "/#services", id: "services" },
    { label: "যোগাযোগ", href: "/#contact", id: "contact" },
  ],
};

const moreNavigation = {
  en: [
    { label: "My Journey", href: "/journey" },
    { label: "Why Work With Me", href: "/why-work-with-me" },
    { label: "Work Process", href: "/work-process" },
    { label: "FAQ", href: "/faq" },
    { label: "Book a Meeting", href: "/book-meeting" },
  ],
  bn: [
    { label: "আমার যাত্রা", href: "/journey" },
    { label: "আমার সাথে কেন কাজ করবেন", href: "/why-work-with-me" },
    { label: "কাজের প্রক্রিয়া", href: "/work-process" },
    { label: "প্রশ্নোত্তর", href: "/faq" },
    { label: "মিটিং বুক করুন", href: "/book-meeting" },
  ],
};

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();

  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const moreRef = useRef<HTMLDivElement>(null);

  const navItems = navigation[language];
  const moreItems = moreNavigation[language];

  const content = {
    en: {
      contact: "Contact Me",
      meeting: "Book a Meeting",
      more: "More",
      location: "Dhaka, Bangladesh",
    },
    bn: {
      contact: "যোগাযোগ করুন",
      meeting: "মিটিং বুক করুন",
      more: "আরও",
      location: "ঢাকা, বাংলাদেশ",
    },
  };

  const t = content[language];

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
  };

  // Detect active section while scrolling
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          const nextActiveSection = visibleSections[0].target.id;

          setActiveSection((currentSection) =>
            currentSection === nextActiveSection
              ? currentSection
              : nextActiveSection,
          );
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname, navItems]);

  // Handle hash navigation
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const hash = window.location.hash.replace("#", "");

    if (hash && navItems.some((item) => item.id === hash)) {
      setActiveSection(hash);
    } else if (!hash) {
      setActiveSection("home");
    }
  }, [pathname, navItems]);

  // Close More dropdown on outside click
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close menus with Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenus();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isMoreActive = moreItems.some((item) => item.href === pathname);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#24443A]/70 bg-[#071A17]/95 backdrop-blur-xl">
      <div className="site-container">
        <div className="flex h-20 items-center justify-between gap-3">
          {/* Logo */}
          <Link
            href="/#home"
            onClick={() => {
              closeMenus();
              setActiveSection("home");
            }}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center border border-[#10B981]/40 bg-[#10B981]/10 text-lg font-bold text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
              AM
            </div>

            <div className="hidden xl:block">
              <p className="text-sm font-bold text-[#ECFDF5]">
                Abdullah Al Misbah
              </p>
              <p className="mt-0.5 text-[10px] tracking-wider text-[#A7BDB5]">
                FULL STACK DEVELOPER
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
            {navItems
              .filter((item) => item.id !== "contact")
              .map((item) => {
                const isActive = pathname === "/" && activeSection === item.id;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      closeMenus();
                      setActiveSection(item.id);
                    }}
                    className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#34D399]"
                        : "text-[#A7BDB5] hover:text-[#34D399]"
                    }`}
                  >
                    {item.label}

                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#10B981]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
                  isMoreActive || moreOpen
                    ? "text-[#34D399]"
                    : "text-[#ECFDF5] hover:text-[#34D399]"
                }`}
              >
                {t.more}

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />

                {(isMoreActive || moreOpen) && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#10B981]"
                  />
                )}
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-12 w-64 overflow-hidden border border-[#24443A] bg-[#102923] p-2 shadow-2xl"
                  >
                    {moreItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenus}
                        className={`flex items-center justify-between px-4 py-3.5 text-sm font-medium transition-colors ${
                          pathname === item.href
                            ? "bg-[#183D32] text-[#34D399]"
                            : "text-[#A7BDB5] hover:bg-[#183D32] hover:text-[#34D399]"
                        }`}
                      >
                        {item.label}
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 border border-[#24443A] px-3 py-2.5 text-sm font-semibold text-[#ECFDF5] transition-colors hover:border-[#10B981] hover:text-[#34D399]"
            >
              <Globe size={16} />
              {language === "en" ? "বাংলা" : "English"}
            </button>

            <Link
              href="/book-meeting"
              onClick={closeMenus}
              className="flex items-center gap-2 whitespace-nowrap border border-[#10B981]/40 px-3 py-3 text-sm font-semibold text-[#34D399] transition-all hover:bg-[#10B981]/10"
            >
              <CalendarDays size={16} />
              {t.meeting}
            </Link>

            <Link
              href="/#contact"
              onClick={() => {
                closeMenus();
                setActiveSection("contact");
              }}
              className={`flex items-center gap-2 whitespace-nowrap px-3.5 py-3 text-sm font-bold transition-all ${
                pathname === "/" && activeSection === "contact"
                  ? "bg-[#34D399]"
                  : "bg-[#10B981] hover:bg-[#34D399]"
              } text-[#071A17]`}
            >
              {t.contact}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Mobile / Tablet Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Change language"
              className="flex h-10 items-center gap-1.5 border border-[#24443A] px-3 text-sm font-semibold text-[#34D399]"
            >
              <Globe size={16} />
              {language === "en" ? "BN" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#24443A] text-[#ECFDF5] transition hover:border-[#10B981]"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#24443A] bg-[#071A17] lg:hidden"
          >
            <div className="site-container max-h-[75vh] overflow-y-auto py-5">
              {/* Main Links */}
              <nav className="grid grid-cols-2 gap-3">
                {navItems.map((item) => {
                  const isActive =
                    pathname === "/" && activeSection === item.id;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        closeMenus();
                        setActiveSection(item.id);
                      }}
                      className={`relative border px-4 py-4 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-[#10B981] bg-[#183D32] text-[#34D399]"
                          : "border-[#24443A]/70 bg-[#102923] text-[#A7BDB5] hover:border-[#10B981]/40 hover:text-[#34D399]"
                      }`}
                    >
                      {item.label}

                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-indicator"
                          className="absolute bottom-0 left-0 h-[2px] w-full bg-[#10B981]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* More Links */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#34D399]">
                  {t.more}
                </p>

                <nav className="grid grid-cols-2 gap-3">
                  {moreItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className={`border px-4 py-4 text-sm font-medium transition-colors ${
                        pathname === item.href
                          ? "border-[#10B981] bg-[#183D32] text-[#34D399]"
                          : "border-[#24443A]/70 bg-[#102923] text-[#A7BDB5] hover:border-[#10B981]/40 hover:text-[#34D399]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Mobile Actions */}
              <div className="mt-5">
                <Link
                  href="/book-meeting"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-2 border border-[#10B981]/40 py-4 text-sm font-semibold text-[#34D399] transition hover:bg-[#10B981]/10"
                >
                  <CalendarDays size={18} />
                  {t.meeting}
                </Link>

                <Link
                  href="/#contact"
                  onClick={() => {
                    closeMenus();
                    setActiveSection("contact");
                  }}
                  className="mt-3 flex items-center justify-center gap-2 bg-[#10B981] py-4 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
                >
                  {t.contact}
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <p className="mt-5 text-center text-sm text-[#A7BDB5]">
                {t.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
