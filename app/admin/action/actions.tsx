"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AuthState } from "@/app/types";

// app/actions.ts
export async function authAction(
  prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const mode = formData.get("authMode");

  if (mode === "login") {
    return await submitLogin(prevState, formData);
  } else {
    return await submitRegister(prevState, formData);
  }
}

export async function submitLogin(
  prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const username = formData.get("email") as string;
  const password = formData.get("password") as string;

  console.log("Login Attempt:", { username, password });

  const payload = { userLogin: username, password };
  console.log("🚀 SENDING TO API:", JSON.stringify(payload));

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/v1/login/user`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.TOKEN_SECRET}`,
        },
        body: JSON.stringify({ userLogin: username, password: password }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return { error: result.message || "Invalid username or password" };
    }

    const token = result.data?.token || result.token;
    console.log("LOGIN TOKEN", token);

    if (!token) {
      console.error("Login successful but no token found in response:", result);
      return { error: "Authentication failed: No token received." };
    }

    const cookieStore = await cookies();
    cookieStore.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    console.log("Cookie set successfully for user:", username);
  } catch (e) {
    console.error("Fetch Error:", e);
    return { error: "Connection to server failed. Please try again." };
  }

  redirect("/admin/dashboard");
}

export async function submitRegister(prevState: AuthState, formData: FormData) {
  redirect("/admin/login");
  return null;
}

export default async function getProfile() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value.replace(/"/g, "");

  if (!token) {
    console.error("❌ getProfile: No session_token found in cookies.");
    return null;
  }

  console.log(`TOKEN BEING SENT: Bearer ${token}`);

  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/v1/profile`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `❌ getProfile: API returned ${response.status}. Error:`,
        errorText,
      );
      return null;
    }

    const result = await response.json();
    console.log(
      "✅ getProfile: Success! Data received:",
      result.data?.username,
    );

    return result.data;
  } catch (error) {
    console.error("❌ getProfile: Network/Fetch crashed:", error);
    return null;
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session_token");
  redirect("/admin/login");
}
