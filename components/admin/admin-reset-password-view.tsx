"use client";

import Link from "next/link";

import { AdminAuthDivider } from "@/components/admin/admin-auth-divider";
import { AdminFormError } from "@/components/admin/admin-form-error";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useResetPasswordForm } from "@/hooks/use-reset-password-form";

import { AdminAuthLayout } from "./admin-auth-layout";

type AdminResetPasswordViewProps = {
  resetToken?: string;
  username?: string;
};

export function AdminResetPasswordView({
  resetToken = "",
  username = "",
}: AdminResetPasswordViewProps) {
  const { form, formError, onSubmit, isSubmitting } =
    useResetPasswordForm(resetToken);
  const helperError = !resetToken
    ? "Reset token is missing from the password reset flow."
    : null;
  const resolvedError = formError ?? helperError;

  return (
    <AdminAuthLayout
      topLinkHref="/admin/login"
      topLinkLabel="Login"
      title="Reset Password"
      description="Create a new password for the admin account. Layout and spacing stay aligned with the template gold standard."
      quote="Reset password screens should feel like a natural continuation of verification, not a brand-new interface with different visual rules."
      quoteAuthor="PHRI admin system"
    >
      {username ? (
        <p className="text-sm text-muted-foreground">
          Resetting password for{" "}
          <span className="font-medium text-foreground">{username}</span>
        </p>
      ) : null}

      <Form {...form}>
        <form className="grid w-full gap-4" onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter a new password"
                    autoComplete="new-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Confirm your new password"
                    autoComplete="new-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <AdminFormError message={resolvedError} />

          <Button className="w-full" type="submit" disabled={isSubmitting || !resetToken}>
            {isSubmitting ? "Saving..." : "Save New Password"}
          </Button>
        </form>
      </Form>

      <AdminAuthDivider label="After reset" />

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/login">Return to Login</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>This final step posts the verified reset token and the new password to the backend.</p>
        <p>The visual structure still mirrors the template-auth shell instead of introducing a new pattern.</p>
      </div>
    </AdminAuthLayout>
  );
}
