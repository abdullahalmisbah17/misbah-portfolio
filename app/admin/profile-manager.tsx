/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/immutability */

"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";

import {
  Save,
  UserRound,
  Upload,
  Loader2,
  Github,
  Linkedin,
  Globe,
  Phone,
  MapPin,
  FileText,
  Camera,
  Plus,
  X,
  Code2,
  Sparkles,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

// ============================================
// PROFILE TYPE
// ============================================

type Profile = {
  id?: string;
  full_name: string;
  professional_title: string;
  typing_titles: string[];
  profile_image: string;
  email: string;
  phone: string;
  location: string;
  short_bio: string;
  about: string;

  // Bilingual About Section
  about_description_en: string;
  about_description_bn: string;
  about_second_description_en: string;
  about_second_description_bn: string;

  github_url: string;
  linkedin_url: string;
  portfolio_url: string;
  whatsapp_url: string;
  resume_url: string;
  is_published: boolean;
};

// ============================================
// INITIAL PROFILE
// ============================================

const initialProfile: Profile = {
  full_name: "Abdullah Al Misbah",
  professional_title: "Full Stack Web Developer",

  typing_titles: [
    "Full Stack Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "WordPress Developer",
  ],

  profile_image: "",
  email: "abdullahalmisbah17@gmail.com",
  phone: "",
  location: "Chittagong, Bangladesh",
  short_bio: "",
  about: "",

  // Bilingual About Section
  about_description_en: "",
  about_description_bn: "",
  about_second_description_en: "",
  about_second_description_bn: "",

  github_url: "",
  linkedin_url: "",
  portfolio_url: "",
  whatsapp_url: "",
  resume_url: "",
  is_published: true,
};

// ============================================
// NORMALIZE PROFILE
// ============================================

const normalizeProfile = (data: Partial<Profile>): Profile => ({
  ...initialProfile,
  ...data,

  full_name: data.full_name ?? "",
  professional_title: data.professional_title ?? "",

  typing_titles: Array.isArray(data.typing_titles)
    ? data.typing_titles.filter(
        (title) => typeof title === "string" && title.trim() !== "",
      )
    : initialProfile.typing_titles,

  profile_image: data.profile_image ?? "",
  email: data.email ?? "",
  phone: data.phone ?? "",
  location: data.location ?? "",
  short_bio: data.short_bio ?? "",
  about: data.about ?? "",

  // Bilingual About Section
  about_description_en: data.about_description_en ?? "",
  about_description_bn: data.about_description_bn ?? "",
  about_second_description_en: data.about_second_description_en ?? "",
  about_second_description_bn: data.about_second_description_bn ?? "",

  github_url: data.github_url ?? "",
  linkedin_url: data.linkedin_url ?? "",
  portfolio_url: data.portfolio_url ?? "",
  whatsapp_url: data.whatsapp_url ?? "",
  resume_url: data.resume_url ?? "",
  is_published: data.is_published ?? true,
});

// ============================================
// PROFILE MANAGER
// ============================================

export default function ProfileManager() {
  const supabase = createClient();

  const [profile, setProfile] = useState<Profile>(initialProfile);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [message, setMessage] = useState("");

  // New typing title input
  const [newTitle, setNewTitle] = useState("");

  // ============================================
  // FETCH PROFILE
  // ============================================

  useEffect(() => {
    fetchProfile();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProfile = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("PROFILE FETCH ERROR:", error);
      setMessage("Failed to load profile information.");
    } else if (data) {
      setProfile(normalizeProfile(data));
    }

    setLoading(false);
  };

  // ============================================
  // HANDLE INPUT CHANGES
  // ============================================

  const handleChange = <K extends keyof Profile>(
    field: K,
    value: Profile[K],
  ) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ============================================
  // TYPING TITLES MANAGEMENT
  // ============================================

  const handleAddTitle = () => {
    const title = newTitle.trim();

    if (!title) {
      setMessage("Please enter a developer title.");
      return;
    }

    const alreadyExists = profile.typing_titles.some(
      (item) => item.toLowerCase() === title.toLowerCase(),
    );

    if (alreadyExists) {
      setMessage("This developer title already exists.");
      return;
    }

    setProfile((prev) => ({
      ...prev,
      typing_titles: [...prev.typing_titles, title],
    }));

    setNewTitle("");
    setMessage("");
  };

  const handleRemoveTitle = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      typing_titles: prev.typing_titles.filter(
        (_, titleIndex) => titleIndex !== index,
      ),
    }));

    setMessage("");
  };

  const handleEditTitle = (index: number, value: string) => {
    setProfile((prev) => ({
      ...prev,
      typing_titles: prev.typing_titles.map((title, titleIndex) =>
        titleIndex === index ? value : title,
      ),
    }));
  };

  // ============================================
  // PROFILE IMAGE UPLOAD
  // ============================================

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Only JPG, PNG, WEBP and GIF images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setMessage("");

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";

    const filePath = `profile-${Date.now()}.${extension}`;

    const { error } = await supabase.storage
      .from("profile-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("IMAGE UPLOAD ERROR:", error);

      setMessage(error.message);
      setUploading(false);
      event.target.value = "";

      return;
    }

    const { data } = supabase.storage
      .from("profile-images")
      .getPublicUrl(filePath);

    handleChange("profile_image", data.publicUrl);

    setMessage("Profile image uploaded successfully!");

    setUploading(false);
    event.target.value = "";
  };

  // ============================================
  // SAVE PROFILE
  // ============================================

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    // Validate typing titles
    const cleanedTitles = profile.typing_titles
      .map((title) => title.trim())
      .filter((title) => title !== "");

    const uniqueTitles = cleanedTitles.filter(
      (title, index, array) =>
        array.findIndex(
          (item) => item.toLowerCase() === title.toLowerCase(),
        ) === index,
    );

    if (uniqueTitles.length === 0) {
      setMessage("Please add at least one typing animation title.");
      setSaving(false);
      return;
    }

    // Prepare profile data
    const payload = {
      full_name: profile.full_name ?? "",
      professional_title: profile.professional_title ?? "",

      typing_titles: uniqueTitles,

      profile_image: profile.profile_image || null,
      email: profile.email ?? "",
      phone: profile.phone || null,
      location: profile.location || null,
      short_bio: profile.short_bio || null,
      about: profile.about || null,

      // Bilingual About Section
      about_description_en: profile.about_description_en || null,
      about_description_bn: profile.about_description_bn || null,
      about_second_description_en: profile.about_second_description_en || null,
      about_second_description_bn: profile.about_second_description_bn || null,

      github_url: profile.github_url || null,
      linkedin_url: profile.linkedin_url || null,
      portfolio_url: profile.portfolio_url || null,
      whatsapp_url: profile.whatsapp_url || null,
      resume_url: profile.resume_url || null,
      is_published: profile.is_published,

      updated_at: new Date().toISOString(),
    };

    const result = profile.id
      ? await supabase
          .from("profiles")
          .update(payload)
          .eq("id", profile.id)
          .select()
          .single()
      : await supabase.from("profiles").insert(payload).select().single();

    if (result.error) {
      console.error("PROFILE SAVE ERROR:", result.error);
      setMessage(result.error.message);
    } else {
      setProfile(normalizeProfile(result.data));
      setMessage("Profile information saved successfully!");
    }

    setSaving(false);
  };

  // ============================================
  // STYLING
  // ============================================

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-500";

  const labelClass = "mb-2 block text-sm font-medium text-gray-300";

  // ============================================
  // LOADING
  // ============================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  // ============================================
  // UI
  // ============================================

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Profile Management</h2>

          <p className="mt-1 text-sm text-gray-400">
            Manage your personal and professional information.
          </p>
        </div>

        <button
          form="profile-form"
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}

          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>

      {/* MESSAGE */}

      {message && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          {message}
        </div>
      )}

      <form id="profile-form" onSubmit={handleSubmit} className="space-y-6">
        {/* ================================== */}
        {/* PROFILE IMAGE */}
        {/* ================================== */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <Camera className="h-5 w-5 text-emerald-400" />

            <h3 className="text-lg font-semibold text-white">Profile Photo</h3>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              {profile.profile_image ? (
                <Image
                  src={profile.profile_image}
                  alt="Profile preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <UserRound className="h-12 w-12 text-gray-500" />
              )}
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20">
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}

                {uploading ? "Uploading..." : "Upload Photo"}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-gray-500">
                JPG, PNG, WEBP or GIF. Maximum 5 MB.
              </p>
            </div>
          </div>
        </section>

        {/* ================================== */}
        {/* PERSONAL INFORMATION */}
        {/* ================================== */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <UserRound className="h-5 w-5 text-emerald-400" />

            <h3 className="text-lg font-semibold text-white">
              Personal Information
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name *</label>

              <input
                required
                className={inputClass}
                value={profile.full_name ?? ""}
                onChange={(e) => handleChange("full_name", e.target.value)}
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className={labelClass}>Professional Title</label>

              <input
                className={inputClass}
                value={profile.professional_title ?? ""}
                onChange={(e) =>
                  handleChange("professional_title", e.target.value)
                }
                placeholder="Full Stack Web Developer"
              />
            </div>

            <div>
              <label className={labelClass}>Email Address</label>

              <input
                type="email"
                className={inputClass}
                value={profile.email ?? ""}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>

              <input
                className={inputClass}
                value={profile.phone ?? ""}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+880..."
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Location</label>

              <input
                className={inputClass}
                value={profile.location ?? ""}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="Chittagong, Bangladesh"
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Short Bio</label>

              <textarea
                rows={3}
                className={inputClass}
                value={profile.short_bio ?? ""}
                onChange={(e) => handleChange("short_bio", e.target.value)}
                placeholder="Write a short introduction about yourself..."
              />
            </div>

            {/* ================================== */}
            {/* BILINGUAL ABOUT SECTION CONTENT */}
            {/* ================================== */}

            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-3 border-t border-white/10 pt-6">
                <Sparkles className="h-5 w-5 text-emerald-400" />

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    About Section Content
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Manage your public About section in English and Bangla.
                  </p>
                </div>
              </div>

              {/* ENGLISH DESCRIPTION */}

              <div>
                <label className={labelClass}>
                  About Description (English)
                </label>

                <textarea
                  rows={4}
                  className={inputClass}
                  value={profile.about_description_en}
                  onChange={(e) =>
                    handleChange("about_description_en", e.target.value)
                  }
                  placeholder="Write your introduction in English..."
                />
              </div>

              {/* BANGLA DESCRIPTION */}

              <div>
                <label className={labelClass}>About Description (Bangla)</label>

                <textarea
                  rows={4}
                  className={inputClass}
                  value={profile.about_description_bn}
                  onChange={(e) =>
                    handleChange("about_description_bn", e.target.value)
                  }
                  placeholder="বাংলায় আপনার পরিচিতি লিখুন..."
                />
              </div>

              {/* ENGLISH SECOND DESCRIPTION */}

              <div>
                <label className={labelClass}>
                  Additional Description (English)
                </label>

                <textarea
                  rows={4}
                  className={inputClass}
                  value={profile.about_second_description_en}
                  onChange={(e) =>
                    handleChange("about_second_description_en", e.target.value)
                  }
                  placeholder="Write additional information in English..."
                />
              </div>

              {/* BANGLA SECOND DESCRIPTION */}

              <div>
                <label className={labelClass}>
                  Additional Description (Bangla)
                </label>

                <textarea
                  rows={4}
                  className={inputClass}
                  value={profile.about_second_description_bn}
                  onChange={(e) =>
                    handleChange("about_second_description_bn", e.target.value)
                  }
                  placeholder="বাংলায় অতিরিক্ত পরিচিতি লিখুন..."
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================== */}
        {/* TYPING ANIMATION TITLES */}
        {/* ================================== */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <Code2 className="h-5 w-5 text-emerald-400" />

            <div>
              <h3 className="text-lg font-semibold text-white">
                Typing Animation Titles
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Manage the developer roles displayed in your Hero section.
              </p>
            </div>
          </div>

          {/* ADD NEW TITLE */}

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              className={inputClass}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTitle();
                }
              }}
              placeholder="Example: React Developer"
            />

            <button
              type="button"
              onClick={handleAddTitle}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />
              Add Title
            </button>
          </div>

          {/* TITLE LIST */}

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-300">
                Your Developer Roles
              </p>

              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                {profile.typing_titles.length} Titles
              </span>
            </div>

            {profile.typing_titles.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 p-6 text-center">
                <Sparkles className="mx-auto mb-2 h-7 w-7 text-gray-500" />

                <p className="text-sm text-gray-400">
                  No developer titles added yet.
                </p>
              </div>
            ) : (
              profile.typing_titles.map((title, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Code2 className="h-4 w-4" />
                  </div>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => handleEditTitle(index, e.target.value)}
                    placeholder="Developer title"
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                  />

                  <button
                    type="button"
                    onClick={() => handleRemoveTitle(index)}
                    aria-label={`Remove ${title}`}
                    title="Remove title"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <p className="mt-4 text-xs leading-6 text-gray-500">
            Add, edit or remove roles here. Click Save Profile to apply your
            changes to the database and update the public Hero.
          </p>
        </section>

        {/* ================================== */}
        {/* SOCIAL LINKS */}
        {/* ================================== */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <Globe className="h-5 w-5 text-emerald-400" />

            <h3 className="text-lg font-semibold text-white">Social Links</h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>
                <Github className="mr-2 inline h-4 w-4" />
                GitHub URL
              </label>

              <input
                type="url"
                className={inputClass}
                value={profile.github_url ?? ""}
                onChange={(e) => handleChange("github_url", e.target.value)}
                placeholder="https://github.com/username"
              />
            </div>

            <div>
              <label className={labelClass}>
                <Linkedin className="mr-2 inline h-4 w-4" />
                LinkedIn URL
              </label>

              <input
                type="url"
                className={inputClass}
                value={profile.linkedin_url ?? ""}
                onChange={(e) => handleChange("linkedin_url", e.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div>
              <label className={labelClass}>
                <Globe className="mr-2 inline h-4 w-4" />
                Portfolio URL
              </label>

              <input
                type="url"
                className={inputClass}
                value={profile.portfolio_url ?? ""}
                onChange={(e) => handleChange("portfolio_url", e.target.value)}
                placeholder="https://yourportfolio.com"
              />
            </div>

            <div>
              <label className={labelClass}>
                <Phone className="mr-2 inline h-4 w-4" />
                WhatsApp URL
              </label>

              <input
                type="url"
                className={inputClass}
                value={profile.whatsapp_url ?? ""}
                onChange={(e) => handleChange("whatsapp_url", e.target.value)}
                placeholder="https://wa.me/880..."
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>
                <FileText className="mr-2 inline h-4 w-4" />
                Resume / CV URL
              </label>

              <input
                type="url"
                className={inputClass}
                value={profile.resume_url ?? ""}
                onChange={(e) => handleChange("resume_url", e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>
        </section>

        {/* ================================== */}
        {/* PUBLISH SETTINGS */}
        {/* ================================== */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">
            Profile Visibility
          </h3>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Publish Profile</p>

              <p className="mt-1 text-xs text-gray-500">
                Allow visitors to see your profile information.
              </p>
            </div>

            <input
              type="checkbox"
              checked={profile.is_published ?? true}
              onChange={(e) => handleChange("is_published", e.target.checked)}
              className="h-5 w-5 accent-emerald-500"
            />
          </label>
        </section>

        {/* ================================== */}
        {/* SAVE BUTTON */}
        {/* ================================== */}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}

            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
