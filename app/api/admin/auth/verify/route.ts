import { NextResponse } from "next/server";

import { getErrorMessage, getHttpStatus } from "@/lib/api-error";
import { verifyOtpSchema } from "@/lib/validators/auth";
import { verifyOtpRequest } from "@/services/api/backend/auth";
import type { AppApiResponse, AuthUser } from "@/types/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = verifyOtpSchema.safeParse(body);

  if (!payload.success) {
    return NextResponse.json(
      {
        message: "Please enter the complete 6-digit verification code.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 400 },
    );
  }

  try {
    const response = await verifyOtpRequest(payload.data);

    return NextResponse.json(
      {
        message: response.message,
        data: {
          resetToken: response.resetToken,
          user: response.user,
        },
      } satisfies AppApiResponse<{
        resetToken?: string;
        user?: AuthUser;
      }>,
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: getErrorMessage(error, "The verification code is not valid."),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}
