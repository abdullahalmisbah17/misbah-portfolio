"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  ArrowUpRight,
  Github,
  Linkedin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { personalInfo } from "@/lib/site-data";
import { useLanguage } from "./language-provider";

const content = {
  en: {
    label: "GET IN TOUCH",
    title: "Let's Work Together",
    subtitle:
      "Have a project in mind or looking for a developer to bring your ideas to life? I'd love to hear from you.",

    connectTitle: "Let's Connect",
    connectDescription:
      "I'm always open to discussing new projects, creative ideas, and opportunities to be part of your vision.",

    email: "Email Address",
    phone: "Phone Number",
    location: "Location",
    whatsapp: "WhatsApp",
    whatsappValue: "Chat with me",

    socialTitle: "Find Me Online",

    formLabel: "SEND A MESSAGE",
    formTitle: "Tell Me About Your Project",
    formDescription:
      "Fill out the form below and I'll get back to you as soon as possible.",

    name: "Full Name",
    namePlaceholder: "Enter your full name",

    emailPlaceholder: "Enter your email address",

    subject: "Subject",
    subjectPlaceholder: "What would you like to discuss?",

    message: "Your Message",
    messagePlaceholder: "Tell me about your project, ideas, or requirements...",

    send: "Send Message",
    sending: "Sending Message...",
    success:
      "Your message has been sent successfully! I'll get back to you soon.",
    error: "Please complete all fields with a valid email address.",
    sendError: "Failed to send your message. Please try again later.",

    note: "Your ideas deserve a great digital experience.",
    footer: "Usually happy to discuss new opportunities.",
  },

  bn: {
    label: "যোগাযোগ করুন",
    title: "চলুন একসাথে কাজ করি",
    subtitle:
      "আপনার কোনো প্রজেক্টের পরিকল্পনা আছে অথবা আপনার আইডিয়াকে বাস্তবে রূপ দিতে একজন ডেভেলপার খুঁজছেন? আপনার কথা শুনতে ভালো লাগবে।",

    connectTitle: "যোগাযোগ করুন",
    connectDescription:
      "নতুন প্রজেক্ট, সৃজনশীল আইডিয়া এবং কাজের সুযোগ নিয়ে আলোচনা করতে আমি সবসময় আগ্রহী।",

    email: "ইমেইল ঠিকানা",
    phone: "ফোন নম্বর",
    location: "অবস্থান",
    whatsapp: "হোয়াটসঅ্যাপ",
    whatsappValue: "আমার সাথে চ্যাট করুন",

    socialTitle: "অনলাইনে আমাকে খুঁজুন",

    formLabel: "মেসেজ পাঠান",
    formTitle: "আপনার প্রজেক্ট সম্পর্কে বলুন",
    formDescription:
      "নিচের ফর্মটি পূরণ করুন। যত দ্রুত সম্ভব আপনার সাথে যোগাযোগ করব।",

    name: "আপনার পূর্ণ নাম",
    namePlaceholder: "আপনার নাম লিখুন",

    emailPlaceholder: "আপনার ইমেইল ঠিকানা লিখুন",

    subject: "বিষয়",
    subjectPlaceholder: "কী বিষয়ে আলোচনা করতে চান?",

    message: "আপনার মেসেজ",
    messagePlaceholder: "আপনার প্রজেক্ট, আইডিয়া অথবা প্রয়োজন সম্পর্কে লিখুন...",

    send: "মেসেজ পাঠান",
    sending: "মেসেজ পাঠানো হচ্ছে...",
    success: "আপনার মেসেজ সফলভাবে পাঠানো হয়েছে! শীঘ্রই আপনার সাথে যোগাযোগ করব।",
    error: "সঠিক ইমেইলসহ সব তথ্য পূরণ করুন।",
    sendError: "মেসেজ পাঠানো যায়নি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।",

    note: "আপনার আইডিয়ার জন্য তৈরি হোক দারুণ ডিজিটাল অভিজ্ঞতা।",
    footer: "নতুন কাজের সুযোগ নিয়ে আলোচনা করতে আগ্রহী।",
  },
};

