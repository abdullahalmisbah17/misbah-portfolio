/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import {
  FolderKanban,
  RefreshCw,
  ExternalLink,
  Github,
  Star,
  Eye,
  EyeOff,
  Plus,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Save,
  Upload,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Project = {
  id: string;
  image: string;
  title: { en: string; bn: string };
  category: "Frontend" | "Full Stack";
  description: { en: string; bn: string };
  technologies: string[];
  features: { en: string[]; bn: string[] };
  github_url: string | null;
  live_url: string | null;
  demo: boolean;
  featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

type ProjectForm = {
  titleEn: string;
  titleBn: string;
  category: "Frontend" | "Full Stack";
  descriptionEn: string;
  descriptionBn: string;
  technologies: string;
  featuresEn: string;
  featuresBn: string;
  githubUrl: string;
  liveUrl: string;
  image: string;
  demo: boolean;
  featured: boolean;
  isPublished: boolean;
  sortOrder: string;
};

const initialForm: ProjectForm = {
  titleEn: "",
  titleBn: "",
  category: "Full Stack",
  descriptionEn: "",
  descriptionBn: "",
  technologies: "",
  featuresEn: "",
  featuresBn: "",
  githubUrl: "",
  liveUrl: "",
  image: "",
  demo: false,
  featured: false,
  isPublished: true,
  sortOrder: "0",
};

const inputClass =
  "w-full rounded-xl border border-[#315344] bg-[#0B211B] px-4 py-3 text-sm text-[#ECFDF5] outline-none transition placeholder:text-[#668277] focus:border-[#10B981]";

const labelClass = "mb-2 block text-xs font-semibold text-[#A7BDB5]";

function parseLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;

  if (typeof error === "object" && error !== null && "message" in error) {
    return String(error.message);
  }

  return "An unexpected error occurred. Please try again.";
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"success" | "error">("success");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [form, setForm] = useState<ProjectForm>(initialForm);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Load Projects
  async function loadProjects(showLoader = true) {
    if (showLoader) setLoading(true);

    setError("");

    try {
      const supabase = createClient();

      const { data, error: queryError } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (queryError) throw queryError;

      setProjects((data ?? []) as Project[]);
    } catch (err) {
      console.error("Projects loading error:", err);
      setError(getErrorMessage(err));
    } finally {
      if (showLoader) setLoading(false);
    }
  }

  useEffect(() => {
    void loadProjects();
  }, []);

  // Notice
  function showNotice(message: string, type: "success" | "error" = "success") {
    setNotice(message);
    setNoticeType(type);
  }

  // Add Modal
  function openAddModal() {
    setEditingProject(null);

    setForm({
      ...initialForm,
      sortOrder: String(projects.length + 1),
    });

    setSelectedImage(null);
    setImagePreview("");
    setNotice("");
    setModalOpen(true);
  }

  // Edit Modal
  function openEditModal(project: Project) {
    setEditingProject(project);

    setForm({
      titleEn: project.title?.en ?? "",
      titleBn: project.title?.bn ?? "",
      category: project.category,
      descriptionEn: project.description?.en ?? "",
      descriptionBn: project.description?.bn ?? "",
      technologies: (project.technologies ?? []).join(", "),
      featuresEn: (project.features?.en ?? []).join("\n"),
      featuresBn: (project.features?.bn ?? []).join("\n"),
      githubUrl: project.github_url ?? "",
      liveUrl: project.live_url ?? "",
      image: project.image ?? "",
      demo: Boolean(project.demo),
      featured: Boolean(project.featured),
      isPublished: Boolean(project.is_published),
      sortOrder: String(project.sort_order ?? 0),
    });

    setSelectedImage(null);
    setImagePreview(project.image ?? "");
    setNotice("");
    setModalOpen(true);
  }

  // Close Modal
  function closeModal() {
    if (saving) return;

    setModalOpen(false);
    setEditingProject(null);
    setSelectedImage(null);

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview("");
    setForm(initialForm);
  }

  // Update Form
  function updateForm<K extends keyof ProjectForm>(
    field: K,
    value: ProjectForm[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  // Image Selection
  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      showNotice("Please select a PNG, JPG, or WEBP image.", "error");

      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotice("Image size must be 5 MB or less.", "error");

      event.target.value = "";
      return;
    }

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  // Upload Image to Supabase Storage
  async function uploadProjectImage(file: File): Promise<string> {
    const supabase = createClient();

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";

    const filePath = `projects/${crypto.randomUUID()}.${extension}`;

    const { data, error: uploadError } = await supabase.storage
      .from("project-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      console.error("Supabase Storage upload error:", uploadError);

      throw new Error(`Image upload failed: ${uploadError.message}`);
    }

    if (!data?.path) {
      throw new Error(
        "Image uploaded, but Storage did not return a file path.",
      );
    }

    const { data: publicData } = supabase.storage
      .from("project-images")
      .getPublicUrl(data.path);

    if (!publicData?.publicUrl) {
      throw new Error("Could not generate the public image URL.");
    }

    return publicData.publicUrl;
  }

  // Add / Update Project
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setNotice("");

    const projectBeingEdited = editingProject;

    try {
      const supabase = createClient();

      if (!form.titleEn.trim() || !form.titleBn.trim()) {
        throw new Error("Please enter project titles in both languages.");
      }

      if (!form.descriptionEn.trim() || !form.descriptionBn.trim()) {
        throw new Error("Please enter descriptions in both languages.");
      }

      if (
        form.githubUrl.trim() &&
        !/^https?:\/\/.+/i.test(form.githubUrl.trim())
      ) {
        throw new Error("GitHub URL must start with http:// or https://.");
      }

      if (form.liveUrl.trim() && !/^https?:\/\/.+/i.test(form.liveUrl.trim())) {
        throw new Error("Live Demo URL must start with http:// or https://.");
      }

      // Keep existing image if no new image is selected
      let imageUrl = form.image;

      // Upload selected image
      if (selectedImage) {
        imageUrl = await uploadProjectImage(selectedImage);
      }

      if (!imageUrl) {
        throw new Error("Please select a project screenshot.");
      }

      const projectData = {
        image: imageUrl,

        title: {
          en: form.titleEn.trim(),
          bn: form.titleBn.trim(),
        },

        category: form.category,

        description: {
          en: form.descriptionEn.trim(),
          bn: form.descriptionBn.trim(),
        },

        technologies: form.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        features: {
          en: parseLines(form.featuresEn),
          bn: parseLines(form.featuresBn),
        },

        github_url: form.githubUrl.trim(),
        live_url: form.liveUrl.trim(),

        demo: form.demo,
        featured: form.featured,
        is_published: form.isPublished,

        sort_order: Number(form.sortOrder) || 0,
        updated_at: new Date().toISOString(),
      };

      // Update Existing Project
      if (projectBeingEdited) {
        const { data, error: updateError } = await supabase
          .from("projects")
          .update(projectData)
          .eq("id", projectBeingEdited.id)
          .select("id")
          .maybeSingle();

        if (updateError) throw updateError;

        if (!data) {
          throw new Error(
            "No project row was updated. Check the Supabase UPDATE policy and admin session.",
          );
        }
      } else {
        // Create New Project
        const { data, error: insertError } = await supabase
          .from("projects")
          .insert(projectData)
          .select("id")
          .single();

        if (insertError) throw insertError;

        if (!data) {
          throw new Error("Project was not created. Please try again.");
        }
      }

      // Reset Form
      setModalOpen(false);
      setEditingProject(null);
      setSelectedImage(null);

      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }

      setImagePreview("");
      setForm(initialForm);

      await loadProjects(false);

      showNotice(
        projectBeingEdited
          ? "Project updated successfully!"
          : "New project created successfully!",
      );
    } catch (err) {
      console.error("Project save error:", err);

      showNotice(getErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  }

  // Delete Project
  async function deleteProject(project: Project) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title.en}"?`,
    );

    if (!confirmed) return;

    setDeletingId(project.id);
    setNotice("");

    try {
      const supabase = createClient();

      const { data, error: deleteError } = await supabase
        .from("projects")
        .delete()
        .eq("id", project.id)
        .select("id")
        .maybeSingle();

      if (deleteError) throw deleteError;

      if (!data) {
        throw new Error(
          "No project was deleted. Check the Supabase DELETE policy.",
        );
      }

      setProjects((previous) =>
        previous.filter((item) => item.id !== project.id),
      );

      showNotice("Project deleted successfully!");
    } catch (err) {
      console.error("Project delete error:", err);

      showNotice(getErrorMessage(err), "error");
    } finally {
      setDeletingId(null);
    }
  }

  // Featured / Published Toggle
  async function toggleProject(
    id: string,
    field: "featured" | "is_published",
    currentValue: boolean,
  ) {
    try {
      const supabase = createClient();

      const newValue = !currentValue;

      const { data, error: updateError } = await supabase
        .from("projects")
        .update({
          [field]: newValue,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select("id")
        .maybeSingle();

      if (updateError) throw updateError;

      if (!data) {
        throw new Error(
          "No project row was updated. Check the Supabase UPDATE policy.",
        );
      }

      setProjects((previous) =>
        previous.map((project) =>
          project.id === id ? { ...project, [field]: newValue } : project,
        ),
      );

      showNotice("Project status updated.");
    } catch (err) {
      console.error("Project status update error:", err);

      showNotice(getErrorMessage(err), "error");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#34D399]">PROJECT DATABASE</p>

          <h3 className="mt-1 text-lg font-bold">
            All Projects ({projects.length})
          </h3>

          <p className="mt-1 text-xs text-[#78958A]">
            Create, edit and manage your portfolio projects.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadProjects()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#24443A] px-4 py-2 text-sm text-[#A7BDB5] transition hover:border-[#10B981] hover:text-[#34D399] disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399]"
          >
            <Plus size={17} />
            Add Project
          </button>
        </div>
      </div>

      {/* Notice */}
      {notice && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            noticeType === "error"
              ? "border-red-500/30 bg-red-500/10 text-red-300"
              : "border-[#10B981]/30 bg-[#10B981]/10 text-[#6EE7B7]"
          }`}
        >
          {notice}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-[#24443A] bg-[#102923] p-10 text-center">
          <RefreshCw
            size={25}
            className="mx-auto animate-spin text-[#34D399]"
          />

          <p className="mt-3 text-sm text-[#91AAA0]">Loading projects...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
          <p className="text-sm text-red-400">{error}</p>

          <button
            type="button"
            onClick={() => void loadProjects()}
            className="mt-4 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-bold text-[#071A17]"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#315344] p-10 text-center">
          <FolderKanban size={30} className="mx-auto text-[#34D399]" />

          <p className="mt-3 text-sm font-semibold">No projects found</p>

          <p className="mt-2 text-xs text-[#78958A]">
            Click Add Project to create your first project.
          </p>
        </div>
      )}

      {/* Project Cards */}
      {!loading && !error && projects.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-[#24443A] bg-[#102923] transition hover:border-[#10B981]/60"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-[#0B211B]">
                <Image
                  src={project.image}
                  alt={project.title?.en ?? "Project screenshot"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover"
                />

                {project.featured && (
                  <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#10B981] px-3 py-1 text-[10px] font-bold text-[#071A17]">
                    <Star size={11} />
                    Featured
                  </span>
                )}
              </div>

              <div className="space-y-4 p-5">
                {/* Title */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold">{project.title?.en}</h4>

                    <span className="rounded-full bg-[#10B981]/10 px-2 py-1 text-[10px] text-[#34D399]">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#91AAA0]">
                    {project.description?.en}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {(project.technologies ?? []).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-[#24443A] px-2 py-1 text-[10px] text-[#A7BDB5]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between border-t border-[#24443A] pt-4">
                  <span
                    className={`text-xs ${
                      project.is_published ? "text-[#34D399]" : "text-amber-400"
                    }`}
                  >
                    {project.is_published ? "Published" : "Draft"}
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Featured */}
                    <button
                      type="button"
                      onClick={() =>
                        void toggleProject(
                          project.id,
                          "featured",
                          project.featured,
                        )
                      }
                      title="Toggle featured"
                      aria-label="Toggle featured"
                      className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] transition hover:text-amber-400"
                    >
                      <Star
                        size={15}
                        fill={project.featured ? "currentColor" : "none"}
                      />
                    </button>

                    {/* Published */}
                    <button
                      type="button"
                      onClick={() =>
                        void toggleProject(
                          project.id,
                          "is_published",
                          project.is_published,
                        )
                      }
                      title="Toggle publish"
                      aria-label="Toggle publish"
                      className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] transition hover:text-[#34D399]"
                    >
                      {project.is_published ? (
                        <Eye size={15} />
                      ) : (
                        <EyeOff size={15} />
                      )}
                    </button>

                    {/* Edit */}
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      title="Edit project"
                      aria-label="Edit project"
                      className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] transition hover:text-[#34D399]"
                    >
                      <Pencil size={15} />
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => void deleteProject(project)}
                      disabled={deletingId === project.id}
                      title="Delete project"
                      aria-label="Delete project"
                      className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] transition hover:border-red-500/40 hover:text-red-400 disabled:opacity-50"
                    >
                      {deletingId === project.id ? (
                        <RefreshCw size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>

                    {/* GitHub */}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open GitHub repository"
                        className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] hover:text-white"
                      >
                        <Github size={15} />
                      </a>
                    )}

                    {/* Live */}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open live project"
                        className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] hover:text-[#34D399]"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#315344] bg-[#0D251E] shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#24443A] px-5 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-bold tracking-[2px] text-[#34D399]">
                  PROJECT MANAGEMENT
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  {editingProject ? "Edit Project" : "Add New Project"}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                aria-label="Close modal"
                className="rounded-lg border border-[#24443A] p-2 text-[#A7BDB5] hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7">
              {/* Image Upload */}
              <div>
                <label className={labelClass}>Project Screenshot *</label>

                <label className="flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#47705E] bg-[#0B211B] transition hover:border-[#10B981]">
                  {imagePreview ? (
                    <div className="relative w-full">
                      <Image
                        src={imagePreview}
                        alt="Project preview"
                        width={1200}
                        height={675}
                        unoptimized
                        className="max-h-64 w-full object-contain"
                      />

                      <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-[#071A17]/90 px-3 py-2 text-xs text-white">
                        <Upload size={14} />
                        Change Image
                      </span>
                    </div>
                  ) : (
                    <div className="px-5 py-12 text-center">
                      <ImagePlus size={35} className="mx-auto text-[#34D399]" />

                      <p className="mt-3 text-sm font-semibold">
                        Upload Project Image
                      </p>

                      <p className="mt-2 text-xs text-[#78958A]">
                        PNG, JPG or WEBP · Maximum 5 MB
                      </p>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>

                {selectedImage && (
                  <p className="mt-2 text-xs text-[#91AAA0]">
                    Selected: {selectedImage.name} (
                    {(selectedImage.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
              </div>

              {/* Titles */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Project Title (English) *
                  </label>

                  <input
                    className={inputClass}
                    value={form.titleEn}
                    onChange={(e) => updateForm("titleEn", e.target.value)}
                    placeholder="e.g. ShopNex"
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Project Title (বাংলা) *</label>

                  <input
                    className={inputClass}
                    value={form.titleBn}
                    onChange={(e) => updateForm("titleBn", e.target.value)}
                    placeholder="প্রজেক্টের নাম"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className={labelClass}>Category *</label>

                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) =>
                    updateForm(
                      "category",
                      e.target.value as ProjectForm["category"],
                    )
                  }
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Full Stack">Full Stack</option>
                </select>
              </div>

              {/* Description */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Description (English) *</label>

                  <textarea
                    className={inputClass}
                    rows={4}
                    value={form.descriptionEn}
                    onChange={(e) =>
                      updateForm("descriptionEn", e.target.value)
                    }
                    placeholder="Describe your project..."
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Description (বাংলা) *</label>

                  <textarea
                    className={inputClass}
                    rows={4}
                    value={form.descriptionBn}
                    onChange={(e) =>
                      updateForm("descriptionBn", e.target.value)
                    }
                    placeholder="প্রজেক্ট সম্পর্কে লিখো..."
                    required
                  />
                </div>
              </div>

              {/* Technologies */}
              <div>
                <label className={labelClass}>
                  Technologies (comma separated)
                </label>

                <input
                  className={inputClass}
                  value={form.technologies}
                  onChange={(e) => updateForm("technologies", e.target.value)}
                  placeholder="Next.js, TypeScript, Tailwind CSS"
                />
              </div>

              {/* Features */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Features (English · one per line)
                  </label>

                  <textarea
                    className={inputClass}
                    rows={5}
                    value={form.featuresEn}
                    onChange={(e) => updateForm("featuresEn", e.target.value)}
                    placeholder={
                      "Responsive design\nUser authentication\nPayment integration"
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Features (বাংলা · প্রতি লাইনে একটি)
                  </label>

                  <textarea
                    className={inputClass}
                    rows={5}
                    value={form.featuresBn}
                    onChange={(e) => updateForm("featuresBn", e.target.value)}
                    placeholder={"রেসপনসিভ ডিজাইন\nইউজার অথেন্টিকেশন"}
                  />
                </div>
              </div>

              {/* URLs */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>GitHub URL</label>

                  <input
                    type="url"
                    className={inputClass}
                    value={form.githubUrl}
                    onChange={(e) => updateForm("githubUrl", e.target.value)}
                    placeholder="https://github.com/..."
                  />
                </div>

                <div>
                  <label className={labelClass}>Live Demo URL</label>

                  <input
                    type="url"
                    className={inputClass}
                    value={form.liveUrl}
                    onChange={(e) => updateForm("liveUrl", e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </div>

              {/* Display Order */}
              <div>
                <label className={labelClass}>Display Order</label>

                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={form.sortOrder}
                  onChange={(e) => updateForm("sortOrder", e.target.value)}
                />
              </div>

              {/* Checkboxes */}
              <div className="grid gap-3 rounded-xl border border-[#24443A] bg-[#0B211B] p-4 sm:grid-cols-3">
                <label className="flex cursor-pointer items-center gap-3 text-sm text-[#A7BDB5]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => updateForm("featured", e.target.checked)}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                  Featured
                </label>

                <label className="flex cursor-pointer items-center gap-3 text-sm text-[#A7BDB5]">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      updateForm("isPublished", e.target.checked)
                    }
                    className="h-4 w-4 accent-[#10B981]"
                  />
                  Published
                </label>

                <label className="flex cursor-pointer items-center gap-3 text-sm text-[#A7BDB5]">
                  <input
                    type="checkbox"
                    checked={form.demo}
                    onChange={(e) => updateForm("demo", e.target.checked)}
                    className="h-4 w-4 accent-[#10B981]"
                  />
                  Demo Project
                </label>
              </div>

              {/* Form Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#24443A] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-[#315344] px-5 py-3 text-sm font-semibold text-[#A7BDB5] transition hover:bg-[#183D32]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3 text-sm font-bold text-[#071A17] transition hover:bg-[#34D399] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      {editingProject ? "Update Project" : "Create Project"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
