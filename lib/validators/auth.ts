import { z } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .regex(/[a-z]/, "Password must include a lowercase letter.")
  .regex(/[A-Z]/, "Password must include an uppercase letter.")
  .regex(/[0-9]/, "Password must include a number.")
  .regex(/[^A-Za-z0-9]/, "Password must include a special character.");

export const loginSchema = z.object({
  userLogin: z.string().trim().min(1, "Username is required."),
  password: z.string().min(1, "Password is required."),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters.")
      .max(32, "Username must be 32 characters or fewer.")
      .regex(
        /^[a-zA-Z0-9._-]+$/,
        "Username can only contain letters, numbers, dots, underscores, and hyphens.",
      ),
    fullname: z.string().trim().min(3, "Full name is required."),
    email: z.string().trim().email("Enter a valid email address."),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm the password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const usernameSchema = z.object({
  username: z.string().trim().min(3, "Username is required."),
});

export const otpSchema = z.object({
  otp: z
    .string()
    .trim()
    .length(6, "OTP must contain 6 digits.")
    .regex(/^\d+$/, "OTP must contain numbers only."),
});

export const verifyOtpSchema = z.object({
  username: z.string().trim().min(3, "Username is required."),
  otp: z
    .string()
    .trim()
    .length(6, "OTP must contain 6 digits.")
    .regex(/^\d+$/, "OTP must contain numbers only."),
});

export const resetPasswordSchema = z
  .object({
    resetToken: z.string().trim().min(1, "Reset token is missing."),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm the password."),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type UsernameFormValues = z.infer<typeof usernameSchema>;
export type OtpFormValues = z.infer<typeof otpSchema>;
export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