const inputClass =
  "w-full border border-[#24443A] bg-[#071A17] px-4 py-3.5 text-sm text-[#ECFDF5] outline-none transition-all duration-300 placeholder:text-[#6F8980] hover:border-[#34D399]/50 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "mb-2 block text-sm font-medium text-[#ECFDF5]";

export default function Contact() {
  const { language } = useLanguage();
  const t = content[language];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formData.email.trim(),
    );

    if (
      !formData.name.trim() ||
      !isValidEmail ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError(t.error);
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.status) {
        throw new Error(result.message || t.sendError);
      }

      setSuccess(t.success);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setError(t.sendError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      title: t.email,
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      title: t.phone,
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: MapPin,
      title: t.location,
      value: personalInfo.location,
      href: null,
    },
    {
      icon: MessageCircle,
      title: t.whatsapp,
      value: t.whatsappValue,
      href: `https://wa.me/${personalInfo.whatsapp}`,
    },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-[#071A17]"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#10B981]/5 blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#10B981]/5 blur-[120px]" />

      <div className="site-container relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="section-label">{t.label}</span>

          <h2 className="mt-5 text-3xl font-bold text-[#ECFDF5] sm:text-4xl md:text-5xl">
            {t.title}
            <span className="gradient-text">.</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#A7BDB5] sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Main Contact Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-5">
          {/* Left Side: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:col-span-2"
          >
            <div className="relative flex-1 border border-[#24443A] bg-[#102923]/50 p-6 sm:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center border border-[#10B981]/30 bg-[#183D32] text-[#34D399]">
                <Sparkles size={26} />
              </div>

              <h3 className="text-2xl font-bold text-[#ECFDF5]">
                {t.connectTitle}
              </h3>

              <p className="mt-4 text-sm leading-8 text-[#A7BDB5]">
                {t.connectDescription}
              </p>

              {/* Contact Details */}
              <div className="mt-9 space-y-4">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  const card = (
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.25 }}
                      className="group flex items-center gap-4 border border-[#24443A] bg-[#071A17]/70 p-4 transition-all duration-300 hover:border-[#10B981]/70 hover:bg-[#183D32]/50"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#10B981]/30 bg-[#183D32] text-[#34D399] transition-all duration-300 group-hover:bg-[#10B981] group-hover:text-[#071A17]">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#A7BDB5]">{item.title}</p>

                        <p className="mt-1 break-all text-sm font-semibold text-[#ECFDF5]">
                          {item.value}
                        </p>
                      </div>

                      {item.href && (
                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-[#34D399] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      )}
                    </motion.div>
                  );

                  return item.href ? (
                    <a
                      key={index}
                      href={item.href}
                      target={
                        item.href.startsWith("https://") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("https://")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {card}
                    </a>
                  ) : (
                    <div key={index}>{card}</div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-9 border-t border-[#24443A] pt-7">
                <h4 className="mb-5 text-sm font-bold text-[#ECFDF5]">
                  {t.socialTitle}
                </h4>

                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ y: -5 }}
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-12 w-12 items-center justify-center border border-[#24443A] bg-[#071A17] text-[#A7BDB5] transition-all duration-300 hover:border-[#10B981] hover:text-[#34D399]"
                  >
                    <Github size={21} />
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -5 }}
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-12 w-12 items-center justify-center border border-[#24443A] bg-[#071A17] text-[#A7BDB5] transition-all duration-300 hover:border-[#10B981] hover:text-[#34D399]"
                  >
                    <Linkedin size={21} />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-[#24443A] bg-[#102923]/60 p-6 sm:p-9 lg:col-span-3"
          >
            {/* Form Heading */}
            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.2em] text-[#34D399]">
                {t.formLabel}
              </span>

              <h3 className="mt-3 text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
                {t.formTitle}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#A7BDB5]">
                {t.formDescription}
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    {t.name}
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    {t.email}
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  {t.subject}
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  maxLength={200}
                  required
                  disabled={isSubmitting}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t.subjectPlaceholder}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  {t.message}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  maxLength={5000}
                  required
                  disabled={isSubmitting}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.messagePlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Error Message */}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}

              {/* Success Message */}
              {success && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 border border-[#10B981]/30 bg-[#10B981]/10 p-3 text-sm leading-6 text-[#34D399]"
                  role="status"
                >
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                  {success}
                </motion.p>
              )}

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-3 bg-[#10B981] px-6 py-4 text-sm font-bold text-[#071A17] transition-all duration-300 hover:bg-[#34D399] hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? t.sending : t.send}

                <Send
                  size={17}
                  className={`transition-transform duration-300 ${
                    isSubmitting
                      ? "animate-pulse"
                      : "group-hover:translate-x-1 group-hover:-translate-y-1"
                  }`}
                />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm font-medium text-[#34D399]">{t.note}</p>

          <p className="mt-2 text-xs text-[#6F8980]">{t.footer}</p>
        </motion.div>
      </div>
    </section>
  );
}
