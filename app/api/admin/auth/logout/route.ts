import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  clearAdminSession,
  readAdminToken,
  readAdminUserSnapshot,
} from "@/lib/auth/session";
import { logoutUserRequest } from "@/services/api/backend/auth";
import type { AppApiResponse } from "@/types/auth";

export async function POST() {
  const cookieStore = await cookies();
  const token = readAdminToken(cookieStore);
  const user = readAdminUserSnapshot(cookieStore);

  try {
    if (token && user) {
      const response = await logoutUserRequest(
        {
          userId: user.id,
          userLogin: user.username,
        },
        token,
      );

      await clearAdminSession();

      return NextResponse.json(
        {
          message: response.message,
          data: {},
        } satisfies AppApiResponse<Record<string, never>>,
      );
    }
  } finally {
    await clearAdminSession();
  }

  return NextResponse.json(
    {
      message: "You have been logged out.",
      data: {},
    } satisfies AppApiResponse<Record<string, never>>,
  );
}
