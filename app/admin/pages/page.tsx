import { AdminContentPage } from "@/components/admin/admin-content-page";
import { getAdminContentPage } from "@/components/admin/admin-content-data";

export default function AdminPagesPage() {
  return <AdminContentPage config={getAdminContentPage("pages")} />;
}
