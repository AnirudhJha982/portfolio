import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode") || "published";

  if (mode === "draft") {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access to draft content." }, { status: 401 });
    }
    return NextResponse.json(db.getDraftData());
  }

  // Publicly published content
  return NextResponse.json(db.getPublishedData());
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const updated = db.updateDraftData((draft) => {
      if (body.profile) draft.profile = { ...draft.profile, ...body.profile };
      if (body.hero) draft.hero = { ...draft.hero, ...body.hero };
      if (body.about) draft.about = { ...draft.about, ...body.about };
      if (body.skills) draft.skills = body.skills;
      if (body.projects) draft.projects = body.projects;
      if (body.experience) draft.experience = body.experience;
      if (body.achievements) draft.achievements = body.achievements;
      if (body.education) draft.education = body.education;
      if (body.appearance) draft.appearance = { ...draft.appearance, ...body.appearance };
      if (body.seo) draft.seo = { ...draft.seo, ...body.seo };
      if (body.resume) draft.resume = { ...draft.resume, ...body.resume };
      if (body.meta?.isPublic !== undefined) draft.meta.isPublic = body.meta.isPublic;
    });

    return NextResponse.json({ success: true, draft: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

