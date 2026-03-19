import Link from "next/link";

import { Button } from "@/components/ui/button";
import { InputOTP } from "@/components/ui/input-otp";

import { AdminAuthLayout } from "./admin-auth-layout";

export function AdminOtpView() {
  return (
    <AdminAuthLayout
      topLinkHref="/admin/password-verification"
      topLinkLabel="Back"
      title="Enter Verification Code"
      description="We sent a 6-digit code to your admin email. This OTP screen follows the same gold-standard auth composition from the template."
      quote="OTP verification should keep the same typography, spacing, and card rhythm as the rest of the auth experience."
      quoteAuthor="PHRI admin prototype"
    >
      <div className="grid w-full gap-4">
        <div className="grid gap-2 text-center">
          <p className="text-sm text-muted-foreground">
            Code sent to <span className="font-medium text-foreground">admin@phri-bandung.id</span>
          </p>
        </div>

        <InputOTP length={6} name="otp" />

        <Button asChild className="w-full">
          <Link href="/admin/reset-password">Verify Code</Link>
        </Button>
      </div>

      <div className="relative w-full">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            Need a new code?
          </span>
        </div>
      </div>

      <div className="flex w-full gap-2">
        <Button variant="outline" asChild className="flex-1">
          <Link href="/admin/password-verification">Resend</Link>
        </Button>
        <Button variant="outline" asChild className="flex-1">
          <Link href="/admin/login">Cancel</Link>
        </Button>
      </div>

      <div className="text-muted-foreground space-y-2 px-8 text-center text-xs">
        <p>OTP submission is not connected to any provider yet. This is a UI preview only.</p>
        <p>The screen matches the template-driven auth flow rather than introducing a new pattern.</p>
      </div>
    </AdminAuthLayout>
  );
}
