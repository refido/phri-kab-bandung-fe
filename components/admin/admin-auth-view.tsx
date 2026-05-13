"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";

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
import { useLoginForm } from "@/hooks/use-login-form";
import { useRegisterForm } from "@/hooks/use-register-form";

import { AdminAuthLayout } from "./admin-auth-layout";

type AdminAuthViewProps = {
  mode: "login" | "register";
};

const content = {
  login: {
    title: "Login to Admin Dashboard",
    description:
      "Use your admin credentials to access the PHRI dashboard with the same template-auth shell from the design source.",
    quote:
      "The login screen should feel identical in structure and spacing to the template, while now connecting to the real backend flow.",
    quoteAuthor: "PHRI admin system",
    topLinkHref: "/admin/register",
    topLinkLabel: "Register",
  },
  register: {
    title: "Create Admin Account",
    description:
      "Register a new admin account using the same gold-standard auth composition defined in the template folder.",
    quote:
      "Registration should share the same shell, spacing, and typography as sign-in so the auth flow feels consistent end to end.",
    quoteAuthor: "PHRI admin system",
    topLinkHref: "/admin/login",
    topLinkLabel: "Login",
  },
} as const;

export function AdminAuthView({ mode }: AdminAuthViewProps) {
  const copy = content[mode];

  return (
    <AdminAuthLayout
      topLinkHref={copy.topLinkHref}
      topLinkLabel={copy.topLinkLabel}
      title={copy.title}
      description={copy.description}
      quote={copy.quote}
      quoteAuthor={copy.quoteAuthor}
    >
      {mode === "login" ? <LoginFormContent /> : <RegisterFormContent />}
    </AdminAuthLayout>
  );
}

function LoginFormContent() {
  const { form, formError, onSubmit, isSubmitting } = useLoginForm();

  return (
    <>
      <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="size-4" />
        Secure admin access
      </div>

      <Form {...form}>
        <form className="grid w-full gap-4" onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="userLogin"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your username"
                    autoComplete="username"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                    autoComplete="current-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end">
            <Link
              href="/admin/password-verification"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Forgot password?
            </Link>
          </div>

          <AdminFormError message={formError} />

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing In..." : "Continue to Dashboard"}
          </Button>
        </form>
      </Form>

      <AdminAuthDivider label="Need password recovery?" />

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/password-verification">Password Verification</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>
          This screen preserves the template composition while validating
          credentials against the backend.
        </p>
        <p>
          Routes stay protected on the server, and the auth token is stored in
          an httpOnly cookie.
        </p>
      </div>

      <p className="text-muted-foreground px-8 text-center text-sm">
        By continuing, you are signing in to the operational admin dashboard.
      </p>
    </>
  );
}

function RegisterFormContent() {
  const { form, formError, onSubmit, isSubmitting } = useRegisterForm();

  return (
    <>
      <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="size-4" />
        Admin onboarding
      </div>

      <Form {...form}>
        <form className="grid w-full gap-4" onSubmit={onSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                  <Input
                    placeholder="Enter your username"
                    autoComplete="username"
                    {...field}
                  />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fullname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your full name"
                      autoComplete="name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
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
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <AdminFormError message={formError} />

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
      </Form>

      <AdminAuthDivider label="Already have admin access?" />

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/login">Back to Login</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>
          Registration keeps the same template-auth structure, then continues
          directly into OTP verification.
        </p>
        <p>
          The next step stays inside the same auth shell so the flow feels
          consistent end to end.
        </p>
      </div>

      <p className="text-muted-foreground px-8 text-center text-sm">
        Registration uses the backend endpoint and then continues through the
        verification flow.
      </p>
    </>
  );
}
