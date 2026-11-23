import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { action, username, currentPassword, newPassword } = await request.json();

    if (action === "reset-default") {
      db.resetToDefault();
      return NextResponse.json({
        success: true,
        message: "Portfolio data reset to default seed state.",
      });
    }

    if (action === "update-credentials") {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Current password is required." },
          { status: 400 }
        );
      }
      if (!db.verifyAdminPassword(currentPassword)) {
        return NextResponse.json(
          { error: "Incorrect current password." },
          { status: 400 }
        );
      }

      db.updateAdminCredentials(username, newPassword);
      return NextResponse.json({
        success: true,
        message: "Credentials updated successfully.",
      });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

