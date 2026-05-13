import { NextResponse } from "next/server";

import { getErrorMessage, getHttpStatus } from "@/lib/api-error";
import { resetPasswordSchema } from "@/lib/validators/auth";
import { verifyAndResetPasswordRequest } from "@/services/api/backend/auth";
import type { AppApiResponse } from "@/types/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = resetPasswordSchema.safeParse(body);

  if (!payload.success) {
    return NextResponse.json(
      {
        message: "Please complete the password reset form correctly.",
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: 400 },
    );
  }

  try {
    const response = await verifyAndResetPasswordRequest(payload.data);

    return NextResponse.json(
      {
        message: response.message,
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: getErrorMessage(error, "Unable to update the password."),
        data: {},
      } satisfies AppApiResponse<Record<string, never>>,
      { status: getHttpStatus(error) },
    );
  }
}
