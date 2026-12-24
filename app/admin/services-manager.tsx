/* eslint-disable react-hooks/set-state-in-effect */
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
  Code2,
  Database,
  Lightbulb,
  Layers3,
  MonitorSmartphone,
  Globe,
  BriefcaseBusiness,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

// ============================================
// TYPES
// ============================================

type AboutService = {
  id: string;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type AboutServiceForm = {
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  icon: string;
  display_order: number;
  is_active: boolean;
};

const initialForm: AboutServiceForm = {
  title_en: "",
  title_bn: "",
  description_en: "",
  description_bn: "",
  icon: "Code2",
  display_order: 0,
  is_active: true,
};

// ============================================
// ICON OPTIONS
// ============================================

const iconOptions: { name: string; icon: LucideIcon }[] = [
  { name: "Code2", icon: Code2 },
  { name: "Database", icon: Database },
  { name: "Lightbulb", icon: Lightbulb },
  { name: "Layers3", icon: Layers3 },
  { name: "MonitorSmartphone", icon: MonitorSmartphone },
  { name: "Globe", icon: Globe },
  { name: "BriefcaseBusiness", icon: BriefcaseBusiness },
];

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Database,
  Lightbulb,
  Layers3,
  MonitorSmartphone,
  Globe,
  BriefcaseBusiness,
};

// ============================================
// SUPABASE CLIENT
// ============================================

const supabase = createClient();

// ============================================
// ABOUT SERVICES MANAGER
// ============================================

