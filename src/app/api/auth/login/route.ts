import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { setAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const adminInfo = db.getAdminInfo();
    if (username !== adminInfo.username) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 }
      );
    }

    const isValid = db.verifyAdminPassword(password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 }
      );
    }

    await setAdminSession(username);

    return NextResponse.json({
      success: true,
      message: "Logged in successfully.",
      user: { username },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Authentication error: " + error.message },
      { status: 500 }
    );
  }
}

