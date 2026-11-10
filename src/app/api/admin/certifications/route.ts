import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, addCertification, updateCertification, deleteCertification } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.certifications);
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.title || !body.issuing_organization) {
      return NextResponse.json({ error: "Certificate title and organization are required" }, { status: 400 });
    }

    const newCert = await addCertification({
      title: body.title,
      issuing_organization: body.issuing_organization,
      issue_date: body.issue_date || "",
      category: body.category || "Artificial Intelligence",
      credential_id: body.credential_id || "",
      credential_url: body.credential_url || "",
      file_url: body.file_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      file_type: body.file_type || "image",
      sort_order: Number(body.sort_order) || 0,
    });

    return NextResponse.json({ success: true, certification: newCert }, { status: 201 });
  } catch (err) {
    console.error("Error creating certification:", err);
    return NextResponse.json({ error: "Failed to create certification" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "Certification ID is required" }, { status: 400 });

    const updated = await updateCertification(id, updates);
    if (!updated) return NextResponse.json({ error: "Certification not found" }, { status: 404 });

    return NextResponse.json({ success: true, certification: updated });
  } catch (err) {
    console.error("Error updating certification:", err);
    return NextResponse.json({ error: "Failed to update certification" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Certification ID is required" }, { status: 400 });

    await deleteCertification(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting certification:", err);
    return NextResponse.json({ error: "Failed to delete certification" }, { status: 500 });
  }
}