export default function AboutServicesManager() {
  const [services, setServices] = useState<AboutService[]>([]);
  const [form, setForm] = useState<AboutServiceForm>(initialForm);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<AboutService | null>(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // ============================================
  // LOAD ABOUT SERVICES
  // ============================================

  const loadServices = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("about_services")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      console.error("ABOUT SERVICES FETCH ERROR:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    setServices((data ?? []) as AboutService[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  // ============================================
  // FORM CHANGE
  // ============================================

  const handleChange = (
    field: keyof AboutServiceForm,
    value: string | number | boolean,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ============================================
  // OPEN ADD FORM
  // ============================================

  const openAddForm = () => {
    setEditingId(null);

    setForm({
      ...initialForm,
      display_order: services.length + 1,
    });

    setError("");
    setNotice("");
    setShowForm(true);
  };

  // ============================================
  // OPEN EDIT FORM
  // ============================================

  const openEditForm = (service: AboutService) => {
    setEditingId(service.id);

    setForm({
      title_en: service.title_en ?? "",
      title_bn: service.title_bn ?? "",
      description_en: service.description_en ?? "",
      description_bn: service.description_bn ?? "",
      icon: service.icon ?? "Code2",
      display_order: service.display_order ?? 0,
      is_active: service.is_active,
    });

    setError("");
    setNotice("");
    setShowForm(true);
  };

  // ============================================
  // SAVE ABOUT SERVICE
  // ============================================

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.title_en.trim() ||
      !form.title_bn.trim() ||
      !form.description_en.trim() ||
      !form.description_bn.trim()
    ) {
      setError(
        "Please fill in both English and Bangla titles and descriptions.",
      );
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");

    const serviceData = {
      title_en: form.title_en.trim(),
      title_bn: form.title_bn.trim(),
      description_en: form.description_en.trim(),
      description_bn: form.description_bn.trim(),
      icon: form.icon,
      display_order: Number(form.display_order) || 0,
      is_active: form.is_active,
      updated_at: new Date().toISOString(),
    };

    const currentEditingId = editingId;

    const { data, error } = currentEditingId
      ? await supabase
          .from("about_services")
          .update(serviceData)
          .eq("id", currentEditingId)
          .select("*")
          .maybeSingle()
      : await supabase
          .from("about_services")
          .insert(serviceData)
          .select("*")
          .single();

    if (error) {
      console.error("ABOUT SERVICE SAVE ERROR:", error);
      setError(error.message);
      setSaving(false);
      return;
    }

    if (!data) {
      setError(
        "No service was updated. Please check the service ID and RLS permissions.",
      );
      setSaving(false);
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);

    await loadServices();

    setNotice(
      currentEditingId
        ? "About service updated successfully!"
        : "New About service added successfully!",
    );

    setSaving(false);
  };

  // ============================================
  // DELETE ABOUT SERVICE
  // ============================================

  const handleDelete = async () => {
    if (!confirmDelete) return;

    setDeletingId(confirmDelete.id);
    setError("");

    const { data, error } = await supabase
      .from("about_services")
      .delete()
      .eq("id", confirmDelete.id)
      .select("id")
      .maybeSingle();

    if (error) {
      console.error("ABOUT SERVICE DELETE ERROR:", error);
      setError(error.message);
      setDeletingId(null);
      setConfirmDelete(null);
      return;
    }

    if (!data) {
      setError("Service was not deleted. Check its ID and RLS permissions.");
      setDeletingId(null);
      setConfirmDelete(null);
      return;
    }

    setServices((prev) =>
      prev.filter((service) => service.id !== confirmDelete.id),
    );

    setNotice("About service deleted successfully!");
    setConfirmDelete(null);
    setDeletingId(null);
  };

  // ============================================
  // ACTIVATE / DEACTIVATE
  // ============================================

  const toggleStatus = async (service: AboutService) => {
    const newStatus = !service.is_active;

    setUpdatingId(service.id);
    setError("");
    setNotice("");

    const { data, error } = await supabase
      .from("about_services")
      .update({
        is_active: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", service.id)
      .select("id, is_active")
      .maybeSingle();

    if (error) {
      console.error("ABOUT SERVICE STATUS ERROR:", error);
      setError(error.message);
      setUpdatingId(null);
      return;
    }

    if (!data) {
      setError("Service status was not updated. Check RLS permissions.");
      setUpdatingId(null);
      return;
    }

    setServices((prev) =>
      prev.map((item) =>
        item.id === service.id ? { ...item, is_active: data.is_active } : item,
      ),
    );

    setNotice(
      newStatus
        ? "About service activated successfully!"
        : "About service deactivated successfully!",
    );

    setUpdatingId(null);
  };

  // ============================================
  // SEARCH AND FILTER
  // ============================================

  const filteredServices = services.filter((service) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      service.title_en,
      service.title_bn,
      service.description_en,
      service.description_bn,
      service.icon,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchText);

    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && service.is_active) ||
      (filter === "Inactive" && !service.is_active);

    return matchesSearch && matchesFilter;
  });

  const activeCount = services.filter((service) => service.is_active).length;

  const inactiveCount = services.length - activeCount;

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="space-y-7 text-[#E8F2EC]">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-emerald-400">
            CONTENT MANAGEMENT
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            About Services Management
          </h2>

          <p className="mt-2 text-sm text-[#82968B]">
            Manage your About section cards in English and Bangla.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadServices()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#263A30] bg-[#111C16] px-4 py-3 text-sm text-[#A9BDB0] transition hover:border-emerald-500/40 hover:text-emerald-400 disabled:opacity-50"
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
            Add Card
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
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <span className="flex items-center gap-2">
            <AlertCircle size={17} className="shrink-0" />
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
            <p className="text-sm text-[#82968B]">Total Cards</p>
            <Layers size={19} className="text-emerald-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{services.length}</p>

          <p className="mt-1 text-xs text-[#71877A]">All About cards</p>
        </div>

        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Active</p>
            <Eye size={19} className="text-emerald-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{activeCount}</p>

          <p className="mt-1 text-xs text-[#71877A]">Visible on portfolio</p>
        </div>

        <div className="rounded-2xl border border-[#263A30] bg-[#101A14] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#82968B]">Inactive</p>
            <EyeOff size={19} className="text-amber-400" />
          </div>

          <p className="mt-3 text-3xl font-bold">{inactiveCount}</p>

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
            placeholder="Search About cards..."
            className="w-full rounded-xl border border-[#263A30] bg-[#101A14] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#607468] focus:border-emerald-500/60"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-[#263A30] bg-[#101A14] px-4 py-3 text-sm text-[#D7E5DB] outline-none focus:border-emerald-500/60"
        >
          <option value="All">All Cards</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* ABOUT SERVICES LIST */}

      <div className="overflow-hidden rounded-2xl border border-[#263A30] bg-[#101A14]">
        <div className="flex items-center justify-between border-b border-[#263A30] px-5 py-4">
          <div>
            <h3 className="font-semibold">About Section Cards</h3>

            <p className="mt-1 text-xs text-[#71877A]">
              {filteredServices.length} cards found
            </p>
          </div>

          <Layers size={19} className="text-emerald-400" />
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-sm text-[#82968B]">
            <RefreshCw size={18} className="animate-spin" />
            Loading About cards...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10">
              <Sparkles size={25} className="text-emerald-400" />
            </div>

            <h3 className="font-semibold text-white">
              {search || filter !== "All"
                ? "No matching cards found"
                : "No About cards added yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[#82968B]">
              Add a card to start managing your About section.
            </p>

            {!search && filter === "All" && (
              <button
                type="button"
                onClick={openAddForm}
                className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07130B] hover:bg-emerald-400"
              >
                <Plus size={16} />
                Add Your First Card
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#263A30]">
            {filteredServices.map((service) => {
              const Icon = iconMap[service.icon] ?? Code2;

              return (
                <div
                  key={service.id}
                  className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#142219] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/15 bg-emerald-500/10 text-emerald-400">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-semibold text-white">
                        {service.title_en}
                      </h4>

                      <p className="mt-1 text-sm text-[#9DB3A3]">
                        {service.title_bn}
                      </p>

                      <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#82968B]">
                        {service.description_en}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#82968B]">
                        <span>{service.icon}</span>
                        <span>•</span>
                        <span>Order: {service.display_order}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                        service.is_active
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {service.is_active ? "Active" : "Inactive"}
                    </span>

                    <button
                      type="button"
                      onClick={() => void toggleStatus(service)}
                      disabled={updatingId === service.id}
                      title={service.is_active ? "Deactivate" : "Activate"}
                      className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400 disabled:opacity-50"
                    >
                      {updatingId === service.id ? (
                        <RefreshCw size={16} className="animate-spin" />
                      ) : service.is_active ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(service)}
                      title="Edit card"
                      className="rounded-lg border border-[#304439] p-2.5 text-[#9DB3A3] transition hover:border-emerald-500/40 hover:text-emerald-400"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDelete(service)}
                      title="Delete card"
                      className="rounded-lg border border-[#49302E] p-2.5 text-red-400 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}

      {showForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!saving) {
              setShowForm(false);
              setEditingId(null);
            }
          }}
        >
          <div
            className="my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#304439] bg-[#101A14] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingId ? "Edit About Card" : "Add New About Card"}
                </h3>

                <p className="mt-1 text-sm text-[#82968B]">
                  Enter card information in both languages.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                disabled={saving}
                className="rounded-lg p-2 text-[#82968B] hover:bg-[#1C2B21] hover:text-white"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* TITLES */}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Title (English) *
                  </label>

                  <input
                    required
                    value={form.title_en}
                    onChange={(e) => handleChange("title_en", e.target.value)}
                    placeholder="Frontend Development"
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Title (Bangla) *
                  </label>

                  <input
                    required
                    value={form.title_bn}
                    onChange={(e) => handleChange("title_bn", e.target.value)}
                    placeholder="ফ্রন্টএন্ড ডেভেলপমেন্ট"
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* DESCRIPTIONS */}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Description (English) *
                  </label>

                  <textarea
                    required
                    rows={4}
                    value={form.description_en}
                    onChange={(e) =>
                      handleChange("description_en", e.target.value)
                    }
                    placeholder="Describe this card..."
                    className="w-full resize-y rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Description (Bangla) *
                  </label>

                  <textarea
                    required
                    rows={4}
                    value={form.description_bn}
                    onChange={(e) =>
                      handleChange("description_bn", e.target.value)
                    }
                    placeholder="কার্ডের বিবরণ লিখুন..."
                    className="w-full resize-y rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* ICON AND ORDER */}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Card Icon
                  </label>

                  <select
                    value={form.icon}
                    onChange={(e) => handleChange("icon", e.target.value)}
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  >
                    {iconOptions.map((option) => (
                      <option key={option.name} value={option.name}>
                        {option.name}
                      </option>
                    ))}
                  </select>

                  <p className="mt-1 text-xs text-[#71877A]">
                    Select an icon for this card.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#B8CBBE]">
                    Display Order
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={form.display_order}
                    onChange={(e) =>
                      handleChange("display_order", Number(e.target.value))
                    }
                    className="w-full rounded-xl border border-[#304439] bg-[#0A130E] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* ACTIVE STATUS */}

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#304439] bg-[#0A130E] p-4">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => handleChange("is_active", e.target.checked)}
                  className="size-4 accent-emerald-500"
                />

                <div>
                  <p className="text-sm font-medium text-white">
                    Activate this card
                  </p>

                  <p className="mt-1 text-xs text-[#82968B]">
                    Active cards can appear on your public portfolio.
                  </p>
                </div>
              </label>

              {error && <p className="text-sm text-red-400">{error}</p>}

              {/* FORM BUTTONS */}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                  disabled={saving}
                  className="flex-1 rounded-xl border border-[#304439] px-4 py-3 text-sm font-medium text-[#B8CBBE] transition hover:bg-[#1C2B21] disabled:opacity-50"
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
                      ? "Update Card"
                      : "Add Card"}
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

            <h3 className="text-lg font-bold text-white">Delete About Card?</h3>

            <p className="mt-2 text-sm leading-6 text-[#82968B]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {confirmDelete.title_en}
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
