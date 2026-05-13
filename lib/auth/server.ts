import { cookies } from "next/headers";

import { getErrorMessage, getHttpStatus, isUnauthorizedError } from "@/lib/api-error";
import {
  readAdminSessionMeta,
  readAdminToken,
  readAdminUserSnapshot,
} from "@/lib/auth/session";
import {
  getProfileRequest,
  getUserSessionRequest,
} from "@/services/api/backend/auth";
import type { AdminSession } from "@/types/auth";

export type VerifiedAdminSessionResult =
  | {
      status: "authenticated";
      session: AdminSession;
      degraded: boolean;
      message?: string;
    }
  | {
      status: "unauthenticated";
    }
  | {
      status: "error";
      message: string;
    };

function describeToken(token?: string | null) {
  if (!token) {
    return "missing";
  }

  if (token.length <= 12) {
    return token;
  }

  return `${token.slice(0, 8)}...${token.slice(-4)}`;
}

function logAdminAuth(event: string, payload?: Record<string, unknown>) {
  if (payload) {
    console.log(`[admin-auth] ${event}`, payload);
    return;
  }

  console.log(`[admin-auth] ${event}`);
}

export async function getOptimisticAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = readAdminToken(cookieStore);
  const user = readAdminUserSnapshot(cookieStore);
  const meta = readAdminSessionMeta(cookieStore);

  if (!token || !user) {
    return null;
  }

  return {
    token,
    user,
    sessionExpiry: meta.sessionExpiry,
    source: meta.source ?? "snapshot",
  };
}

export async function getVerifiedAdminSession(): Promise<VerifiedAdminSessionResult> {
  const cookieStore = await cookies();
  const token = readAdminToken(cookieStore);
  const userSnapshot = readAdminUserSnapshot(cookieStore);
  const metaSnapshot = readAdminSessionMeta(cookieStore);

  logAdminAuth("verifying admin session", {
    hasToken: Boolean(token),
    tokenPreview: describeToken(token),
    hasUserSnapshot: Boolean(userSnapshot),
    snapshotSource: metaSnapshot.source ?? "none",
    sessionExpiry: metaSnapshot.sessionExpiry ?? "none",
  });

  if (!token) {
    logAdminAuth("no auth token cookie found");
    return { status: "unauthenticated" };
  }

  try {
    let session: AdminSession;

    try {
      session = await getUserSessionRequest(token);
      logAdminAuth("backend session verification succeeded", {
        username: session.user.username,
        source: session.source ?? "session",
      });
    } catch (error) {
      logAdminAuth("backend session verification failed, trying profile fallback", {
        status: getHttpStatus(error),
        message: getErrorMessage(error, "Unknown backend session error."),
        tokenPreview: describeToken(token),
      });

      if (isUnauthorizedError(error)) {
        throw error;
      }

      session = {
        token,
        user: await getProfileRequest(token),
        sessionExpiry: metaSnapshot.sessionExpiry,
        source: "profile",
      };

      logAdminAuth("profile fallback succeeded", {
        username: session.user.username,
        source: session.source,
      });
    }

    return {
      status: "authenticated",
      session,
      degraded: false,
    };
  } catch (error) {
    if (isUnauthorizedError(error)) {
      if (userSnapshot) {
        logAdminAuth("backend returned unauthorized, falling back to cookie snapshot", {
          status: getHttpStatus(error),
          message: getErrorMessage(error, "Unauthorized backend session response."),
          username: userSnapshot.username,
          snapshotSource: metaSnapshot.source ?? "snapshot",
          tokenPreview: describeToken(token),
        });

        return {
          status: "authenticated",
          session: {
            token,
            user: userSnapshot,
            sessionExpiry: metaSnapshot.sessionExpiry,
            source: metaSnapshot.source ?? "snapshot",
          },
          degraded: true,
          message:
            "Backend session verification returned unauthorized, so the dashboard is using the login snapshot stored in the auth cookie.",
        };
      }

      logAdminAuth("backend returned unauthorized and no snapshot was available", {
        status: getHttpStatus(error),
        message: getErrorMessage(error, "Unauthorized backend session response."),
        tokenPreview: describeToken(token),
      });

      return { status: "unauthenticated" };
    }

    if (userSnapshot) {
      logAdminAuth("backend verification failed, using last known snapshot", {
        status: getHttpStatus(error),
        message: getErrorMessage(error, "Unknown backend profile error."),
        username: userSnapshot.username,
        snapshotSource: metaSnapshot.source ?? "snapshot",
        tokenPreview: describeToken(token),
      });

      return {
        status: "authenticated",
        session: {
          token,
          user: userSnapshot,
          sessionExpiry: metaSnapshot.sessionExpiry,
          source: metaSnapshot.source ?? "snapshot",
        },
        degraded: true,
        message:
          "The dashboard is using the last known admin profile because the profile endpoint is temporarily unavailable.",
      };
    }

    logAdminAuth("admin session verification failed without snapshot", {
      status: getHttpStatus(error),
      message: getErrorMessage(
        error,
        "We couldn't verify the current admin session.",
      ),
      tokenPreview: describeToken(token),
    });

    return {
      status: "error",
      message: getErrorMessage(
        error,
        "We couldn't verify the current admin session.",
      ),
    };
  }
}
