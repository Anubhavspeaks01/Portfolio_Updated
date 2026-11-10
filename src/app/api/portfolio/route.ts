import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPortfolioData();
    // Return only published projects and experiences to public
    const publicData = {
      ...data,
      projects: data.projects.filter((p) => p.is_published),
      experiences: data.experiences.filter((e) => e.is_published),
      // Hide inquiries from public API
      inquiries: [],
    };
    return NextResponse.json(publicData);
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return NextResponse.json({ error: "Failed to load portfolio data" }, { status: 500 });
  }
}

