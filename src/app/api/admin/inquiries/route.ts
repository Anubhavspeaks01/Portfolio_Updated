import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, updateInquiryStatus, deleteInquiry } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.inquiries);
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, status } = await req.json();
    if (!id || !status) return NextResponse.json({ error: "ID and status are required" }, { status: 400 });

    const updated = await updateInquiryStatus(id, status);
    return NextResponse.json({ success: true, inquiry: updated });
  } catch (err) {
    console.error("Error updating inquiry status:", err);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Inquiry ID is required" }, { status: 400 });

    await deleteInquiry(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting inquiry:", err);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}

