import { redirect } from "next/navigation";

import { AdminAuthView } from "@/components/admin/admin-auth-view";
import { getVerifiedAdminSession } from "@/lib/auth/server";

export default async function AdminRegisterPage() {
  const sessionState = await getVerifiedAdminSession();

  if (sessionState.status === "authenticated") {
    redirect("/admin/dashboard");
  }

  return <AdminAuthView mode="register" />;
}
