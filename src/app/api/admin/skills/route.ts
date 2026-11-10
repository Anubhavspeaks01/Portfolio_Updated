import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, addSkill, updateSkill, deleteSkill } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.skills);
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.name || !body.category) {
      return NextResponse.json({ error: "Skill name and category are required" }, { status: 400 });
    }

    const newSkill = await addSkill({
      name: body.name,
      category: body.category,
      proficiency_level: body.proficiency_level || "Advanced",
      icon_name: body.icon_name || "",
      sort_order: Number(body.sort_order) || 0,
    });

    return NextResponse.json({ success: true, skill: newSkill }, { status: 201 });
  } catch (err) {
    console.error("Error creating skill:", err);
    return NextResponse.json({ error: "Failed to create skill" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "Skill ID is required" }, { status: 400 });

    const updated = await updateSkill(id, updates);
    if (!updated) return NextResponse.json({ error: "Skill not found" }, { status: 404 });

    return NextResponse.json({ success: true, skill: updated });
  } catch (err) {
    console.error("Error updating skill:", err);
    return NextResponse.json({ error: "Failed to update skill" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Skill ID is required" }, { status: 400 });

    await deleteSkill(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting skill:", err);
    return NextResponse.json({ error: "Failed to delete skill" }, { status: 500 });
  }
}

