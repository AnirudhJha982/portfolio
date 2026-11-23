"use client";

import React, { useState } from "react";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Experience } from "@/components/experience/Experience";
import { Achievements } from "@/components/experience/Achievements";
import { Education } from "@/components/experience/Education";
import { DeveloperJourney } from "@/components/journey/DeveloperJourney";
import { GitHubSection } from "@/components/github/GitHubSection";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/layout/Footer";
import { ResumeModal } from "@/components/resume/ResumeModal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const openContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-[#05070d] text-slate-100 selection:bg-blue-600/30 selection:text-white">
      {/* Dynamic Background Atmosphere */}
      <BackgroundGlow />

      {/* Global Navigation */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={openContact}
      />

      {/* Main Sections */}
      <Hero
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={openContact}
      />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Achievements />

      <Education />

      <DeveloperJourney />

      <GitHubSection />

      <Contact />

      <Footer />

      {/* Interactive Resume Dialog */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </main>
  );
}
