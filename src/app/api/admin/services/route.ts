import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData, addService, updateService, deleteService } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getPortfolioData();
  return NextResponse.json(data.services);
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.title || !body.description) {
      return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
    }

    const newService = await addService({
      title: body.title,
      description: body.description,
      deliverables: Array.isArray(body.deliverables) ? body.deliverables : [],
      icon_name: body.icon_name || "Sparkles",
      sort_order: Number(body.sort_order) || 0,
    });

    return NextResponse.json({ success: true, service: newService }, { status: 201 });
  } catch (err) {
    console.error("Error creating service:", err);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "Service ID is required" }, { status: 400 });

    const updated = await updateService(id, updates);
    if (!updated) return NextResponse.json({ error: "Service not found" }, { status: 404 });

    return NextResponse.json({ success: true, service: updated });
  } catch (err) {
    console.error("Error updating service:", err);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Service ID is required" }, { status: 400 });

    await deleteService(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting service:", err);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}

