import { NextRequest, NextResponse } from "next/server";
import { addInquiry } from "@/lib/data-store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, project_budget, project_type, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json({ error: "Please enter a message with at least 5 characters." }, { status: 400 });
    }

    const savedInquiry = await addInquiry({
      name: name.trim(),
      email: email.trim(),
      company: company ? String(company).trim() : undefined,
      project_budget: project_budget ? String(project_budget).trim() : undefined,
      project_type: project_type ? String(project_type).trim() : undefined,
      message: message.trim(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message has been received.",
      inquiryId: savedInquiry.id,
    });
  } catch (err) {
    console.error("Error submitting contact inquiry:", err);
    return NextResponse.json({ error: "Failed to submit enquiry. Please try again or reach out directly via email." }, { status: 500 });
  }
}

