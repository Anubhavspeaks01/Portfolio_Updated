import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isCurrentUserAdmin } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateProfile } from "@/lib/data-store";

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const type = formData.get("type") as string | null; // "resume", "certificate", "project", "general"

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const ext = path.extname(originalName) || ".png";
    const baseName = path.basename(originalName, ext);
    const timestamp = Date.now();
    const fileName = `${baseName}-${timestamp}${ext}`;

    const supabase = createServerSupabaseClient();

    let publicUrl = "";

    // 1. Try Supabase Storage if configured
    if (supabase) {
      try {
        const { error: uploadError } = await supabase.storage
          .from("portfolio-assets")
          .upload(fileName, buffer, {
            contentType: file.type,
            upsert: true,
          });

        if (!uploadError) {
          const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(fileName);
          publicUrl = data.publicUrl;
        } else {
          console.warn("Supabase upload warning, fallback to local:", uploadError);
        }
      } catch (e) {
        console.warn("Supabase upload failed, falling back to local storage:", e);
      }
    }

    // 2. If Supabase wasn't used or failed, write to public/uploads
    if (!publicUrl) {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      publicUrl = `/uploads/${fileName}`;
    }

    // If uploading resume, also update profile resume_url
    if (type === "resume") {
      const now = new Date();
      const monthYear = now.toLocaleString("en-US", { month: "long", year: "numeric" });
      await updateProfile({
        resume_url: publicUrl,
        resume_updated_at: monthYear,
      });
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName,
      fileType: file.type.includes("pdf") ? "pdf" : "image",
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "File upload failed" }, { status: 500 });
  }
}

