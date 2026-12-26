import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { AdminLogin } from "@/components/admin-login";
import { AdminDashboard } from "@/components/admin-dashboard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Panel administrativo", robots: { index: false, follow: false } };

export default async function AdminPage() {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Could not verify admin session", error);
  }
  return user ? <AdminDashboard user={{ name: user.name, email: user.email }} /> : <AdminLogin />;
}
