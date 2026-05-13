"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import { logoutAdmin } from "@/services/api/auth";

export function useLogout() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const logout = async () => {
    try {
      setIsPending(true);
      const response = await logoutAdmin();
      toast.success(response.message);
    } catch (error) {
      toast.error(
        getErrorMessage(error, "The session has been cleared on this device."),
      );
    } finally {
      router.replace("/admin/login");
      router.refresh();
      setIsPending(false);
    }
  };

  return {
    logout,
    isPending,
  };
}
