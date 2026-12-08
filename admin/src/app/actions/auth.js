"use server";

import { redirect } from "next/navigation";
import { logoutAdmin, verifyAdminLogin } from "@/lib/auth";

export async function loginAction(prevState, formData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/") || "/";

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  try {
    const result = await verifyAdminLogin(email, password);
    if (!result.ok) {
      return { error: result.error || "Login failed." };
    }
  } catch (err) {
    return { error: err.message || "Login failed. Check SESSION_SECRET in .env" };
  }

  redirect(next.startsWith("/") ? next : "/");
}

export async function logoutAction() {
  await logoutAdmin();
  redirect("/login");
}
