"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-error";
import { type OtpFormValues, otpSchema } from "@/lib/validators/auth";
import { requestAdminOtp, verifyAdminOtp } from "@/services/api/auth";

export function useOtpForm({
  username,
  flow,
}: {
  username: string;
  flow: "register" | "reset";
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  const form = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (!username) {
      setFormError("Username is missing from the verification flow.");
      return;
    }

    try {
      setFormError(null);
      const response = await verifyAdminOtp({
        username,
        otp: values.otp,
      });

      toast.success(response.message);

      if (flow === "reset") {
        if (!response.resetToken) {
          throw new Error(
            "Verification succeeded, but the backend did not return a reset token.",
          );
        }

        router.push(
          `/admin/reset-password?username=${encodeURIComponent(username)}&resetToken=${encodeURIComponent(response.resetToken)}`,
        );
        return;
      }

      router.replace("/admin/login");
    } catch (error) {
      const message = getErrorMessage(
        error,
        "The verification code could not be validated.",
      );

      setFormError(message);
      toast.error(message);
    }
  });

  const resendCode = async () => {
    if (!username) {
      const message = "Username is missing from the verification flow.";
      setFormError(message);
      toast.error(message);
      return;
    }

    try {
      setIsResending(true);
      setFormError(null);
      const response = await requestAdminOtp({ username });
      toast.success(response.message);
    } catch (error) {
      const message = getErrorMessage(
        error,
        "We couldn't send a new verification code.",
      );

      setFormError(message);
      toast.error(message);
    } finally {
      setIsResending(false);
    }
  };

  return {
    form,
    formError,
    onSubmit,
    resendCode,
    isSubmitting: form.formState.isSubmitting,
    isResending,
  };
}
