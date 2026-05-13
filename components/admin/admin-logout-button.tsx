"use client";

import { LoaderCircle, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/use-logout";

type AdminLogoutButtonProps = {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
};

export function AdminLogoutButton({
  className,
  variant = "ghost",
}: AdminLogoutButtonProps) {
  const { logout, isPending } = useLogout();

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      disabled={isPending}
      onClick={logout}
    >
      {isPending ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        <LogOut className="size-4" />
      )}
      Logout
    </Button>
  );
}
