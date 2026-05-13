import axios from "axios";

const JSON_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
} as const;

export const appApiClient = axios.create({
  baseURL: "/api/admin/auth",
  headers: JSON_HEADERS,
  timeout: 15_000,
  withCredentials: true,
});
