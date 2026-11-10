import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, addEducation, updateEducation, deleteEducation } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.education);
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.institution || !body.degree) {
      return NextResponse.json({ error: "Institution and degree are required" }, { status: 400 });
    }

    const newEdu = await addEducation({
      institution: body.institution,
      degree: body.degree,
      field_of_study: body.field_of_study || "",
      start_year: body.start_year || "",
      end_year: body.end_year || "",
      description: body.description || "",
      achievements: Array.isArray(body.achievements) ? body.achievements : [],
      logo_url: body.logo_url || "",
      sort_order: Number(body.sort_order) || 0,
    });

    return NextResponse.json({ success: true, education: newEdu }, { status: 201 });
  } catch (err) {
    console.error("Error creating education:", err);
    return NextResponse.json({ error: "Failed to create education" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "Education ID is required" }, { status: 400 });

    const updated = await updateEducation(id, updates);
    if (!updated) return NextResponse.json({ error: "Education record not found" }, { status: 404 });

    return NextResponse.json({ success: true, education: updated });
  } catch (err) {
    console.error("Error updating education:", err);
    return NextResponse.json({ error: "Failed to update education" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Education ID is required" }, { status: 400 });

    await deleteEducation(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting education:", err);
    return NextResponse.json({ error: "Failed to delete education" }, { status: 500 });
  }
}

