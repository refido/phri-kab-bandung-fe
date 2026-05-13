import { cookies } from "next/headers";

import type { AdminSession, AuthUser } from "@/types/auth";

export const ADMIN_AUTH_TOKEN_COOKIE = "phri_admin_token";
export const ADMIN_AUTH_USER_COOKIE = "phri_admin_user";
export const ADMIN_AUTH_META_COOKIE = "phri_admin_meta";

const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

type CookieReader = {
  get(name: string): { value: string } | undefined;
};

type AdminSessionMeta = Pick<AdminSession, "sessionExpiry" | "source">;

function buildCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

function serializeUser(user: AuthUser) {
  return encodeURIComponent(JSON.stringify(user));
}

function serializeMeta(meta: AdminSessionMeta) {
  return encodeURIComponent(JSON.stringify(meta));
}

function parseUser(value?: string): AuthUser | null {
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(decodeURIComponent(value)) as Partial<AuthUser>;

    if (!parsed.id || !parsed.username || !parsed.role) {
      return null;
    }

    return {
      id: parsed.id,
      username: parsed.username,
      role: parsed.role,
      fullname: parsed.fullname,
      email: parsed.email,
    };
  } catch {
    return null;
  }
}

function parseMeta(value?: string): AdminSessionMeta {
  if (!value) {
    return {};
  }

  try {
    const parsed = JSON.parse(
      decodeURIComponent(value),
    ) as Partial<AdminSessionMeta>;

    return {
      sessionExpiry:
        typeof parsed.sessionExpiry === "string" && parsed.sessionExpiry.trim()
          ? parsed.sessionExpiry
          : undefined,
      source:
        parsed.source === "login" ||
        parsed.source === "session" ||
        parsed.source === "profile" ||
        parsed.source === "snapshot"
          ? parsed.source
          : undefined,
    };
  } catch {
    return {};
  }
}

export function readAdminToken(reader: CookieReader): string | null {
  return reader.get(ADMIN_AUTH_TOKEN_COOKIE)?.value ?? null;
}

export function readAdminUserSnapshot(reader: CookieReader): AuthUser | null {
  return parseUser(reader.get(ADMIN_AUTH_USER_COOKIE)?.value);
}

export function readAdminSessionMeta(reader: CookieReader): AdminSessionMeta {
  return parseMeta(reader.get(ADMIN_AUTH_META_COOKIE)?.value);
}

export async function setAdminSession(session: AdminSession) {
  const cookieStore = await cookies();
  const options = buildCookieOptions();

  cookieStore.set(ADMIN_AUTH_TOKEN_COOKIE, session.token, options);
  cookieStore.set(ADMIN_AUTH_USER_COOKIE, serializeUser(session.user), options);

  if (session.sessionExpiry || session.source) {
    cookieStore.set(
      ADMIN_AUTH_META_COOKIE,
      serializeMeta({
        sessionExpiry: session.sessionExpiry,
        source: session.source,
      }),
      options,
    );
  } else {
    cookieStore.delete(ADMIN_AUTH_META_COOKIE);
  }
}

export async function clearAdminSession() {
  const cookieStore = await cookies();

  cookieStore.delete(ADMIN_AUTH_TOKEN_COOKIE);
  cookieStore.delete(ADMIN_AUTH_USER_COOKIE);
  cookieStore.delete(ADMIN_AUTH_META_COOKIE);
}
