import { redirect } from "next/navigation";

import { getVerifiedAdminSession } from "@/lib/auth/server";

export default async function AdminIndexPage() {
  const sessionState = await getVerifiedAdminSession();

  redirect(sessionState.status === "authenticated" ? "/admin/dashboard" : "/admin/login");
}
