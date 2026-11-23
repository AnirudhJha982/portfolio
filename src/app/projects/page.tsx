import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Projects } from "@/components/projects/Projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Architecture — Anirudh Rishi",
  description: "Explore production web applications, constraint satisfaction timetable optimizers, and multilingual hackathon solutions by Anirudh Rishi.",
};

export default function ProjectsPage() {
  const data = db.getPublishedData();
  const { profile, projects } = data;

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={profile} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Engineering Portfolio"
            title="Projects & Case Studies"
            subtitle="Deep dive into production platforms, constraint satisfaction solvers, and real-world web applications."
          />

          <Projects projectsList={projects} showTitle={false} />
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}

