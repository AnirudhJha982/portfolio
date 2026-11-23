"use client";

import React from "react";
import { TerminalHero } from "./TerminalHero";
import { Github, Linkedin } from "../ui/Icons";
import { FileText, Mail, MapPin, ArrowDown, Sparkles, ChevronDown } from "lucide-react";
import { PersonalProfile, HeroContent } from "@/lib/db";

interface HeroProps {
  profile?: PersonalProfile;
  hero?: HeroContent;
  onOpenResume?: () => void;
  onOpenContact?: () => void;
}

export function Hero({ profile, hero, onOpenResume, onOpenContact }: HeroProps) {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const name = profile?.name || "Anirudh Rishi";
  const title = profile?.title || "Computer Science Undergraduate | Full-Stack Developer";
  const location = profile?.location || "Haldia, West Bengal, India";
  const github = profile?.github || "https://github.com/AnirudhJha982";
  const linkedin = profile?.linkedin || "https://linkedin.com/in/anirudh-rishi";

  const line1 = hero?.headlineLine1 || "Building Digital Experiences.";
  const line2 = hero?.headlineLine2 || "Solving Real-World Problems.";
  const subheadline =
    hero?.subheadline ||
    "I'm Anirudh Rishi, a Computer Science undergraduate and developer passionate about building scalable web applications, intelligent software solutions and meaningful digital products.";
  const badgeText = hero?.availabilityBadge || "Open for SDE / Web Dev Internships";
  const showBadge = hero?.showAvailability !== false;

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Personal Information & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">
            {/* Live Availability Badge & Location Pill */}
            <div className="flex flex-wrap items-center gap-3">
              {showBadge && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-semibold backdrop-blur-md shadow-sm shadow-blue-500/10">
                  <div className="relative flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="absolute w-3.5 h-3.5 rounded-full bg-emerald-400/40 radar-ping" />
                  </div>
                  <span>{badgeText}</span>
                </div>
              )}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{location}</span>
              </div>
            </div>

            {/* Candidate Identity & Dynamic Headlines */}
            <div className="space-y-2">
              <div className="inline-block">
                <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-cyan-400 font-mono bg-cyan-950/30 px-3 py-1 rounded-lg border border-cyan-800/40">
                  {name} · {title}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
                {line1}{" "}
                <span className="text-gradient-primary block">
                  {line2}
                </span>
              </h1>
            </div>

            {/* Supporting Bio */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              {subheadline}
            </p>

            {/* Key Engineering Credentials Summary */}
            <div className="grid grid-cols-3 gap-3 pt-1 pb-1 max-w-lg">
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/90 shadow-md">
                <div className="text-[11px] font-mono text-slate-400">Education</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-0.5">HIT CSE &apos;29</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/90 shadow-md">
                <div className="text-[11px] font-mono text-slate-400">Hackathons</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">2x SIH Qualifier</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/90 shadow-md">
                <div className="text-[11px] font-mono text-slate-400">Optimization</div>
                <div className="text-xs sm:text-sm font-bold text-blue-400 mt-0.5">IIT-BBS Finals</div>
              </div>
            </div>

            {/* Buttons: Resume, Contact, GitHub, LinkedIn */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Resume Button */}
              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{hero?.ctaResumeText || "Download Resume"}</span>
                </button>
              )}

              {/* Contact Me Button */}
              {onOpenContact && (
                <button
                  onClick={onOpenContact}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700/80 hover:border-slate-600 transition-all hover:scale-[1.02] cursor-pointer shadow-lg shadow-black/40"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>{hero?.ctaContactText || "Contact Me"}</span>
                </button>
              )}

              {/* GitHub Button */}
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
                title="View GitHub Profile"
              >
                <Github className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              {/* LinkedIn Button */}
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-md"
                title="View LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Developer Command Center */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <TerminalHero onOpenResume={onOpenResume} onOpenContact={onOpenContact} />
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden sm:flex justify-center mt-12 cursor-pointer" onClick={scrollToProjects}>
        <div className="flex flex-col items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors">
          <span>EXPLORE CODEBASE</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-blue-400" />
        </div>
      </div>
    </section>
  );
}
