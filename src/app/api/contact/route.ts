import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Save directly to persistent CMS database
    const saved = db.addMessage(name.trim(), email.trim(), subject?.trim() || "General Inquiry", message.trim());

    return NextResponse.json({
      success: true,
      message: "Message received successfully! Anirudh will reply promptly.",
      id: saved.id,
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error. Please email directly at jhaanirudh982@gmail.com" },
      { status: 500 }
    );
  }
}
