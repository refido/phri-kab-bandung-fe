import { appApiClient } from "@/lib/axios-client";
import type {
  AdminSession,
  AppApiResponse,
  AuthUser,
  BasicAuthResult,
  LoginUserPayload,
  RegisterUserPayload,
  ResendOtpPayload,
  VerifyOtpPayload,
  VerifyOtpResult,
  VerifyPasswordPayload,
} from "@/types/auth";

export async function loginAdmin(payload: LoginUserPayload) {
  const response = await appApiClient.post<
    AppApiResponse<{ session: AdminSession; user: AuthUser }>
  >("/login", payload);

  return response.data;
}

export async function registerAdmin(payload: RegisterUserPayload) {
  const response = await appApiClient.post<AppApiResponse<Record<string, never>>>(
    "/register",
    payload,
  );

  return response.data;
}

export async function requestAdminOtp(payload: ResendOtpPayload) {
  const response = await appApiClient.post<AppApiResponse<Record<string, never>>>(
    "/resend-otp",
    payload,
  );

  return response.data;
}

export async function verifyAdminOtp(payload: VerifyOtpPayload) {
  const response = await appApiClient.post<
    AppApiResponse<{ resetToken?: string; user?: AuthUser }>
  >("/verify", payload);

  return {
    message: response.data.message,
    resetToken: response.data.data.resetToken,
    user: response.data.data.user,
  } satisfies VerifyOtpResult;
}

export async function resetAdminPassword(payload: VerifyPasswordPayload) {
  const response = await appApiClient.post<AppApiResponse<Record<string, never>>>(
    "/reset-password",
    payload,
  );

  return response.data satisfies BasicAuthResult;
}

export async function fetchAdminSession() {
  const response = await appApiClient.get<
    AppApiResponse<{ session: AdminSession; user: AuthUser }>
  >("/session");

  return response.data;
}

export async function logoutAdmin() {
  const response = await appApiClient.post<AppApiResponse<Record<string, never>>>(
    "/logout",
  );

  return response.data satisfies BasicAuthResult;
}