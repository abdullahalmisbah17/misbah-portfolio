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
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
  BookOpen,
  ImagePlus,
  Star,
  Upload,
  FileText,
  Tag,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  tags: string[] | null;
  is_featured: boolean;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

type BlogForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category: string;
  tags: string;
  is_featured: boolean;
  is_published: boolean;
};

const initialForm: BlogForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image: "",
  category: "Web Development",
  tags: "",
  is_featured: false,
  is_published: false,
};

const categories = [
  "Web Development",
  "Frontend",
  "Backend",
  "JavaScript",
  "React",
  "Next.js",
  "WordPress",
  "Technology",
  "Tutorial",
  "Other",
];

function generateSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function BlogManager() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [form, setForm] = useState<BlogForm>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Blog | null>(null);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const supabase = createClient();

  // Fetch Blogs
  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("BLOG FETCH ERROR:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    setBlogs((data ?? []) as Blog[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadBlogs();
  }, [loadBlogs]);

  // Image Preview
  useEffect(() => {
    if (!selectedImage) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(selectedImage);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [selectedImage]);

  // Form Change
  const handleChange = (field: keyof BlogForm, value: string | boolean) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Open Add Form
  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setSelectedImage(null);
    setError("");
    setShowForm(true);
  };

  // Open Edit Form
  const openEditForm = (blog: Blog) => {
    setEditingId(blog.id);

    setForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt ?? "",
      content: blog.content,
      cover_image: blog.cover_image ?? "",
      category: blog.category ?? "Other",
      tags: (blog.tags ?? []).join(", "),
      is_featured: blog.is_featured,
      is_published: blog.is_published,
    });

    setSelectedImage(null);
    setError("");
    setShowForm(true);
  };

  // Upload Cover Image
  const uploadCoverImage = async (file: File) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("Only JPG, PNG, WEBP and GIF images are allowed.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Image size must be less than 5 MB.");
    }

    const fileExtension = file.name.split(".").pop() || "webp";
    const filePath = `blogs/${Date.now()}-${crypto.randomUUID()}.${fileExtension}`;

    setUploading(true);

    try {
      const { error: uploadError } = await supabase.storage
        .from("blog-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data } = supabase.storage
        .from("blog-images")
        .getPublicUrl(filePath);

      return data.publicUrl;
    } finally {
      setUploading(false);
    }
  };

  // Save / Update Blog
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a blog title.");
      return;
    }

    if (!form.content.trim()) {
      setError("Please enter blog content.");
      return;
    }

    const currentEditingId = editingId;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      let coverImageUrl = form.cover_image;

      if (selectedImage) {
        coverImageUrl = await uploadCoverImage(selectedImage);
      }

      const slug = generateSlug(form.slug || form.title);

      if (!slug) {
        throw new Error("Please enter a valid blog slug.");
      }

      const existingBlog = currentEditingId
        ? blogs.find((blog) => blog.id === currentEditingId)
        : null;

      const tagsArray = form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      const blogData = {
        title: form.title.trim(),
        slug,
        excerpt: form.excerpt.trim() || null,
        content: form.content.trim(),
        cover_image: coverImageUrl || null,
        category: form.category,
        tags: tagsArray,
        is_featured: form.is_featured,
        is_published: form.is_published,
        published_at: form.is_published
          ? existingBlog?.published_at || new Date().toISOString()
          : null,
        updated_at: new Date().toISOString(),
      };

      if (currentEditingId) {
        const { data, error: updateError } = await supabase
          .from("blogs")
          .update(blogData)
          .eq("id", currentEditingId)
          .select("id")
          .maybeSingle();

        if (updateError) {
          console.error("BLOG UPDATE ERROR:", updateError);
          throw new Error(updateError.message);
        }

        if (!data) {
          throw new Error(
            "No blog was updated. Please check the blog ID and RLS permissions.",
          );
        }

        setNotice("Blog updated successfully!");
      } else {
        const { error: insertError } = await supabase
          .from("blogs")
          .insert(blogData);

        if (insertError) {
          console.error("BLOG INSERT ERROR:", insertError);
          throw new Error(insertError.message);
        }

        setNotice("New blog added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
      setSelectedImage(null);

      await loadBlogs();
    } catch (err: unknown) {
      console.error("BLOG SAVE ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving the blog.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Blog
  const handleDelete = async () => {
    if (!confirmDelete) return;

    setDeletingId(confirmDelete.id);
    setError("");

    const { error } = await supabase
      .from("blogs")
      .delete()
      .eq("id", confirmDelete.id);

    if (error) {
      console.error("BLOG DELETE ERROR:", error);
      setError(error.message);
      setDeletingId(null);
      setConfirmDelete(null);
      return;
    }

    setBlogs((prev) => prev.filter((blog) => blog.id !== confirmDelete.id));

    setNotice("Blog deleted successfully!");
    setConfirmDelete(null);
    setDeletingId(null);
  };

  // Publish / Unpublish
  const togglePublish = async (blog: Blog) => {
    const newStatus = !blog.is_published;

    setError("");
    setNotice("");

    const { error } = await supabase
      .from("blogs")
      .update({
        is_published: newStatus,
        published_at: newStatus
          ? blog.published_at || new Date().toISOString()
          : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", blog.id);

    if (error) {
      console.error("BLOG STATUS ERROR:", error);
      setError(error.message);
      return;
    }

    setBlogs((prev) =>
      prev.map((item) =>
        item.id === blog.id
          ? {
              ...item,
              is_published: newStatus,
              published_at: newStatus
                ? blog.published_at || new Date().toISOString()
                : null,
            }
          : item,
      ),
    );

    setNotice(
      newStatus
        ? "Blog published successfully!"
        : "Blog unpublished successfully!",
    );
  };

  // Featured / Unfeatured
  const toggleFeatured = async (blog: Blog) => {
    const newStatus = !blog.is_featured;

    setError("");
    setNotice("");

    const { error } = await supabase
      .from("blogs")
      .update({
        is_featured: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", blog.id);

    if (error) {
      console.error("BLOG FEATURED ERROR:", error);
      setError(error.message);
      return;
    }

    setBlogs((prev) =>
      prev.map((item) =>
        item.id === blog.id ? { ...item, is_featured: newStatus } : item,
      ),
    );

    setNotice(
      newStatus ? "Blog marked as featured!" : "Blog removed from featured!",
    );
  };

  // Search and Filter
  const filteredBlogs = blogs.filter((blog) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      blog.title.toLowerCase().includes(searchValue) ||
      blog.category?.toLowerCase().includes(searchValue) ||
      blog.slug.toLowerCase().includes(searchValue) ||
      (blog.tags ?? []).some((tag) => tag.toLowerCase().includes(searchValue));

    const matchesFilter =
      filter === "All" ||
      (filter === "Published" && blog.is_published) ||
      (filter === "Draft" && !blog.is_published) ||
      (filter === "Featured" && blog.is_featured);

    return matchesSearch && matchesFilter;
  });

  const publishedCount = blogs.filter((blog) => blog.is_published).length;

  const draftCount = blogs.length - publishedCount;

  const featuredCount = blogs.filter((blog) => blog.is_featured).length;

  return (
    <div className="space-y-7 text-[#E8F2EC]">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-emerald-400">
            CONTENT MANAGEMENT
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Blog Management
          </h2>

          <p className="mt-2 text-sm text-[#82968B]">
            Create, edit and manage your blog articles.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadBlogs()}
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
            Add Blog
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Total Blogs</p>
            <BookOpen size={19} className="text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-bold">{blogs.length}</p>
          <p className="mt-1 text-xs text-[#71877A]">All blog records</p>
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
            <p className="text-sm text-[#82968B]">Drafts</p>
            <FileText size={19} className="text-amber-400" />
          </div>
          <p className="mt-3 text-3xl font-bold">{draftCount}</p>
          <p className="mt-1 text-xs text-[#71877A]">Unpublished articles</p>
        </div>

        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Featured</p>
            <Star size={19} className="text-amber-400" />
          </div>
          <p className="mt-3 text-3xl font-bold">{featuredCount}</p>
          <p className="mt-1 text-xs text-[#71877A]">Featured articles</p>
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
            placeholder="Search blogs by title, category or tags..."
            className="w-full rounded-xl border border-[#263A30] bg-[#101A14] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#607468] focus:border-emerald-500/60"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-[#263A30] bg-[#101A14] px-4 py-3 text-sm text-[#D7E5DB] outline-none focus:border-emerald-500/60"
        >
          <option value="All">All Blogs</option>
          <option value="Published">Published</option>
          <option value="Draft">Drafts</option>
          <option value="Featured">Featured</option>
        </select>
      </div>

      {/* BLOG LIST */}
      <div className="overflow-hidden rounded-2xl border border-[#263A30] bg-[#101A14]">
        <div className="flex items-center justify-between border-b border-[#263A30] px-5 py-4">
          <div>
            <h3 className="font-semibold">Your Blog Posts</h3>
            <p className="mt-1 text-xs text-[#71877A]">
              {filteredBlogs.length} blogs found
            </p>
          </div>

          <Layers size={19} className="text-emerald-400" />
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-sm text-[#82968B]">
            <RefreshCw size={18} className="animate-spin" />
            Loading blogs...
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10">
              <Sparkles size={25} className="text-emerald-400" />
            </div>

            <h3 className="font-semibold text-white">
              {search || filter !== "All"
                ? "No matching blogs found"
                : "No blogs added yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[#82968B]">
              Add your first blog post to start building your portfolio blog
              section.
            </p>

            {!search && filter === "All" && (
              <button
                type="button"
                onClick={openAddForm}
                className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07130B] hover:bg-emerald-400"
              >
                <Plus size={16} />
                Add Your First Blog
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#263A30]">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#142219] lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-[#304439] bg-[#0A130E]">
                    {blog.cover_image ? (
                      <img
                        src={blog.cover_image}
                        alt={blog.title}
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-emerald-400">
                        <ImagePlus size={25} />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="truncate font-semibold text-white">
                        {blog.title}
                      </h4>

                      {blog.is_featured && (
                        <span className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-1 text-[10px] font-semibold text-amber-400">
                          <Star size={11} />
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-xs text-[#71877A]">
                      /{blog.slug}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#82968B]">
                      <span>{blog.category || "Other"}</span>
                      <span className="text-[#405448]">•</span>
                      <span>
                        {new Date(blog.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      blog.is_published
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {blog.is_published ? "Published" : "Draft"}
                  </span>

                  <button
                    type="button"
                    onClick={() => void togglePublish(blog)}
                    title={blog.is_published ? "Unpublish" : "Publish"}
                    className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400"
                  >
                    {blog.is_published ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void toggleFeatured(blog)}
                    title={
                      blog.is_featured ? "Remove featured" : "Make featured"
                    }
                    className={`rounded-lg border p-2.5 transition ${
                      blog.is_featured
                        ? "border-amber-500/30 text-amber-400"
                        : "border-[#304439] text-[#9DB3A3] hover:border-amber-500/40 hover:text-amber-400"
                    }`}
                  >
                    <Star size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(blog)}
                    title="Edit blog"
                    className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmDelete(blog)}
                    title="Delete blog"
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
            setSelectedImage(null);
          }}
        >
          <div
            className="my-auto w-full max-w-3xl rounded-2xl border border-[#304439] bg-[#101A14] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingId ? "Edit Blog Post" : "Create New Blog"}
                </h3>
                <p className="mt-1 text-sm text-[#82968B]">
                  Add your article information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setSelectedImage(null);
                }}
                className="rounded-lg p-2 text-[#82968B] hover:bg-[#1C2B21] hover:text-white"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* TITLE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Blog Title *
                </label>

                <input
                  required
                  value={form.title}
                  onChange={(e) => {
                    const title = e.target.value;

                    setForm((prev) => ({
                      ...prev,
                      title,
                      slug: editingId ? prev.slug : generateSlug(title),
                    }));
                  }}
                  placeholder="e.g. Getting Started with Next.js"
                  className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              {/* SLUG */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  URL Slug *
                </label>

                <input
                  required
                  value={form.slug}
                  onChange={(e) =>
                    handleChange("slug", generateSlug(e.target.value))
                  }
                  placeholder="getting-started-with-nextjs"
                  className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />

                <p className="mt-1.5 text-xs text-[#71877A]">
                  This will be used in your blog URL.
                </p>
              </div>

              {/* EXCERPT */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Short Description / Excerpt
                </label>

                <textarea
                  rows={3}
                  value={form.excerpt}
                  onChange={(e) => handleChange("excerpt", e.target.value)}
                  placeholder="Write a short introduction to your blog..."
                  className="w-full resize-y rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              {/* CONTENT */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Blog Content *
                </label>

                <textarea
                  required
                  rows={12}
                  value={form.content}
                  onChange={(e) => handleChange("content", e.target.value)}
                  placeholder="Write your complete blog content here..."
                  className="w-full resize-y rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm leading-7 text-white outline-none focus:border-emerald-500"
                />

                <p className="mt-1.5 text-xs text-[#71877A]">
                  You can write plain text here. Rich text editor can be added
                  in a later step.
                </p>
              </div>

              {/* CATEGORY AND TAGS */}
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
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#B8CBBE]">
                    <Tag size={15} />
                    Tags
                  </label>

                  <input
                    value={form.tags}
                    onChange={(e) => handleChange("tags", e.target.value)}
                    placeholder="React, Next.js, JavaScript"
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />

                  <p className="mt-1.5 text-xs text-[#71877A]">
                    Separate multiple tags with commas.
                  </p>
                </div>
              </div>

              {/* COVER IMAGE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                  Cover Image
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#40594A] bg-[#0A130E] px-5 py-7 text-center transition hover:border-emerald-500/60">
                  {imagePreview || form.cover_image ? (
                    <img
                      src={imagePreview || form.cover_image}
                      alt="Blog cover preview"
                      className="mb-4 max-h-48 w-full rounded-lg object-cover"
                    />
                  ) : (
                    <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                      <ImagePlus size={24} />
                    </div>
                  )}

                  <span className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                    <Upload size={16} />
                    Choose Cover Image
                  </span>

                  <span className="mt-2 text-xs text-[#71877A]">
                    JPG, PNG, WEBP or GIF · Maximum 5 MB
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setSelectedImage(file);
                    }}
                  />
                </label>

                {selectedImage && (
                  <p className="mt-2 text-xs text-emerald-400">
                    Selected: {selectedImage.name}
                  </p>
                )}

                {form.cover_image && !selectedImage && (
                  <p className="mt-2 text-xs text-[#71877A]">
                    Current cover image is saved. Select another image to
                    replace it.
                  </p>
                )}
              </div>

              {/* FEATURED */}
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#304439] bg-[#0A130E] p-4">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) =>
                    handleChange("is_featured", e.target.checked)
                  }
                  className="size-4 accent-emerald-500"
                />

                <div>
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    <Star size={15} className="text-amber-400" />
                    Featured Blog
                  </p>
                  <p className="mt-1 text-xs text-[#82968B]">
                    Highlight this blog on your portfolio.
                  </p>
                </div>
              </label>

              {/* PUBLISH */}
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
                    Publish this blog
                  </p>
                  <p className="mt-1 text-xs text-[#82968B]">
                    Published blogs can appear on your public portfolio.
                  </p>
                </div>
              </label>

              {error && (
                <p className="flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle size={16} />
                  {error}
                </p>
              )}

              {/* ACTIONS */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setSelectedImage(null);
                  }}
                  className="flex-1 rounded-xl border border-[#304439] px-4 py-3 text-sm font-medium text-[#B8CBBE] transition hover:bg-[#1C2B21]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#07130B] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving || uploading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      {uploading ? "Uploading Image..." : "Saving..."}
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      {editingId ? "Update Blog" : "Create Blog"}
                    </>
                  )}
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

            <h3 className="text-lg font-bold text-white">Delete Blog?</h3>

            <p className="mt-2 text-sm leading-6 text-[#82968B]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {confirmDelete.title}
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
