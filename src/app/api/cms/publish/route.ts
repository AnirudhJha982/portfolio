import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  if (action === "discard") {
    const restored = db.discardDraftChanges();
    return NextResponse.json({
      success: true,
      message: "Draft changes discarded. Restored from published version.",
      draft: restored,
    });
  }

  // Default: Publish
  const published = db.publishChanges();
  return NextResponse.json({
    success: true,
    message: "Portfolio successfully published to live website!",
    published,
  });
}

