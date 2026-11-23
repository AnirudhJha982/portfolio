"use client";

import React, { useState } from "react";
import { PortfolioData } from "@/lib/db";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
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

export default function ClientHome({ data }: { data: PortfolioData }) {
  const [resumeOpen, setResumeOpen] = useState(false);

  const openContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const { profile, hero, about, skills, projects, experience, achievements, education, appearance, resume } = data;
  const visibility = appearance?.sectionVisibility || {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    experience: true,
    achievements: true,
    education: true,
    journey: true,
    github: true,
    contact: true,
  };

  return (
    <main className="relative min-h-screen bg-[#05070d] text-slate-100 selection:bg-blue-600/30 selection:text-white">
      {/* Dynamic Background Atmosphere */}
      <BackgroundGlow />
      <ScrollProgress />

      {/* Global Navigation */}
      <Navbar
        profile={profile}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={openContact}
      />

      {/* Sections rendered dynamically from database */}
      {visibility.hero && (
        <Hero
          profile={profile}
          hero={hero}
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={openContact}
        />
      )}

      {visibility.about && <About profile={profile} aboutData={about} />}

      {visibility.skills && <Skills skillsData={skills} />}

      {visibility.projects && <Projects projectsList={projects} />}

      {visibility.experience && <Experience experienceList={experience} />}

      {visibility.achievements && <Achievements achievementsList={achievements} />}

      {visibility.education && <Education />}

      {visibility.journey && <DeveloperJourney />}

      {visibility.github && <GitHubSection />}

      {visibility.contact && <Contact profile={profile} />}

      <Footer profile={profile} />

      {/* Interactive Resume Dialog */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
        resumeMeta={resume}
      />
    </main>
  );
}

