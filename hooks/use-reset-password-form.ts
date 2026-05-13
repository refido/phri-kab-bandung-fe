"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import {
  type ResetPasswordFormValues,
  resetPasswordSchema,
} from "@/lib/validators/auth";
import { resetAdminPassword } from "@/services/api/auth";

export function useResetPasswordForm(resetToken: string) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      resetToken,
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (!resetToken) {
      const message = "Reset token is missing from the password reset flow.";
      setFormError(message);
      toast.error(message);
      return;
    }

    try {
      setFormError(null);
      const response = await resetAdminPassword(values);

      toast.success(response.message);
      router.replace("/admin/login");
    } catch (error) {
      const message = getErrorMessage(
        error,
        "We couldn't update the password for this account.",
      );

      setFormError(message);
      toast.error(message);
    }
  });

  return {
    form,
    formError,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
  };
}
