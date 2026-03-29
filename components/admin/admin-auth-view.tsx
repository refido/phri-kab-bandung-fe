"use client";
import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { AdminAuthLayout } from "./admin-auth-layout";
import {
  authAction,
  submitLogin,
  submitRegister,
} from "@/app/admin/action/actions";
import { useActionState } from "react";

type AdminAuthViewProps = {
  mode: "login" | "register";
};

const content = {
  login: {
    title: "Login to Admin Dashboard",
    description:
      "Use the template auth layout for admin access. Clerk is removed and no real authentication request is sent yet.",
    quote:
      "The login screen should feel identical in structure and spacing to the template, even before backend auth is connected.",
    quoteAuthor: "PHRI admin prototype",
    topLinkHref: "/admin/register",
    topLinkLabel: "Register",
    submitHref: "/admin/dashboard",
    submitLabel: "Continue to Dashboard",
    secondaryHref: "/admin/password-verification",
    secondaryLabel: "Password Verification",
    helperTitle: "Need password recovery?",
    footer:
      "This login form keeps the template rhythm and component structure, but all actions stay frontend-only for now.",
  },
  register: {
    title: "Create Admin Account",
    description:
      "Register a new admin account using the same gold-standard auth composition from the template folder.",
    quote:
      "Registration should share the same shell, spacing, and typography as sign-in so the auth flow feels consistent end to end.",
    quoteAuthor: "PHRI admin prototype",
    topLinkHref: "/admin/login",
    topLinkLabel: "Login",
    submitHref: "/admin/dashboard",
    submitLabel: "Create Account",
    secondaryHref: "/admin/login",
    secondaryLabel: "Back to Login",
    helperTitle: "Already have admin access?",
    footer:
      "Only the template UI is implemented here. Backend registration and role management can be connected later.",
  },
} as const;

export function AdminAuthView({ mode }: AdminAuthViewProps) {
  const isLogin = mode === "login";
  const copy = content[mode];
  const [state, formAction, isPending] = useActionState(authAction, null);
  return (
    <AdminAuthLayout
      topLinkHref={copy.topLinkHref}
      topLinkLabel={copy.topLinkLabel}
      title={copy.title}
      description={copy.description}
      quote={copy.quote}
      quoteAuthor={copy.quoteAuthor}
    >
      <Link
        href="/admin/dashboard"
        className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <LayoutDashboard className="size-4" />
        Preview dashboard
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>

      <form className="grid w-full gap-4" action={formAction}>
        <input type="hidden" name="authMode" value={mode} />

        {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
        {!isLogin ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" placeholder="Admin PHRI" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="position">Position</Label>
              <Input id="position" placeholder="Sekretariat" />
            </div>
          </div>
        ) : null}

        <div className="grid gap-2">
          <Label htmlFor="email">Username</Label>
          <Input
            id="email"
            // type="email"
            name="email"
            placeholder="admin@phri-bandung.id"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
          />
        </div>

        {!isLogin ? (
          <div className="grid gap-2">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Confirm your password"
            />
          </div>
        ) : (
          <div className="flex justify-end">
            <Link
              href="/admin/password-verification"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Forgot password?
            </Link>
          </div>
        )}

        <Button className="w-full" type="submit" disabled={isPending}>
          {isPending ? "Processing..." : copy.submitLabel}
        </Button>
      </form>

      <div className="relative w-full">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            {copy.helperTitle}
          </span>
        </div>
      </div>

      <Button variant="outline" asChild className="w-full" type="submit">
        <Link href={copy.secondaryHref}>{copy.secondaryLabel}</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>{copy.footer}</p>
        <p>
          Template UI only. No Clerk, OTP provider, or backend endpoint is
          active yet.
        </p>
      </div>

      <p className="text-muted-foreground px-8 text-center text-sm">
        By clicking continue, you are only previewing the admin interface state.
      </p>
    </AdminAuthLayout>
  );
}
