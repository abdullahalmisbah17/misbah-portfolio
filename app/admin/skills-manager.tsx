/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Code2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type Skill = {
  id: string;
  name: string;
  category: string;
  level: string;
  icon: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

type SkillForm = {
  name: string;
  category: string;
  level: string;
  icon: string;
  sort_order: number;
  is_published: boolean;
};

const initialForm: SkillForm = {
  name: "",
  category: "Frontend",
  level: "Intermediate",
  icon: "",
  sort_order: 0,
  is_published: true,
};

const categories = ["Frontend", "Backend", "Database", "Tools", "Other"];

const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

export default function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [form, setForm] = useState<SkillForm>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Skill | null>(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const supabase = createClient();

  // Fetch Skills
  const loadSkills = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("SKILLS FETCH ERROR:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    setSkills((data ?? []) as Skill[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadSkills();
  }, [loadSkills]);

  // Form Change
  const handleChange = (
    field: keyof SkillForm,
    value: string | number | boolean,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Open Add Form
  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setShowForm(true);
  };

  // Open Edit Form
  const openEditForm = (skill: Skill) => {
    setEditingId(skill.id);

    setForm({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      icon: skill.icon ?? "",
      sort_order: skill.sort_order ?? 0,
      is_published: skill.is_published,
    });

    setError("");
    setShowForm(true);
  };

  // Save / Update Skill
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter a skill name.");
      return;
    }

    const currentEditingId = editingId;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const skillData = {
        name: form.name.trim(),
        category: form.category,
        level: form.level,
        icon: form.icon.trim() || null,
        sort_order: Number(form.sort_order) || 0,
        is_published: form.is_published,
        updated_at: new Date().toISOString(),
      };

      if (currentEditingId) {
        // UPDATE EXISTING SKILL
        const { data, error: updateError } = await supabase
          .from("skills")
          .update(skillData)
          .eq("id", currentEditingId)
          .select("id, name, category, level, icon, sort_order, is_published")
          .maybeSingle();

        if (updateError) {
          console.error(
            "SKILL UPDATE ERROR:",
            JSON.stringify(updateError, null, 2),
          );

          throw new Error(updateError.message);
        }

        if (!data) {
          throw new Error(
            "No skill was updated. Please check the skill ID and RLS permissions.",
          );
        }

        console.log("SKILL UPDATED SUCCESSFULLY:", data);

        setNotice("Skill updated successfully!");
      } else {
        // INSERT NEW SKILL
        const { error: insertError } = await supabase
          .from("skills")
          .insert(skillData);

        if (insertError) {
          console.error(
            "SKILL INSERT ERROR:",
            JSON.stringify(insertError, null, 2),
          );

          throw new Error(insertError.message);
        }

        setNotice("New skill added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);

      await loadSkills();
    } catch (err: unknown) {
      console.error("SKILL SAVE ERROR:", err);

      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while saving the skill.";

      setError(message);
    } finally {
      setSaving(false);
    }
  };

  // Delete Skill
  const handleDelete = async () => {
    if (!confirmDelete) return;

    setDeletingId(confirmDelete.id);
    setError("");

    const { error } = await supabase
      .from("skills")
      .delete()
      .eq("id", confirmDelete.id);

    if (error) {
      console.error("SKILL DELETE ERROR:", error);
      setError(error.message);
      setDeletingId(null);
      setConfirmDelete(null);
      return;
    }

    setSkills((prev) => prev.filter((skill) => skill.id !== confirmDelete.id));

    setNotice("Skill deleted successfully!");
    setConfirmDelete(null);
    setDeletingId(null);
  };

  // Publish / Unpublish
  const togglePublish = async (skill: Skill) => {
    const newStatus = !skill.is_published;

    setError("");

    const { error } = await supabase
      .from("skills")
      .update({
        is_published: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", skill.id);

    if (error) {
      console.error("SKILL STATUS ERROR:", error);
      setError(error.message);
      return;
    }

    setSkills((prev) =>
      prev.map((item) =>
        item.id === skill.id ? { ...item, is_published: newStatus } : item,
      ),
    );

    setNotice(
      newStatus
        ? "Skill published successfully!"
        : "Skill unpublished successfully!",
    );
  };

  // Filter Skills
  const filteredSkills = skills.filter((skill) => {
    const matchesSearch =
      skill.name.toLowerCase().includes(search.toLowerCase()) ||
      skill.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Published" && skill.is_published) ||
      (filter === "Unpublished" && !skill.is_published);

    return matchesSearch && matchesFilter;
  });

  const publishedCount = skills.filter((skill) => skill.is_published).length;

  const unpublishedCount = skills.length - publishedCount;

  return (
    <div className="space-y-7 text-[#E8F2EC]">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-emerald-400">
            CONTENT MANAGEMENT
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Skills Management
          </h2>

          <p className="mt-2 text-sm text-[#82968B]">
            Manage your technical skills and expertise.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadSkills()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#263A30] bg-[#111C16] px-4 py-3 text-sm text-[#A9BDB0] transition hover:border-emerald-500/40 hover:text-emerald-400"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#07130B] transition hover:bg-emerald-400"
          >
            <Plus size={17} />
            Add Skill
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={17} />
            {notice}
          </span>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <span className="flex items-center gap-2">
            <AlertCircle size={17} />
            {error}
          </span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Total Skills</p>
            <Code2 size={19} className="text-emerald-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{skills.length}</p>
          <p className="mt-1 text-xs text-[#71877A]">All skill records</p>
        </div>

        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Published</p>
            <Eye size={19} className="text-emerald-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{publishedCount}</p>
          <p className="mt-1 text-xs text-[#71877A]">Visible on portfolio</p>
        </div>

        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Unpublished</p>
            <EyeOff size={19} className="text-amber-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{unpublishedCount}</p>
          <p className="mt-1 text-xs text-[#71877A]">Hidden from portfolio</p>
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#71877A]"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills..."
            className="w-full rounded-xl border border-[#263A30] bg-[#101A14] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#607468] focus:border-emerald-500/60"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-[#263A30] bg-[#101A14] px-4 py-3 text-sm text-[#D7E5DB] outline-none focus:border-emerald-500/60"
        >
          <option value="All">All Skills</option>
          <option value="Published">Published</option>
          <option value="Unpublished">Unpublished</option>
        </select>
      </div>

      {/* SKILLS LIST */}
      <div className="overflow-hidden rounded-2xl border border-[#263A30] bg-[#101A14]">
        <div className="flex items-center justify-between border-b border-[#263A30] px-5 py-4">
          <div>
            <h3 className="font-semibold">Your Skills</h3>
            <p className="mt-1 text-xs text-[#71877A]">
              {filteredSkills.length} skills found
            </p>
          </div>

          <Layers size={19} className="text-emerald-400" />
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-sm text-[#82968B]">
            <RefreshCw size={18} className="animate-spin" />
            Loading skills...
          </div>
        ) : filteredSkills.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10">
              <Sparkles size={25} className="text-emerald-400" />
            </div>

            <h3 className="font-semibold text-white">
              {search || filter !== "All"
                ? "No matching skills found"
                : "No skills added yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[#82968B]">
              Add your first skill to start building your portfolio skills
              section.
            </p>

            {!search && filter === "All" && (
              <button
                type="button"
                onClick={openAddForm}
                className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07130B] hover:bg-emerald-400"
              >
                <Plus size={16} />
                Add Your First Skill
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#263A30]">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#142219] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/15 bg-emerald-500/10 text-sm font-bold text-emerald-400">
                    {skill.icon || skill.name.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate font-semibold text-white">
                      {skill.name}
                    </h4>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#82968B]">
                      <span>{skill.category}</span>
                      <span className="text-[#405448]">•</span>
                      <span>{skill.level}</span>
                      <span className="text-[#405448]">•</span>
                      <span>Order: {skill.sort_order}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      skill.is_published
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {skill.is_published ? "Published" : "Unpublished"}
                  </span>

                  <button
                    type="button"
                    onClick={() => void togglePublish(skill)}
                    title={skill.is_published ? "Unpublish" : "Publish"}
                    className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400"
                  >
                    {skill.is_published ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(skill)}
                    title="Edit skill"
                    className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmDelete(skill)}
                    title="Delete skill"
                    className="rounded-lg border border-[#49302E] p-2.5 text-red-400 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => {
            setShowForm(false);
            setEditingId(null);
          }}
        >
          <div
            className="my-auto w-full max-w-lg rounded-2xl border border-[#304439] bg-[#101A14] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingId ? "Edit Skill" : "Add New Skill"}
                </h3>
                <p className="mt-1 text-sm text-[#82968B]">
                  Enter your skill information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="rounded-lg p-2 text-[#82968B] hover:bg-[#1C2B21] hover:text-white"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Skill Name *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g. Next.js"
                  className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Category
                  </label>

                  <select
                    value={form.category}
                    onChange={(e) => handleChange("category", e.target.value)}
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Skill Level
                  </label>

                  <select
                    value={form.level}
                    onChange={(e) => handleChange("level", e.target.value)}
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  >
                    {levels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Icon / Short Text
                </label>

                <input
                  value={form.icon}
                  onChange={(e) => handleChange("icon", e.target.value)}
                  placeholder="e.g. JS, ⚛️, or nextjs"
                  className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />

                <p className="mt-1.5 text-xs text-[#71877A]">
                  Optional. You can enter a short label or emoji.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Display Order
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.sort_order}
                  onChange={(e) =>
                    handleChange("sort_order", Number(e.target.value))
                  }
                  className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#304439] bg-[#0A130E] p-4">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    handleChange("is_published", e.target.checked)
                  }
                  className="size-4 accent-emerald-500"
                />

                <div>
                  <p className="text-sm font-medium text-white">
                    Publish this skill
                  </p>
                  <p className="mt-1 text-xs text-[#82968B]">
                    Published skills can appear on your public portfolio.
                  </p>
                </div>
              </label>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                  className="flex-1 rounded-xl border border-[#304439] px-4 py-3 text-sm font-medium text-[#B8CBBE] transition hover:bg-[#1C2B21]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#07130B] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Skill"
                      : "Add Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#49302E] bg-[#101A14] p-6 shadow-2xl">
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <Trash2 size={22} />
            </div>

            <h3 className="text-lg font-bold text-white">Delete Skill?</h3>

            <p className="mt-2 text-sm leading-6 text-[#82968B]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {confirmDelete.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="flex-1 rounded-xl border border-[#304439] px-4 py-3 text-sm font-medium text-[#B8CBBE] hover:bg-[#1C2B21]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={deletingId === confirmDelete.id}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
              >
                {deletingId === confirmDelete.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
