import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Contact } from "@/components/contact/Contact";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Anirudh Rishi — SDE Intern Inquiries",
  description: "Get in touch with Anirudh Rishi for Software Development and Web Development internship opportunities, technical collaborations, and projects.",
};

export default function ContactPage() {
  const data = db.getPublishedData();
  const { profile } = data;

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={profile} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Direct Inquiries"
            title="Have an idea? Let's build something meaningful."
            subtitle="Currently open for Software Development and Web Development Internships. Reach out directly or send a message below."
          />

          <Contact profile={profile} showTitle={false} />
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}

