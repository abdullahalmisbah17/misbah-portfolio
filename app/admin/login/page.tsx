"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LockKeyhole, Mail, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      //   if (error) {
      //     setError("Invalid email or password.");
      //     return;
      //   }
      if (error) {
        console.error("Supabase Login Error:", error);

        console.error("Error Details:", {
          name: error.name,
          message: error.message,
          status: error.status,
          code: error.code,
          cause: error.cause,
        });

        setError(error.message || "Login failed. Please try again.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071A17] px-4 py-10 text-[#ECFDF5]">
      <div className="w-full max-w-md rounded-2xl border border-[#24443A] bg-[#102923] p-8 shadow-2xl shadow-black/20">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#34D399]">
            <LockKeyhole size={28} />
          </div>

          <h1 className="text-2xl font-bold">Admin Login</h1>

          <p className="mt-2 text-sm text-[#A7BDB5]">
            Sign in to manage your portfolio.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-[#24443A] bg-[#071A17] px-3">
              <Mail size={18} className="text-[#A7BDB5]" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                autoComplete="username"
                required
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#6F8980]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-[#24443A] bg-[#071A17] px-4 py-3 text-sm outline-none placeholder:text-[#6F8980] focus:border-[#10B981]"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#10B981] py-3 font-semibold text-[#071A17] transition hover:bg-[#34D399] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#A7BDB5]">
          Authorized administrators only.
        </p>
      </div>
    </main>
  );
}
