export interface AuthUser {
  id: string;
  username: string;
  role: string;
  fullname?: string;
  email?: string;
}

export type AdminSessionSource = "login" | "session" | "profile" | "snapshot";

export interface AdminSession {
  token: string;
  user: AuthUser;
  sessionExpiry?: string;
  source?: AdminSessionSource;
}

export interface AppApiResponse<T> {
  message: string;
  data: T;
}

export interface LoginUserPayload {
  userLogin: string;
  password: string;
}

export interface RegisterUserPayload {
  username: string;
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ResendOtpPayload {
  username: string;
}

export interface VerifyOtpPayload {
  username: string;
  otp: string;
}

export interface VerifyPasswordPayload {
  resetToken: string;
  newPassword: string;
  confirmPassword: string;
}

export interface LogoutUserPayload {
  userId: string;
  userLogin: string;
}

export interface LoginUserResult {
  message: string;
  token: string;
  user: AuthUser;
  sessionExpiry?: string;
}

export interface VerifyOtpResult {
  message: string;
  resetToken?: string;
  user?: AuthUser;
}

export interface BasicAuthResult {
  message: string;
}