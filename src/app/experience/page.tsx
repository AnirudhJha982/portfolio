import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Experience } from "@/components/experience/Experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience & Extracurriculars — Anirudh Rishi",
  description: "Collegiate developer leadership at CSI HIT, hackathon teams, and educational volunteering initiatives by Anirudh Rishi.",
};

export default function ExperiencePage() {
  const data = db.getPublishedData();
  const { profile, experience } = data;

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={profile} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Leadership & Teamwork"
            title="Experience & Extracurriculars"
            subtitle="Hands-on contributions to technical societies, collegiate development teams, and social impact programs."
          />

          <Experience experienceList={experience} showTitle={false} />
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}

