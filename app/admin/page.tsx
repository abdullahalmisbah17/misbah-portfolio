import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AdminDashboard from "./admin-dashboard";

export default async function AdminPage() {
  const supabase = await createClient();

  // Check authenticated session
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/admin/login");
  }

  // Check authorized admin email
  const userEmail =
    typeof data.claims.email === "string"
      ? data.claims.email.toLowerCase()
      : "";

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!adminEmail || userEmail !== adminEmail) {
    redirect("/admin/login");
  }

  // Fetch dashboard statistics
  const [projectsResult, messagesResult] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),

    supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true }),
  ]);

  const dashboardStats = {
    projects: projectsResult.error ? null : (projectsResult.count ?? 0),
    messages: messagesResult.error ? null : (messagesResult.count ?? 0),
    skills: null as number | null,
    blogPosts: null as number | null,
  };

  return (
    <AdminDashboard userEmail={userEmail} dashboardStats={dashboardStats} />
  );
}
