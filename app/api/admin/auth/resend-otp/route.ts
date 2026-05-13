import { NextResponse } from "next/server";

import { getErrorMessage, getHttpStatus } from "@/lib/api-error";
import { usernameSchema } from "@/lib/validators/auth";
import { resendOtpRequest } from "@/services/api/backend/auth";
import type { AppApiResponse } from "@/types/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = usernameSchema.safeParse(body);

  if (!payload.success) {
    return NextResponse.json(
      {
        message: "Username is required to request a verification code.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 400 },
    );
  }

  try {
    const response = await resendOtpRequest(payload.data);

    return NextResponse.json(
      {
        message: response.message,
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: getErrorMessage(error, "Unable to send a verification code."),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}
