import "server-only";

import axios from "axios";

const JSON_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
} as const;

const backendBaseURL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
const apiTokenSecret = process.env.API_TOKEN_SECRET ?? "";

export const backendApiClient = axios.create({
  adapter: "fetch",
  headers: JSON_HEADERS,
  timeout: 15_000,
});

backendApiClient.interceptors.request.use((config) => {
  config.baseURL ||= backendBaseURL;

  if (!config.baseURL) {
    throw new Error(
      "Missing NEXT_PUBLIC_API_BASE_URL. Set NEXT_PUBLIC_API_BASE_URL in your environment.",
    );
  }

  if (!apiTokenSecret) {
    throw new Error(
      "Missing API_TOKEN_SECRET. Set API_TOKEN_SECRET in your environment.",
    );
  }

  config.headers.Authorization = `Bearer ${apiTokenSecret}`;

  if (config.authToken) {
    config.headers["X-Session-Token"] = config.authToken;
  }

  return config;
});
