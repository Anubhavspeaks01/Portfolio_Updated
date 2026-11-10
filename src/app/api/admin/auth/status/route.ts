import { NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  return NextResponse.json({ authenticated: isAdmin });
}

