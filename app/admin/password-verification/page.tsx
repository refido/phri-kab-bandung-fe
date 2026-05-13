import { redirect } from "next/navigation";

import { AdminPasswordVerificationView } from "@/components/admin/admin-password-verification-view";
import { getVerifiedAdminSession } from "@/lib/auth/server";

export default async function AdminPasswordVerificationPage() {
  const sessionState = await getVerifiedAdminSession();

  if (sessionState.status === "authenticated") {
    redirect("/admin/dashboard");
  }

  return <AdminPasswordVerificationView />;
}
