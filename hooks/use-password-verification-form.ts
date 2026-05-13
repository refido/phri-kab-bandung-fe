"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import { type UsernameFormValues, usernameSchema } from "@/lib/validators/auth";
import { requestAdminOtp } from "@/services/api/auth";

export function usePasswordVerificationForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<UsernameFormValues>({
    resolver: zodResolver(usernameSchema),
    defaultValues: {
      username: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setFormError(null);
      const response = await requestAdminOtp({ username: values.username });

      toast.success(response.message);
      router.push(
        `/admin/otp?username=${encodeURIComponent(values.username)}&flow=reset`,
      );
    } catch (error) {
      const message = getErrorMessage(
        error,
        "We couldn't send a verification code for that account.",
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
