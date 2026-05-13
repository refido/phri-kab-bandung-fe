"use client";

import Link from "next/link";
import { KeyRound } from "lucide-react";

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
import { usePasswordVerificationForm } from "@/hooks/use-password-verification-form";

import { AdminAuthLayout } from "./admin-auth-layout";

export function AdminPasswordVerificationView() {
  const { form, formError, onSubmit, isSubmitting } =
    usePasswordVerificationForm();

  return (
    <AdminAuthLayout
      topLinkHref="/admin/login"
      topLinkLabel="Login"
      title="Password Verification"
      description="Enter your admin username to request a verification code and continue the password recovery flow."
      quote="Recovery states should feel like part of the same authentication system, not a disconnected form with different spacing or structure."
      quoteAuthor="PHRI admin system"
    >
      <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <KeyRound className="size-4" />
        Password recovery
      </div>

      <Form {...form}>
        <form className="grid w-full gap-4" onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your username" autoComplete="username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <AdminFormError message={formError} />

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending Code..." : "Send Verification Code"}
          </Button>
        </form>
      </Form>

      <AdminAuthDivider label="Alternative navigation" />

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/login">Back to Login</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>This page keeps the same template-auth structure while now sending a real OTP request.</p>
        <p>The backend endpoint expects a username, so recovery starts from that account identifier.</p>
      </div>

      <p className="text-muted-foreground px-8 text-center text-sm">
        Once the code is sent, the flow continues into the OTP screen without changing layout patterns.
      </p>
    </AdminAuthLayout>
  );
}
