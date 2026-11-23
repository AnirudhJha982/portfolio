import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are allowed for resume upload." }, { status: 400 });
    }

    // 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "File size exceeds 10MB limit." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save to public directory
    const publicDir = path.join(process.cwd(), "public");
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    const safeFileName = `resume-${Date.now()}.pdf`;
    const targetPath = path.join(publicDir, safeFileName);
    fs.writeFileSync(targetPath, buffer);

    // Also update /public/resume.pdf as standard link
    const defaultResumePath = path.join(publicDir, "resume.pdf");
    fs.writeFileSync(defaultResumePath, buffer);

    // Update draft metadata
    const sizeKb = Math.round(file.size / 1024);
    const resumeMeta = {
      fileName: file.name,
      fileUrl: `/${safeFileName}`,
      fileSize: `${sizeKb} KB`,
      lastUpdated: new Date().toISOString().split("T")[0],
    };

    db.updateDraftData((draft) => {
      draft.resume = resumeMeta;
    });

    return NextResponse.json({
      success: true,
      message: "Resume uploaded successfully to draft state. Publish changes to make live.",
      resume: resumeMeta,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

