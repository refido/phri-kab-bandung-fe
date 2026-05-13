import Link from "next/link";
import { redirect } from "next/navigation";

import { AdminDashboardOverview } from "@/components/admin/admin-dashboard-overview";
import { AdminDashboardShell } from "@/components/admin/admin-dashboard-shell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getVerifiedAdminSession } from "@/lib/auth/server";

export default async function AdminDashboardPage() {
  const sessionState = await getVerifiedAdminSession();

  console.log("[admin-auth] AdminDashboardPage session state", {
    status: sessionState.status,
    degraded: sessionState.status === "authenticated" ? sessionState.degraded : false,
    source:
      sessionState.status === "authenticated"
        ? sessionState.session.source ?? "unknown"
        : "none",
  });

  if (sessionState.status === "unauthenticated") {
    console.warn(
      "[admin-auth] AdminDashboardPage redirecting to /admin/login because session is unauthenticated",
    );
    redirect("/admin/login");
  }

  if (sessionState.status === "error") {
    console.error("[admin-auth] AdminDashboardPage rendering error state", {
      message: sessionState.message,
    });

    return (
      <AdminDashboardShell
        title="Dashboard Admin PHRI"
        description="Pantau keanggotaan, listing perusahaan, dan agenda operasional dalam satu tampilan yang mengikuti template UI."
        user={{
          id: "admin",
          username: "Admin",
          role: "admin",
        }}
        sessionNotice={sessionState.message}
      >
        <Card>
          <CardHeader>
            <CardTitle>Unable to Load Dashboard</CardTitle>
            <CardDescription>
              The admin session could not be verified against the backend.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/admin/login">Return to Login</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Back to Website</Link>
            </Button>
          </CardContent>
        </Card>
      </AdminDashboardShell>
    );
  }

  return (
    <AdminDashboardShell
      title="Dashboard Admin PHRI"
      description="Pantau keanggotaan, listing perusahaan, dan agenda operasional dalam satu tampilan yang mengikuti template UI."
      user={sessionState.session.user}
      sessionNotice={sessionState.degraded ? sessionState.message : undefined}
    >
      <AdminDashboardOverview session={sessionState.session} />
    </AdminDashboardShell>
  );
}
