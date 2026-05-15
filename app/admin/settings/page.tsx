import { AdminContentPage } from "@/components/admin/admin-content-page";
import { getAdminContentPage } from "@/components/admin/admin-content-data";

export default function AdminSettingsPage() {
  return <AdminContentPage config={getAdminContentPage("settings")} />;
}
