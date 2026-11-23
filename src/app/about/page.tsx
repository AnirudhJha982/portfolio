import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { About } from "@/components/about/About";
import { Education } from "@/components/experience/Education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GraduationCap, Award, BookOpen, UserCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Anirudh Rishi — Background & Technical Philosophy",
  description: "Learn more about Anirudh Rishi, Computer Science undergraduate at Haldia Institute of Technology, full-stack developer, and hackathon competitor.",
};

export default function AboutPage() {
  const data = db.getPublishedData();
  const { profile, about } = data;

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={profile} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Engineering Biography"
            title="About Anirudh Rishi"
            subtitle="Full-Stack Web Developer & Computer Science Undergraduate at Haldia Institute of Technology."
          />

          {/* Full Narrative Card */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-10 mb-12 shadow-xl space-y-6">
            <h3 className="text-xl font-bold text-white tracking-tight border-b border-slate-800 pb-3">
              Professional Overview & Mission
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {profile.careerObjective}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {about.narrative.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-4 text-xs font-mono text-cyan-400">
              <span>📍 Location: {profile.location}</span>
              <span>🎓 Haldia Institute of Technology (2025–2029)</span>
              <span>💼 Open for SDE Internships</span>
            </div>
          </div>

          {/* Highlights & Education */}
          <About profile={profile} aboutData={about} />

          <div className="mt-12">
            <Education />
          </div>

          {/* Navigation CTA */}
          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all"
            >
              <span>Explore Featured Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}

