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
  FormMessage,
} from "@/components/ui/form";
import { InputOTP } from "@/components/ui/input-otp";
import { useOtpForm } from "@/hooks/use-otp-form";

import { AdminAuthLayout } from "./admin-auth-layout";

type AdminOtpViewProps = {
  username?: string;
  flow?: "register" | "reset";
};

export function AdminOtpView({
  username = "",
  flow = "reset",
}: AdminOtpViewProps) {
  const { form, formError, onSubmit, resendCode, isSubmitting, isResending } =
    useOtpForm({ username, flow });
  const helperError = !username
    ? "Username is missing from the verification flow."
    : null;
  const topLinkHref =
    flow === "register" ? "/admin/register" : "/admin/password-verification";
  const topLinkLabel = flow === "register" ? "Register" : "Back";
  const resolvedError = formError ?? helperError;

  return (
    <AdminAuthLayout
      topLinkHref={topLinkHref}
      topLinkLabel={topLinkLabel}
      title="Enter Verification Code"
      description="Enter the 6-digit code sent for your admin account. This screen keeps the same template-auth rhythm as the rest of the flow."
      quote="OTP verification should keep the same typography, spacing, and card rhythm as the rest of the auth experience."
      quoteAuthor="PHRI admin system"
    >
      <div className="grid w-full gap-4">
        <div className="grid gap-2 text-center">
          <p className="text-sm text-muted-foreground">
            Code sent for{" "}
            <span className="font-medium text-foreground">
              {username || "the selected admin account"}
            </span>
          </p>
        </div>

        <Form {...form}>
          <form className="grid w-full gap-4" onSubmit={onSubmit}>
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <InputOTP
                      length={6}
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            <AdminFormError message={resolvedError} />

            <Button className="w-full" type="submit" disabled={isSubmitting || !username}>
              {isSubmitting ? "Verifying..." : "Verify Code"}
            </Button>
          </form>
        </Form>
      </div>

      <AdminAuthDivider label="Need a new code?" />

      <div className="flex w-full gap-2">
        <Button
          variant="outline"
          className="flex-1"
          type="button"
          disabled={isResending || !username}
          onClick={resendCode}
        >
          {isResending ? "Sending..." : "Resend"}
        </Button>
        <Button variant="outline" asChild className="flex-1">
          <Link href="/admin/login">Cancel</Link>
        </Button>
      </div>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>The OTP flow now calls the backend verify endpoint while preserving the template-auth spacing.</p>
        <p>
          {flow === "register"
            ? "Successful verification returns the user to the login screen."
            : "Successful verification should return a reset token before continuing to the password reset screen."}
        </p>
      </div>
    </AdminAuthLayout>
  );
}
