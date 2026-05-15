import { AdminContentPage } from "@/components/admin/admin-content-page";
import { getAdminContentPage } from "@/components/admin/admin-content-data";

export default function AdminEventsPage() {
  return <AdminContentPage config={getAdminContentPage("events")} />;
}
