"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Mail,
  MailOpen,
  Trash2,
  RefreshCw,
  Search,
  X,
  Clock3,
  UserRound,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: "read" | "unread";
  created_at: string;
};

type FilterType = "all" | "unread" | "read";

export default function MessagesManager() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null,
  );

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [confirmDelete, setConfirmDelete] = useState<ContactMessage | null>(
    null,
  );

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // LOAD MESSAGES
  const loadMessages = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);

    setError("");

    try {
      const supabase = createClient();

      const { data, error: fetchError } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setMessages((data ?? []) as ContactMessage[]);
    } catch (err) {
      console.error("Failed to load messages:", err);
      setError("Unable to load messages. Please try again.");
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  // INITIAL LOAD
  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  // SUPABASE REALTIME SUBSCRIPTION
  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel("admin-contact-messages")

      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "contact_messages",
        },
        (payload) => {
          console.log("CONTACT MESSAGE EVENT:", payload);

          void loadMessages(false);

          if (payload.eventType === "INSERT") {
            console.log("NEW MESSAGE RECEIVED:", payload.new);
            setNotice("New message received!");
          }
        },
      )

      .subscribe((status, err) => {
        console.log("MESSAGES REALTIME STATUS:", status);

        if (err) {
          console.error("REALTIME ERROR:", err);
        }

        if (status === "CHANNEL_ERROR") {
          console.error("Messages Realtime subscription failed.");
        }

        if (status === "SUBSCRIBED") {
          console.log("Messages Realtime Connected Successfully!");
        }
      });
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [loadMessages]);

  // COUNTS
  const unreadCount = messages.filter(
    (message) => message.status === "unread",
  ).length;

  const readCount = messages.filter(
    (message) => message.status === "read",
  ).length;

  // SEARCH AND FILTER
  const filteredMessages = messages.filter((message) => {
    const matchesFilter = filter === "all" || message.status === filter;

    const keyword = search.toLowerCase().trim();

    const matchesSearch = [
      message.name,
      message.email,
      message.subject ?? "",
      message.message,
    ]
      .join(" ")
      .toLowerCase()
      .includes(keyword);

    return matchesFilter && matchesSearch;
  });

  // MARK READ / UNREAD
  async function toggleStatus(message: ContactMessage) {
    setUpdatingId(message.id);
    setError("");
    setNotice("");

    const nextStatus = message.status === "unread" ? "read" : "unread";

    try {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("contact_messages")
        .update({ status: nextStatus })
        .eq("id", message.id);

      if (updateError) throw updateError;

      setMessages((previous) =>
        previous.map((item) =>
          item.id === message.id ? { ...item, status: nextStatus } : item,
        ),
      );

      setSelectedMessage((previous) =>
        previous?.id === message.id
          ? { ...previous, status: nextStatus }
          : previous,
      );

      setNotice(
        nextStatus === "read"
          ? "Message marked as read."
          : "Message marked as unread.",
      );
    } catch (err) {
      console.error("Failed to update message:", err);
      setError("Could not update message status.");
    } finally {
      setUpdatingId(null);
    }
  }

  // DELETE MESSAGE
  async function deleteMessage() {
    if (!confirmDelete) return;

    const messageId = confirmDelete.id;

    setDeletingId(messageId);
    setError("");
    setNotice("");

    try {
      const supabase = createClient();

      const { data: deletedRows, error: deleteError } = await supabase
        .from("contact_messages")
        .delete()
        .eq("id", messageId)
        .select("id");

      if (deleteError) throw deleteError;

      if (!deletedRows || deletedRows.length === 0) {
        throw new Error(
          "Message was not deleted from the database. Check admin permissions.",
        );
      }

      setMessages((previous) =>
        previous.filter((message) => message.id !== messageId),
      );

      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null);
      }

      setConfirmDelete(null);
      setNotice("Message deleted successfully.");
    } catch (err) {
      console.error("Failed to delete message:", err);
      setError("Could not delete this message.");
    } finally {
      setDeletingId(null);
    }
  }

  // DATE FORMAT
  function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    }).format(new Date(date));
  }

  return (
    <section className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Messages",
            value: messages.length,
            icon: Mail,
          },
          {
            label: "Unread Messages",
            value: unreadCount,
            icon: MailOpen,
          },
          {
            label: "Read Messages",
            value: readCount,
            icon: CheckCircle2,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#24443A] bg-[#102923] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#A7BDB5]">{item.label}</p>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#34D399]">
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="mt-4 text-3xl font-bold">{item.value}</h3>
            </div>
          );
        })}
      </div>

      {/* INBOX */}
      <div className="overflow-hidden rounded-2xl border border-[#24443A] bg-[#102923]">
        {/* HEADER */}
        <div className="flex flex-col gap-4 border-b border-[#24443A] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#ECFDF5]">
                Contact Inbox
              </h3>

              <p className="mt-1 text-xs text-[#91AAA0]">
                Manage messages received from your portfolio.
              </p>
            </div>

            <button
              onClick={() => {
                setNotice("");
                void loadMessages();
              }}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#315344] px-4 py-2.5 text-xs font-semibold text-[#34D399] transition hover:border-[#10B981] hover:bg-[#10B981]/10 disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {/* FILTERS AND SEARCH */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["all", "All Messages", messages.length],
                  ["unread", "Unread", unreadCount],
                  ["read", "Read", readCount],
                ] as const
              ).map(([value, label, count]) => (
                <button
                  key={value}
                  onClick={() => setFilter(value)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    filter === value
                      ? "bg-[#10B981] text-[#071A17]"
                      : "border border-[#315344] text-[#A7BDB5] hover:border-[#10B981]/50 hover:text-[#34D399]"
                  }`}
                >
                  {label} ({count})
                </button>
              ))}
            </div>

            <div className="flex h-10 items-center gap-2 rounded-xl border border-[#315344] bg-[#071A17] px-3 md:w-64">
              <Search size={15} className="text-[#78958A]" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages..."
                className="w-full bg-transparent text-xs text-[#ECFDF5] outline-none placeholder:text-[#668277]"
              />
            </div>
          </div>
        </div>

        {/* FEEDBACK */}
        {error && (
          <div className="m-5 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {notice && (
          <div className="m-5 flex items-center justify-between gap-3 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-3 text-xs text-[#34D399]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} />
              {notice}
            </div>

            <button
              onClick={() => setNotice("")}
              className="rounded p-1 hover:bg-[#10B981]/10"
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* MESSAGE LIST */}
        <div className="divide-y divide-[#24443A]">
          {loading ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <RefreshCw size={25} className="animate-spin text-[#34D399]" />

              <p className="mt-4 text-sm text-[#A7BDB5]">Loading messages...</p>
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/10 text-[#34D399]">
                <Mail size={24} />
              </div>

              <h3 className="mt-4 text-sm font-semibold">No messages found</h3>

              <p className="mt-2 text-xs text-[#78958A]">
                {search
                  ? "Try another search keyword."
                  : "Messages from your portfolio visitors will appear here."}
              </p>
            </div>
          ) : (
            filteredMessages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-4 p-5 transition hover:bg-[#0B211B]/70 sm:flex-row sm:items-center sm:justify-between ${
                  message.status === "unread" ? "bg-[#10B981]/[0.035]" : ""
                }`}
              >
                <button
                  onClick={() => setSelectedMessage(message)}
                  className="flex min-w-0 flex-1 items-start gap-3 text-left"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#10B981]/20 bg-[#10B981]/10 text-[#34D399]">
                    <UserRound size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className={`truncate text-sm ${
                          message.status === "unread"
                            ? "font-bold text-[#ECFDF5]"
                            : "font-medium text-[#A7BDB5]"
                        }`}
                      >
                        {message.name}
                      </p>

                      {message.status === "unread" && (
                        <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[9px] font-bold text-[#34D399]">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-xs text-[#78958A]">
                      {message.email}
                    </p>

                    <p className="mt-2 truncate text-xs font-semibold text-[#ECFDF5]">
                      {message.subject || "No subject"}
                    </p>

                    <p className="mt-1 line-clamp-1 text-xs text-[#78958A]">
                      {message.message}
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-[10px] text-[#668277]">
                      <Clock3 size={12} />
                      {formatDate(message.created_at)}
                    </p>
                  </div>
                </button>

                {/* MESSAGE ACTIONS */}
                <div className="flex items-center gap-2 sm:justify-end">
                  <button
                    onClick={() => toggleStatus(message)}
                    disabled={updatingId === message.id}
                    title={
                      message.status === "unread"
                        ? "Mark as read"
                        : "Mark as unread"
                    }
                    className="flex h-9 items-center gap-2 rounded-lg border border-[#315344] px-3 text-[11px] font-semibold text-[#34D399] transition hover:bg-[#10B981]/10 disabled:opacity-50"
                  >
                    {message.status === "unread" ? (
                      <MailOpen size={15} />
                    ) : (
                      <Mail size={15} />
                    )}

                    {message.status === "unread" ? "Mark Read" : "Unread"}
                  </button>

                  <button
                    onClick={() => setConfirmDelete(message)}
                    title="Delete message"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/20 text-red-400 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t border-[#24443A] px-5 py-4">
          <p className="text-[10px] text-[#78958A]">
            Showing {filteredMessages.length} of {messages.length} messages
          </p>
        </div>
      </div>

      {/* MESSAGE DETAILS MODAL */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#315344] bg-[#0A211B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#24443A] p-5">
              <div>
                <p className="text-[10px] font-bold tracking-[2px] text-[#34D399]">
                  MESSAGE DETAILS
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  {selectedMessage.subject || "No subject"}
                </h3>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-lg p-2 text-[#91AAA0] hover:bg-[#183D32]"
                aria-label="Close message"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/10 text-[#34D399]">
                  <UserRound size={22} />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold">{selectedMessage.name}</p>

                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="break-all text-xs text-[#34D399] hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#78958A]">
                <Clock3 size={14} />
                {formatDate(selectedMessage.created_at)}
              </div>

              <div className="rounded-xl border border-[#24443A] bg-[#071A17] p-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#34D399]">
                  <MessageSquare size={15} />
                  Message
                </div>

                <p className="whitespace-pre-wrap break-words text-sm leading-8 text-[#C5D8CF]">
                  {selectedMessage.message}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                    `Re: ${selectedMessage.subject || "Your message"}`,
                  )}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#10B981] px-4 py-3 text-xs font-bold text-[#071A17] transition hover:bg-[#34D399]"
                >
                  Reply via Email
                </a>

                <button
                  onClick={() => toggleStatus(selectedMessage)}
                  disabled={updatingId === selectedMessage.id}
                  className="rounded-xl border border-[#315344] px-4 py-3 text-xs font-semibold text-[#34D399] transition hover:bg-[#10B981]/10 disabled:opacity-50"
                >
                  {selectedMessage.status === "unread"
                    ? "Mark as Read"
                    : "Mark as Unread"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => {
            if (deletingId === null) setConfirmDelete(null);
          }}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#315344] bg-[#0A211B] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <Trash2 size={22} />
            </div>

            <h3 className="text-lg font-bold">Delete this message?</h3>

            <p className="mt-2 text-sm leading-6 text-[#91AAA0]">
              This message from {confirmDelete.name} will be permanently
              deleted. This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                disabled={deletingId !== null}
                className="flex-1 rounded-xl border border-[#315344] px-4 py-3 text-xs font-semibold text-[#A7BDB5] hover:bg-[#183D32]"
              >
                Cancel
              </button>

              <button
                onClick={deleteMessage}
                disabled={deletingId !== null}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-xs font-bold text-white transition hover:bg-red-400 disabled:opacity-50"
              >
                {deletingId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
