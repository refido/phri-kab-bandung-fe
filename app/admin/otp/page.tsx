import { AdminOtpView } from "@/components/admin/admin-otp-view";

type AdminOtpPageProps = {
  searchParams: Promise<{
    flow?: string;
    username?: string;
  }>;
};

export default async function AdminOtpPage({ searchParams }: AdminOtpPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <AdminOtpView
      username={resolvedSearchParams.username}
      flow={resolvedSearchParams.flow === "register" ? "register" : "reset"}
    />
  );
}
