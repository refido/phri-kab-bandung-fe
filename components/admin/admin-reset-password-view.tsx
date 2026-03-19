import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { AdminAuthLayout } from "./admin-auth-layout";

export function AdminResetPasswordView() {
  return (
    <AdminAuthLayout
      topLinkHref="/admin/login"
      topLinkLabel="Login"
      title="Reset Password"
      description="Create a new password for the admin account. Layout and spacing stay aligned with the template gold standard."
      quote="Reset password screens should feel like a natural continuation of verification, not a brand-new interface with different visual rules."
      quoteAuthor="PHRI admin prototype"
    >
      <form className="grid w-full gap-4">
        <div className="grid gap-2">
          <Label htmlFor="new-password">New Password</Label>
          <Input id="new-password" type="password" placeholder="Enter a new password" />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="confirm-new-password">Confirm Password</Label>
          <Input
            id="confirm-new-password"
            type="password"
            placeholder="Confirm your new password"
          />
        </div>

        <Button asChild className="w-full">
          <Link href="/admin/login">Save New Password</Link>
        </Button>
      </form>

      <div className="relative w-full">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            After reset
          </span>
        </div>
      </div>

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/login">Return to Login</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>
          This is the final step of the frontend-only reset flow. No password is persisted yet.
        </p>
        <p>When backend integration is ready, this screen can post the verified token and new password.</p>
      </div>
    </AdminAuthLayout>
  );
}
