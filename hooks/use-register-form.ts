"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import { type RegisterFormValues, registerSchema } from "@/lib/validators/auth";
import { registerAdmin } from "@/services/api/auth";

export function useRegisterForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setFormError(null);
      const response = await registerAdmin(values);

      toast.success(response.message);
      router.push(
        `/admin/otp?username=${encodeURIComponent(values.username)}&flow=register`,
      );
    } catch (error) {
      const message = getErrorMessage(
        error,
        "Unable to complete the registration request.",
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
