import { NextRequest, NextResponse } from "next/server";
import { validateCredentials, signToken, getAdminSessionCookieName } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const isValid = validateCredentials(email, password);

    if (!isValid) {
      return NextResponse.json({ error: "Invalid admin email or password." }, { status: 401 });
    }

    const payload = JSON.stringify({
      email: email.trim().toLowerCase(),
      role: "admin",
      iat: Date.now(),
    });
    const token = signToken(Buffer.from(payload).toString("base64"));

    const response = NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: { email: email.trim().toLowerCase(), role: "admin" },
    });

    response.cookies.set(getAdminSessionCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "An unexpected error occurred during login." }, { status: 500 });
  }
}

