import { NextResponse } from "next/server";

import { getErrorMessage, getHttpStatus } from "@/lib/api-error";
import { registerSchema } from "@/lib/validators/auth";
import { registerUserRequest } from "@/services/api/backend/auth";
import type { AppApiResponse } from "@/types/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = registerSchema.safeParse(body);

  if (!payload.success) {
    return NextResponse.json(
      {
        message: "Please review the registration details and try again.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 400 },
    );
  }

  try {
    const response = await registerUserRequest(payload.data);

    return NextResponse.json(
      {
        message: response.message,
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: getErrorMessage(
          error,
          "Unable to submit the registration request.",
        ),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}
