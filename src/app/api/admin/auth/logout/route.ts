import { NextResponse } from "next/server";
import { getAdminSessionCookieName } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ success: true, message: "Logged out successfully" });
  response.cookies.delete(getAdminSessionCookieName());
  return response;
}

