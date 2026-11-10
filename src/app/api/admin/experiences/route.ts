import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, addExperience, updateExperience, deleteExperience } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.experiences);
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.organization || !body.position) {
      return NextResponse.json({ error: "Organization and position are required" }, { status: 400 });
    }

    const newExp = await addExperience({
      organization: body.organization,
      position: body.position,
      employment_type: body.employment_type || "Internship",
      location: body.location || "India",
      start_date: body.start_date || "",
      end_date: body.end_date || "Present",
      description: body.description || "",
      responsibilities: Array.isArray(body.responsibilities) ? body.responsibilities : [],
      skills_used: Array.isArray(body.skills_used) ? body.skills_used : [],
      logo_url: body.logo_url || "",
      sort_order: Number(body.sort_order) || 0,
      is_published: body.is_published !== undefined ? Boolean(body.is_published) : true,
    });

    return NextResponse.json({ success: true, experience: newExp }, { status: 201 });
  } catch (err) {
    console.error("Error creating experience:", err);
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "Experience ID is required" }, { status: 400 });

    const updated = await updateExperience(id, updates);
    if (!updated) return NextResponse.json({ error: "Experience not found" }, { status: 404 });

    return NextResponse.json({ success: true, experience: updated });
  } catch (err) {
    console.error("Error updating experience:", err);
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Experience ID is required" }, { status: 400 });

    await deleteExperience(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting experience:", err);
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 });
  }
}

