import { AdminDashboardOverview } from "@/components/admin/admin-dashboard-overview";
import { AdminDashboardShell } from "@/components/admin/admin-dashboard-shell";

export default function AdminDashboardPage() {
  return (
    <AdminDashboardShell
      title="Dashboard Admin PHRI"
      description="Pantau keanggotaan, listing perusahaan, dan agenda operasional dalam satu tampilan yang mengikuti template UI."
      breadcrumb="Admin / Dashboard"
      activeHref="/admin/dashboard"
    >
      <AdminDashboardOverview />
    </AdminDashboardShell>
  );
}
