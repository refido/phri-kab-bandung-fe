import { AdminCrudPage } from "./admin-crud-page";
import type { AdminContentPageConfig } from "./admin-content-data";
import { AdminDashboardShell } from "./admin-dashboard-shell";

export function AdminContentPage({
  config,
}: {
  config: AdminContentPageConfig;
}) {
  return (
    <AdminDashboardShell
      title={config.title}
      description={config.description}
      breadcrumb={config.breadcrumb}
      activeHref={config.href}
    >
      <AdminCrudPage config={config} />
    </AdminDashboardShell>
  );
}
