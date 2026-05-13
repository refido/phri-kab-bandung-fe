import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  getErrorMessage,
  getHttpStatus,
  isUnauthorizedError,
} from "@/lib/api-error";
import {
  clearAdminSession,
  readAdminSessionMeta,
  readAdminToken,
  setAdminSession,
} from "@/lib/auth/session";
import {
  getProfileRequest,
  getUserSessionRequest,
} from "@/services/api/backend/auth";
import type { AdminSession, AppApiResponse, AuthUser } from "@/types/auth";

export async function GET() {
  const cookieStore = await cookies();
  const token = readAdminToken(cookieStore);
  const meta = readAdminSessionMeta(cookieStore);

  if (!token) {
    return NextResponse.json(
      {
        message: "No active admin session was found.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 401 },
    );
  }

  try {
    let session: AdminSession;

    try {
      session = await getUserSessionRequest(token);
    } catch {
      session = {
        token,
        user: await getProfileRequest(token),
        sessionExpiry: meta.sessionExpiry,
        source: "profile",
      };
    }

    await setAdminSession(session);

    return NextResponse.json(
      {
        message: "Admin session retrieved successfully.",
        data: {
          session,
          user: session.user,
        },
      } satisfies AppApiResponse<{ session: AdminSession; user: AuthUser }>,
    );
  } catch (error) {
    if (isUnauthorizedError(error)) {
      await clearAdminSession();
    }

    return NextResponse.json(
      {
        message: getErrorMessage(error, "Unable to load the admin session."),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}