"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "./language-provider";

const categories = [
  {
    id: "frontend",
    title: { en: "Frontend", bn: "Frontend" },
    description: {
      en: "Building beautiful and interactive user interfaces.",
      bn: "সুন্দর এবং Interactive User Interface তৈরি করা।",
    },
    icon: Code2,
    skills: [
      {
        id: "html",
        name: "HTML5",
        description: {
          en: "HTML provides the structure and semantic foundation of web pages.",
          bn: "HTML ওয়েব পেজের Structure এবং Semantic Foundation তৈরি করে।",
        },
        uses: {
          en: ["Structuring web pages", "Creating forms", "Semantic markup"],
          bn: [
            "Web Page Structure তৈরি",
            "Form তৈরি",
            "Semantic Markup ব্যবহার",
          ],
        },
        example: {
          en: "Used to structure sections, forms, product information and content in web applications.",
          bn: "Web Application-এর Section, Form, Product Information এবং Content সাজাতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "css",
        name: "CSS3",
        description: {
          en: "CSS controls the visual presentation and layout of web applications.",
          bn: "CSS ওয়েবসাইটের Design, Layout এবং Visual Presentation নিয়ন্ত্রণ করে।",
        },
        uses: {
          en: ["Responsive layouts", "Animations", "Visual styling"],
          bn: ["Responsive Layout", "Animation", "Visual Design"],
        },
        example: {
          en: "Used to create responsive layouts, attractive components and interactive visual effects.",
          bn: "Responsive Layout, সুন্দর Component এবং Visual Effect তৈরি করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "javascript",
        name: "JavaScript",
        description: {
          en: "JavaScript adds dynamic behavior and functionality to web applications.",
          bn: "JavaScript ওয়েব অ্যাপ্লিকেশনে Dynamic Behavior এবং Functionality যোগ করে।",
        },
        uses: {
          en: ["DOM manipulation", "API requests", "Interactive functionality"],
          bn: ["DOM Manipulation", "API Request", "Interactive Functionality"],
        },
        example: {
          en: "Used for form validation, cart operations, fetching data and handling user interactions.",
          bn: "Form Validation, Cart Operation, API থেকে Data আনা এবং User Interaction পরিচালনায় ব্যবহার করা হয়।",
        },
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        description: {
          en: "A utility-first CSS framework for building custom interfaces quickly.",
          bn: "Utility-first CSS Framework, যা দ্রুত Custom Interface তৈরি করতে সাহায্য করে।",
        },
        uses: {
          en: [
            "Rapid UI development",
            "Responsive styling",
            "Reusable design patterns",
          ],
          bn: [
            "দ্রুত UI তৈরি",
            "Responsive Styling",
            "Reusable Design Pattern",
          ],
        },
        example: {
          en: "Used to style responsive cards, navigation bars, dashboards and forms.",
          bn: "Responsive Card, Navbar, Dashboard এবং Form-এর Design তৈরি করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "react",
        name: "React.js",
        description: {
          en: "A JavaScript library for building component-based user interfaces.",
          bn: "Component-based User Interface তৈরি করার একটি JavaScript Library।",
        },
        uses: {
          en: ["Reusable components", "State management", "Dynamic interfaces"],
          bn: ["Reusable Component", "State Management", "Dynamic Interface"],
        },
        example: {
          en: "Used to build reusable components, interactive dashboards and shopping cart interfaces.",
          bn: "Reusable Component, Interactive Dashboard এবং Shopping Cart Interface তৈরি করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "next",
        name: "Next.js",
        description: {
          en: "A React framework for building full-stack web applications.",
          bn: "Full Stack Web Application তৈরি করার জন্য React-based Framework।",
        },
        uses: {
          en: [
            "App Router",
            "Server Components",
            "API and server-side features",
          ],
          bn: [
            "App Router",
            "Server Components",
            "API এবং Server-side Feature",
          ],
        },
        example: {
          en: "Useful for e-commerce applications, authentication, product management and full-stack projects.",
          bn: "E-commerce Application, Authentication, Product Management এবং Full Stack Project তৈরিতে ব্যবহার করা যায়।",
        },
      },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend", bn: "Backend" },
    description: {
      en: "Building server-side logic and application functionality.",
      bn: "Server-side Logic এবং Application Functionality তৈরি করা।",
    },
    icon: Server,
    skills: [
      {
        id: "node",
        name: "Node.js",
        description: {
          en: "A JavaScript runtime for executing JavaScript outside the browser.",
          bn: "Browser-এর বাইরে JavaScript চালানোর Runtime Environment।",
        },
        uses: {
          en: [
            "Server-side JavaScript",
            "HTTP servers",
            "Backend applications",
          ],
          bn: ["Server-side JavaScript", "HTTP Server", "Backend Application"],
        },
        example: {
          en: "Used to create servers, process requests and build backend services.",
          bn: "Server তৈরি, Request Process এবং Backend Service তৈরিতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "express",
        name: "Express.js",
        description: {
          en: "A lightweight Node.js framework for building web servers and APIs.",
          bn: "Node.js দিয়ে Web Server এবং API তৈরির একটি Lightweight Framework।",
        },
        uses: {
          en: ["REST APIs", "Routing", "Middleware"],
          bn: ["REST API", "Routing", "Middleware"],
        },
        example: {
          en: "Used to create API endpoints for products, users and other application resources.",
          bn: "Product, User এবং অন্যান্য Application Resource-এর API Endpoint তৈরি করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "better-auth",
        name: "Better Auth",
        description: {
          en: "An authentication framework for managing user authentication in applications.",
          bn: "Application-এ User Authentication পরিচালনার একটি Framework।",
        },
        uses: {
          en: ["Sign up and login", "Sessions", "Authentication management"],
          bn: ["Sign up ও Login", "Session", "Authentication Management"],
        },
        example: {
          en: "Can be integrated to manage user registration, login and authenticated sessions.",
          bn: "User Registration, Login এবং Authenticated Session পরিচালনায় ব্যবহার করা যায়।",
        },
      },
      {
        id: "rest",
        name: "REST API",
        description: {
          en: "An architectural style for communication between client and server.",
          bn: "Client এবং Server-এর মধ্যে Communication-এর একটি Architectural Style।",
        },
        uses: {
          en: ["GET requests", "POST requests", "CRUD operations"],
          bn: ["GET Request", "POST Request", "CRUD Operation"],
        },
        example: {
          en: "Used to exchange data between frontend applications and backend services.",
          bn: "Frontend Application এবং Backend Service-এর মধ্যে Data আদান-প্রদান করতে ব্যবহার করা হয়।",
        },
      },
    ],
  },
  {
    id: "database",
    title: { en: "Database", bn: "Database" },
    description: {
      en: "Storing, organizing and managing application data.",
      bn: "Application-এর Data সংরক্ষণ, সাজানো এবং পরিচালনা করা।",
    },
    icon: Database,
    skills: [
      {
        id: "postgres",
        name: "PostgreSQL",
        description: {
          en: "A powerful open-source relational database system.",
          bn: "একটি শক্তিশালী Open-source Relational Database System।",
        },
        uses: {
          en: ["Relational data", "SQL queries", "Database relationships"],
          bn: ["Relational Data", "SQL Query", "Database Relationship"],
        },
        example: {
          en: "Used to store users, products, orders and related application records.",
          bn: "User, Product, Order এবং সম্পর্কিত Application Data সংরক্ষণ করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "mongodb",
        name: "MongoDB",
        description: {
          en: "A document-oriented NoSQL database.",
          bn: "একটি Document-oriented NoSQL Database।",
        },
        uses: {
          en: ["Document storage", "Flexible schemas", "Application data"],
          bn: ["Document Storage", "Flexible Schema", "Application Data"],
        },
        example: {
          en: "Useful for storing flexible JSON-like documents and application records.",
          bn: "Flexible JSON-এর মতো Document এবং Application Record সংরক্ষণে ব্যবহার করা যায়।",
        },
      },
      {
        id: "supabase",
        name: "Supabase",
        description: {
          en: "An open-source backend platform built around PostgreSQL.",
          bn: "PostgreSQL-ভিত্তিক একটি Open-source Backend Platform।",
        },
        uses: {
          en: ["Database", "Authentication", "Storage"],
          bn: ["Database", "Authentication", "Storage"],
        },
        example: {
          en: "Can power user management, product CRUD, authentication and file storage.",
          bn: "User Management, Product CRUD, Authentication এবং File Storage পরিচালনায় ব্যবহার করা যায়।",
        },
      },
      {
        id: "zustand",
        name: "Zustand",
        description: {
          en: "A lightweight state management library for React.",
          bn: "React Application-এর State পরিচালনার একটি Lightweight Library।",
        },
        uses: {
          en: ["Global state", "Shopping cart", "Shared application data"],
          bn: ["Global State", "Shopping Cart", "Shared Application Data"],
        },
        example: {
          en: "Useful for sharing cart items and other application state between components.",
          bn: "একাধিক Component-এর মধ্যে Cart Item এবং Application State Share করতে ব্যবহার করা যায়।",
        },
      },
      {
        id: "zod",
        name: "Zod",
        description: {
          en: "A TypeScript-first schema validation library.",
          bn: "TypeScript-first Schema Validation Library।",
        },
        uses: {
          en: ["Schema validation", "Form validation", "Data checking"],
          bn: ["Schema Validation", "Form Validation", "Data Checking"],
        },
        example: {
          en: "Used to validate user input and check data before processing it.",
          bn: "User Input এবং Processing-এর আগে Data Validate করতে ব্যবহার করা হয়।",
        },
      },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools & Integrations", bn: "Tools & Integrations" },
    description: {
      en: "Development tools and services for complete web solutions.",
      bn: "সম্পূর্ণ Web Solution তৈরির Development Tools এবং Services।",
    },
    icon: Wrench,
    skills: [
      {
        id: "git",
        name: "Git",
        description: {
          en: "A distributed version control system for tracking code changes.",
          bn: "Code-এর পরিবর্তন Track করার একটি Version Control System।",
        },
        uses: {
          en: ["Version control", "Branching", "Code history"],
          bn: ["Version Control", "Branching", "Code History"],
        },
        example: {
          en: "Used to track project changes and manage development history.",
          bn: "Project-এর পরিবর্তন Track এবং Development History পরিচালনা করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "github",
        name: "GitHub",
        description: {
          en: "A platform for hosting Git repositories and collaborating on code.",
          bn: "Git Repository Host এবং Code Collaboration-এর Platform।",
        },
        uses: {
          en: ["Repository hosting", "Collaboration", "Pull requests"],
          bn: ["Repository Hosting", "Collaboration", "Pull Request"],
        },
        example: {
          en: "Used to publish projects, maintain repositories and collaborate with developers.",
          bn: "Project Publish, Repository Maintain এবং Developer-দের সঙ্গে Collaboration করতে ব্যবহার করা হয়।",
        },
      },
      {
        id: "cloudinary",
        name: "Cloudinary",
        description: {
          en: "A cloud service for managing and delivering media assets.",
          bn: "Media Asset Manage এবং Deliver করার Cloud Service।",
        },
        uses: {
          en: ["Image uploads", "Image optimization", "Media delivery"],
          bn: ["Image Upload", "Image Optimization", "Media Delivery"],
        },
        example: {
          en: "Useful for uploading, optimizing and displaying product images.",
          bn: "Product Image Upload, Optimize এবং Display করতে ব্যবহার করা যায়।",
        },
      },
      {
        id: "nodemailer",
        name: "Nodemailer",
        description: {
          en: "A Node.js module for sending emails from applications.",
          bn: "Node.js Application থেকে Email পাঠানোর একটি Module।",
        },
        uses: {
          en: ["Transactional emails", "Notifications", "Email integration"],
          bn: ["Transactional Email", "Notification", "Email Integration"],
        },
        example: {
          en: "Can send order confirmations, account notifications and other application emails.",
          bn: "Order Confirmation, Account Notification এবং অন্যান্য Application Email পাঠাতে ব্যবহার করা যায়।",
        },
      },
      {
        id: "sslcommerz",
        name: "SSLCommerz",
        description: {
          en: "A payment gateway for integrating online payments.",
          bn: "Online Payment Integration-এর একটি Payment Gateway।",
        },
        uses: {
          en: [
            "Payment initiation",
            "Payment verification",
            "Checkout integration",
          ],
          bn: [
            "Payment Initiation",
            "Payment Verification",
            "Checkout Integration",
          ],
        },
        example: {
          en: "Can be integrated into an e-commerce checkout to process online payments.",
          bn: "E-commerce Checkout-এ Online Payment গ্রহণের জন্য Integration করা যায়।",
        },
      },
      {
        id: "wordpress",
        name: "WordPress",
        description: {
          en: "A content management system for creating and managing websites.",
          bn: "Website তৈরি ও পরিচালনার একটি Content Management System।",
        },
        uses: {
          en: [
            "Website management",
            "Content publishing",
            "Themes and plugins",
          ],
          bn: ["Website Management", "Content Publishing", "Theme ও Plugin"],
        },
        example: {
          en: "Useful for building and managing content-driven websites.",
          bn: "Content-based Website তৈরি এবং পরিচালনা করতে ব্যবহার করা যায়।",
        },
      },
    ],
  },
] as const;

type CategoryId = (typeof categories)[number]["id"];

export default function Skills() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const [activeCategory, setActiveCategory] = useState<CategoryId>("frontend");

  const [selectedSkillId, setSelectedSkillId] = useState<string>("next");

  const currentCategory = categories.find(
    (category) => category.id === activeCategory,
  )!;

  const selectedSkill =
    currentCategory.skills.find((skill) => skill.id === selectedSkillId) ??
    currentCategory.skills[0];

  const categoryLabels: Record<CategoryId, string> = {
    frontend: "Frontend",
    backend: "Backend",
    database: "Database",
    tools: isEnglish ? "Tools & Integrations" : "Tools ও Integrations",
  };

  const handleCategoryChange = (categoryId: CategoryId) => {
    const nextCategory = categories.find(
      (category) => category.id === categoryId,
    )!;

    setActiveCategory(categoryId);
    setSelectedSkillId(nextCategory.skills[0].id);
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#071A17] py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#10B981]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#10B981]/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#10B981]/20 bg-[#102923] px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#34D399]">
            <Sparkles size={14} />
            {isEnglish ? "MY EXPERTISE" : "আমার দক্ষতা"}
          </span>

          <h2 className="text-3xl font-bold text-[#ECFDF5] sm:text-4xl md:text-5xl">
            {isEnglish ? "Technical Skills" : "Technical Skills"}
            <span className="text-[#10B981]">.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#A7BDB5] sm:text-base">
            {isEnglish
              ? "Explore the technologies and tools I use to build modern web applications."
              : "আধুনিক Web Application তৈরি করতে যেসব Technology ও Tools ব্যবহার করি সেগুলো Explore করো।"}
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-[#10B981] bg-[#10B981] text-[#071A17] shadow-[0_5px_25px_rgba(16,185,129,0.18)]"
                    : "border-[#24443A] bg-[#102923]/70 text-[#A7BDB5] hover:border-[#10B981]/50 hover:text-[#34D399]"
                }`}
              >
                <Icon size={17} />
                {categoryLabels[category.id]}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]"
          >
            {/* Technology Cards */}
            <div className="rounded-3xl border border-[#24443A] bg-[#102923]/60 p-5 sm:p-7">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#ECFDF5]">
                  {currentCategory.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#A7BDB5]">
                  {currentCategory.description[language]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {currentCategory.skills.map((skill, index) => {
                  const isSelected = selectedSkillId === skill.id;

                  return (
                    <motion.button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      aria-pressed={isSelected}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.04,
                      }}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.96 }}
                      className={`group relative flex min-h-28 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border p-4 transition-all duration-300 ${
                        isSelected
                          ? "border-[#10B981] bg-[#10B981]/10 shadow-[0_0_25px_rgba(16,185,129,0.10)]"
                          : "border-[#24443A] bg-[#071A17]/80 hover:border-[#10B981]/50 hover:bg-[#183D32]"
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${
                          isSelected
                            ? "bg-[#10B981] text-[#071A17]"
                            : "bg-[#102923] text-[#34D399] group-hover:bg-[#10B981] group-hover:text-[#071A17]"
                        }`}
                      >
                        <Code2 size={23} />
                      </span>

                      <span
                        className={`text-center text-sm font-semibold ${
                          isSelected
                            ? "text-[#34D399]"
                            : "text-[#A7BDB5] group-hover:text-[#ECFDF5]"
                        }`}
                      >
                        {skill.name}
                      </span>

                      {isSelected && (
                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#10B981]" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <p className="mt-6 text-center text-xs text-[#A7BDB5]">
                {isEnglish
                  ? "Select a technology to explore its details."
                  : "বিস্তারিত জানতে যেকোনো Technology Select করো।"}
              </p>
            </div>

            {/* Technology Details */}
            <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-[#24443A] bg-gradient-to-br from-[#102923] to-[#071A17] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#10B981]/10 blur-[90px]" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="rounded-full border border-[#10B981]/20 bg-[#10B981]/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#34D399]">
                      {isEnglish ? "TECHNOLOGY DETAILS" : "TECHNOLOGY DETAILS"}
                    </span>

                    <ArrowUpRight className="text-[#34D399]" size={23} />
                  </div>

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399]">
                    <Code2 size={32} />
                  </div>

                  <h3 className="text-3xl font-bold text-[#ECFDF5]">
                    {selectedSkill.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#A7BDB5]">
                    {selectedSkill.description[language]}
                  </p>

                  <div className="mt-7">
                    <h4 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#ECFDF5]">
                      <CheckCircle2 size={17} className="text-[#34D399]" />
                      {isEnglish ? "Common Uses" : "সাধারণ ব্যবহার"}
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {selectedSkill.uses[language].map((use) => (
                        <span
                          key={use}
                          className="rounded-lg border border-[#24443A] bg-[#071A17] px-3 py-2 text-xs font-medium text-[#A7BDB5]"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 rounded-2xl border border-[#10B981]/20 bg-[#10B981]/5 p-5">
                    <h4 className="mb-2 text-sm font-bold text-[#34D399]">
                      {isEnglish ? "Where It Is Useful" : "কোথায় কাজে লাগে"}
                    </h4>

                    <p className="text-sm leading-7 text-[#A7BDB5]">
                      {selectedSkill.example[language]}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="inline-flex items-center gap-3 text-sm font-medium text-[#A7BDB5]">
            <span className="h-px w-8 bg-[#10B981]/50" />
            {isEnglish
              ? "Always learning. Always building. Always improving."
              : "প্রতিনিয়ত শিখছি, তৈরি করছি এবং নিজেকে উন্নত করছি।"}
            <span className="h-px w-8 bg-[#10B981]/50" />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
