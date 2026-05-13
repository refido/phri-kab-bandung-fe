import type { AxiosRequestConfig } from "axios";

import { backendApiClient } from "@/lib/axios";
import type {
  AdminSession,
  AuthUser,
  BasicAuthResult,
  LoginUserPayload,
  LoginUserResult,
  LogoutUserPayload,
  RegisterUserPayload,
  ResendOtpPayload,
  VerifyOtpPayload,
  VerifyOtpResult,
  VerifyPasswordPayload,
} from "@/types/auth";

const BACKEND_AUTH_ENDPOINTS = {
  login: "/api/auth/v1/login/user",
  profile: "/api/auth/v1/profile",
  session: "/api/auth/v1/login/user/session",
  register: "/api/auth/v1/register/user",
  verify: "/api/auth/v1/verify/user",
  logout: "/api/auth/v1/logout/user",
  resendOtp: "/api/auth/v1/resendotp/user",
  verifyPassword: "/api/auth/v1/verifypassword/user",
} as const;

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function maybeString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function maybeIdentifier(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return maybeString(value);
}

function unwrapEnvelope(payload: unknown) {
  if (!isRecord(payload)) {
    return {
      message: undefined,
      data: payload,
    };
  }

  return {
    message: maybeString(payload.message),
    data: "data" in payload ? payload.data : payload,
  };
}

function normalizeAuthUser(raw: unknown): AuthUser {
  const record = isRecord(raw) ? raw : {};
  const username =
    maybeString(record.username) ??
    maybeString(record.userLogin) ??
    maybeString(record.email) ??
    "admin";

  return {
    id: maybeIdentifier(record.id) ?? maybeIdentifier(record.userId) ?? username,
    username,
    role: maybeString(record.role) ?? "admin",
    fullname:
      maybeString(record.fullname) ?? maybeString(record.fullName) ?? undefined,
    email: maybeString(record.email) ?? undefined,
  };
}

function extractUser(raw: unknown): AuthUser {
  if (isRecord(raw) && isRecord(raw.session)) {
    if (isRecord(raw.session.user)) {
      return normalizeAuthUser(raw.session.user);
    }

    return normalizeAuthUser(raw.session);
  }

  if (isRecord(raw) && isRecord(raw.user)) {
    return normalizeAuthUser(raw.user);
  }

  return normalizeAuthUser(raw);
}

function extractToken(raw: unknown): string {
  if (!isRecord(raw)) {
    throw new Error("The backend response did not include an auth token.");
  }

  const token =
    maybeString(raw.token) ??
    maybeString(raw.accessToken) ??
    (isRecord(raw.data) ? maybeString(raw.data.token) : undefined) ??
    (isRecord(raw.data) ? maybeString(raw.data.accessToken) : undefined);

  if (!token) {
    throw new Error("The backend response did not include an auth token.");
  }

  return token;
}

function extractSessionExpiry(raw: unknown): string | undefined {
  if (!isRecord(raw)) {
    return undefined;
  }

  const session = isRecord(raw.session) ? raw.session : undefined;

  return (
    maybeString(raw.sessionExpiry) ??
    maybeString(raw.expiry) ??
    maybeString(raw.expiresAt) ??
    maybeString(raw.expiredAt) ??
    (session ? maybeString(session.sessionExpiry) : undefined) ??
    (session ? maybeString(session.expiry) : undefined) ??
    (session ? maybeString(session.expiresAt) : undefined) ??
    (session ? maybeString(session.expiredAt) : undefined)
  );
}

function extractResetToken(raw: unknown): string | undefined {
  if (!isRecord(raw)) {
    return undefined;
  }

  return (
    maybeString(raw.resetToken) ??
    maybeString(raw.token) ??
    (isRecord(raw.data) ? maybeString(raw.data.resetToken) : undefined) ??
    (isRecord(raw.data) ? maybeString(raw.data.token) : undefined)
  );
}

async function postRequest(
  url: string,
  payload?: unknown,
  config?: AxiosRequestConfig,
) {
  const response = await backendApiClient.post(url, payload, config);
  return unwrapEnvelope(response.data);
}

async function getRequest(url: string, config?: AxiosRequestConfig) {
  const response = await backendApiClient.get(url, config);
  return unwrapEnvelope(response.data);
}

export async function loginUserRequest(
  payload: LoginUserPayload,
): Promise<LoginUserResult> {
  const response = await postRequest(BACKEND_AUTH_ENDPOINTS.login, payload);

  return {
    message: response.message ?? "Login berhasil",
    token: extractToken(response.data),
    user: extractUser(response.data),
    sessionExpiry: extractSessionExpiry(response.data),
  };
}

export async function getProfileRequest(token: string): Promise<AuthUser> {
  const response = await getRequest(BACKEND_AUTH_ENDPOINTS.profile, {
    authToken: token,
  });

  return extractUser(response.data);
}

export async function getUserSessionRequest(token: string): Promise<AdminSession> {
  const response = await getRequest(BACKEND_AUTH_ENDPOINTS.session, {
    authToken: token,
  });

  return {
    token,
    user: extractUser(response.data),
    sessionExpiry: extractSessionExpiry(response.data),
    source: "session",
  };
}

export async function registerUserRequest(
  payload: RegisterUserPayload,
): Promise<BasicAuthResult> {
  const response = await postRequest(BACKEND_AUTH_ENDPOINTS.register, payload);

  return {
    message: response.message ?? "Registration submitted successfully.",
  };
}

export async function resendOtpRequest(
  payload: ResendOtpPayload,
): Promise<BasicAuthResult> {
  const response = await postRequest(BACKEND_AUTH_ENDPOINTS.resendOtp, payload);

  return {
    message: response.message ?? "A verification code has been sent.",
  };
}

export async function verifyOtpRequest(
  payload: VerifyOtpPayload,
): Promise<VerifyOtpResult> {
  const response = await postRequest(BACKEND_AUTH_ENDPOINTS.verify, payload);

  return {
    message: response.message ?? "Verification completed successfully.",
    resetToken: extractResetToken(response.data),
    user: isRecord(response.data) ? extractUser(response.data) : undefined,
  };
}

export async function verifyAndResetPasswordRequest(
  payload: VerifyPasswordPayload,
): Promise<BasicAuthResult> {
  const response = await postRequest(
    BACKEND_AUTH_ENDPOINTS.verifyPassword,
    payload,
  );

  return {
    message: response.message ?? "Password updated successfully.",
  };
}

export async function logoutUserRequest(
  payload: LogoutUserPayload,
  token?: string,
): Promise<BasicAuthResult> {
  const response = await postRequest(BACKEND_AUTH_ENDPOINTS.logout, payload, {
    authToken: token,
  });

  return {
    message: response.message ?? "You have been logged out.",
  };
}