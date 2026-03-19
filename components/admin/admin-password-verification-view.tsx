import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { AdminAuthLayout } from "./admin-auth-layout";

export function AdminPasswordVerificationView() {
  return (
    <AdminAuthLayout
      topLinkHref="/admin/login"
      topLinkLabel="Login"
      title="Password Verification"
      description="Enter your admin email to start the password recovery flow. This page follows the same template auth shell."
      quote="Recovery states should feel like part of the same authentication system, not a disconnected form with different spacing or structure."
      quoteAuthor="PHRI admin prototype"
    >
      <form className="grid w-full gap-4">
        <div className="grid gap-2">
          <Label htmlFor="verification-email">Email</Label>
          <Input
            id="verification-email"
            type="email"
            placeholder="admin@phri-bandung.id"
          />
        </div>

        <Button asChild className="w-full">
          <Link href="/admin/otp">Send Verification Code</Link>
        </Button>
      </form>

      <div className="relative w-full">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            Alternative navigation
          </span>
        </div>
      </div>

      <Button variant="outline" asChild className="w-full">
        <Link href="/admin/login">Back to Login</Link>
      </Button>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>
          This page is UI-only and mirrors the template composition for recovery flows.
        </p>
        <p>No email is actually sent yet. The continue button only previews the next screen.</p>
      </div>

      <p className="text-muted-foreground px-8 text-center text-sm">
        Verification and reset logic can be connected later without changing this layout.
      </p>
    </AdminAuthLayout>
  );
}
