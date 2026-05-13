"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import { type LoginFormValues, loginSchema } from "@/lib/validators/auth";
import { loginAdmin } from "@/services/api/auth";

export function useLoginForm() {
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      userLogin: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setFormError(null);
      console.log("[admin-auth] submitting login form", {
        userLogin: values.userLogin,
      });

      const response = await loginAdmin(values);

      console.log("[admin-auth] login API success", {
        message: response.message,
        sessionSource: response.data.session.source,
        username: response.data.user.username,
      });

      toast.success(response.message);

      console.log(
        "[admin-auth] redirecting to /admin/dashboard via full page navigation",
      );
      window.location.assign("/admin/dashboard");
    } catch (error) {
      const message = getErrorMessage(
        error,
        "Unable to sign in with the provided credentials.",
      );

      console.error("[admin-auth] login API failed", error);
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
