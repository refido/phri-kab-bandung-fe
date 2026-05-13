import axios, { type AxiosError } from "axios";

type ErrorLikeRecord = Record<string, unknown>;

function isRecord(value: unknown): value is ErrorLikeRecord {
  return typeof value === "object" && value !== null;
}

function readMessage(record: ErrorLikeRecord): string | null {
  const candidates = [
    record.message,
    record.error,
    isRecord(record.data) ? record.data.message : undefined,
    isRecord(record.data) ? record.data.error : undefined,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate;
    }
  }

  return null;
}

function readRetryAfter(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return value;
  }

  if (typeof value === "string") {
    const seconds = Number(value);

    if (Number.isFinite(seconds) && seconds > 0) {
      return seconds;
    }

    const retryAt = new Date(value);

    if (!Number.isNaN(retryAt.valueOf())) {
      const remainingSeconds = Math.ceil(
        (retryAt.valueOf() - Date.now()) / 1000,
      );

      return remainingSeconds > 0 ? remainingSeconds : null;
    }
  }

  return null;
}

function getRateLimitMessage(error: AxiosError): string {
  const retryAfterHeader =
    error.response?.headers?.["retry-after"] ??
    error.response?.headers?.["Retry-After"];
  const retryAfterSeconds = readRetryAfter(retryAfterHeader);
  const waitMessage = retryAfterSeconds
    ? ` Please wait about ${retryAfterSeconds} seconds and try again.`
    : " Please wait a moment and try again.";

  return `Too many requests.${waitMessage}`;
}

export function getHttpStatus(error: unknown): number {
  if (axios.isAxiosError(error)) {
    return error.response?.status ?? 500;
  }

  return 500;
}

export function isUnauthorizedError(error: unknown): boolean {
  const status = getHttpStatus(error);
  return status === 401 || status === 403;
}

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 429) {
      const payload = error.response.data;

      if (isRecord(payload)) {
        const message = readMessage(payload);

        if (message && !/^too many requests$/i.test(message.trim())) {
          return message;
        }
      }

      if (typeof payload === "string" && payload.trim()) {
        if (!/^too many requests$/i.test(payload.trim())) {
          return payload;
        }
      }

      return getRateLimitMessage(error);
    }

    const payload = error.response?.data;

    if (typeof payload === "string" && payload.trim()) {
      return payload;
    }

    if (isRecord(payload)) {
      const message = readMessage(payload);

      if (message) {
        return message;
      }
    }

    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}
