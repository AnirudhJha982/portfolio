import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Achievements } from "@/components/experience/Achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Honors & Achievements — Anirudh Rishi",
  description: "Smart India Hackathon college round qualifications, IIT Bhubaneswar tournament finals, and Google Cloud skills.",
};

export default function AchievementsPage() {
  const data = db.getPublishedData();
  const { profile, achievements } = data;

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={profile} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Verified Track Record"
            title="Honors & Achievements"
            subtitle="Documented outcomes from competitive hackathons, collegiate selections, and cloud technical milestones."
          />

          <Achievements achievementsList={achievements} showTitle={false} />
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}

