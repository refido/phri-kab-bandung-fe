import { NextResponse } from "next/server";

import { getErrorMessage, getHttpStatus } from "@/lib/api-error";
import { setAdminSession } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validators/auth";
import {
  getUserSessionRequest,
  loginUserRequest,
} from "@/services/api/backend/auth";
import type { AdminSession, AppApiResponse, AuthUser } from "@/types/auth";

function describeToken(token?: string) {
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

export async function POST(request: Request) {
  const body = await request.json();
  const payload = loginSchema.safeParse(body);

  if (!payload.success) {
    logAdminAuth("login request rejected by schema validation");

    return NextResponse.json(
      {
        message: "Please complete the login form correctly.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 400 },
    );
  }

  logAdminAuth("login request received", {
    userLogin: payload.data.userLogin,
  });

  try {
    const loginResult = await loginUserRequest(payload.data);

    logAdminAuth("backend login succeeded", {
      userLogin: payload.data.userLogin,
      username: loginResult.user.username,
      tokenPreview: describeToken(loginResult.token),
      sessionExpiry: loginResult.sessionExpiry ?? "none",
    });

    let session: AdminSession = {
      token: loginResult.token,
      user: loginResult.user,
      sessionExpiry: loginResult.sessionExpiry,
      source: "login",
    };

    try {
      session = await getUserSessionRequest(loginResult.token);
      logAdminAuth("backend session lookup after login succeeded", {
        username: session.user.username,
        source: session.source ?? "session",
        tokenPreview: describeToken(session.token),
      });
    } catch (error) {
      logAdminAuth("backend session lookup after login failed, using login payload snapshot", {
        status: getHttpStatus(error),
        message: getErrorMessage(error, "Unknown backend session error."),
        tokenPreview: describeToken(loginResult.token),
      });

      session = {
        token: loginResult.token,
        user: loginResult.user,
        sessionExpiry: loginResult.sessionExpiry,
        source: "login",
      };
    }

    await setAdminSession(session);

    logAdminAuth("admin session cookies written", {
      username: session.user.username,
      source: session.source ?? "login",
      tokenPreview: describeToken(session.token),
    });

    return NextResponse.json(
      {
        message: loginResult.message,
        data: {
          session,
          user: session.user,
        },
      } satisfies AppApiResponse<{ session: AdminSession; user: AuthUser }>,
    );
  } catch (error) {
    logAdminAuth("login request failed", {
      status: getHttpStatus(error),
      message: getErrorMessage(error, "Unable to sign in."),
      userLogin: payload.data.userLogin,
    });

    return NextResponse.json(
      {
        message: getErrorMessage(error, "Unable to sign in."),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}
