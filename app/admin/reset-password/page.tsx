import { AdminResetPasswordView } from "@/components/admin/admin-reset-password-view";

type AdminResetPasswordPageProps = {
  searchParams: Promise<{
    resetToken?: string;
    username?: string;
  }>;
};

export default async function AdminResetPasswordPage({
  searchParams,
}: AdminResetPasswordPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <AdminResetPasswordView
      resetToken={resolvedSearchParams.resetToken}
      username={resolvedSearchParams.username}
    />
  );
}
