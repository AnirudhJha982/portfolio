import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import {
  Code2,
  Cpu,
  Users2,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Layers,
  Terminal,
} from "lucide-react";
import { PersonalProfile, AboutContentData } from "@/lib/db";

interface AboutProps {
  profile?: PersonalProfile;
  aboutData?: AboutContentData;
}

export function About({ profile, aboutData }: AboutProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case "full-stack":
        return <Code2 className="w-5 h-5 text-blue-400" />;
      case "problem-solving":
        return <Cpu className="w-5 h-5 text-violet-400" />;
      case "collaboration":
        return <Users2 className="w-5 h-5 text-cyan-400" />;
      default:
        return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  const defaultNarrative = [
    "I'm a Computer Science undergraduate at Haldia Institute of Technology with practical experience developing responsive web applications, API-driven platforms and software solutions.",
    "My development experience includes React, Next.js, TypeScript, Python and MongoDB. I enjoy solving practical engineering problems, exploring system design and transforming ideas into functional products.",
    "I've collaborated on hackathon projects, contributed to technical initiatives and worked on projects involving intelligent scheduling, agricultural technology and web application development.",
  ];

  const narrative = aboutData?.narrative?.length ? aboutData.narrative : defaultNarrative;

  const defaultHighlights = [
    {
      id: "full-stack",
      title: "Full-Stack Development",
      description:
        "Building end-to-end applications with modern frontend frameworks (Next.js, React, TypeScript) and robust backends (Python, Flask, Next.js APIs, MongoDB, SQLite).",
      icon: "Code2",
      badge: "Core Engineering",
    },
    {
      id: "problem-solving",
      title: "Problem Solving & Optimization",
      description:
        "Tackling complex algorithmic challenges, constraint satisfaction problems with Google OR-Tools CP-SAT, and structured data structures in C and Python.",
      icon: "Cpu",
      badge: "Algorithms & Optimization",
    },
    {
      id: "collaboration",
      title: "Hackathon & Team Collaboration",
      description:
        "Thriving in high-intensity hackathons (Smart India Hackathon, IIT Bhubaneswar Finals), delivering production-grade architectures within tight deadlines alongside multidisciplinary teams.",
      icon: "Users2",
      badge: "Proven Team Player",
    },
  ];

  const highlights = aboutData?.highlights?.length ? aboutData.highlights : defaultHighlights;

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Engineering Profile"
          title={`About ${profile?.name || "Anirudh Rishi"}`}
          subtitle="A passionate Computer Science undergraduate with a strong foundation in full-stack engineering, algorithmic optimization, and collaborative product delivery."
        />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bento Tile 1: Main Narrative & Core Background (Col 8) */}
          <div className="lg:col-span-8 rounded-2xl bg-[#090d18]/90 border border-slate-800/90 p-7 sm:p-9 flex flex-col justify-between shadow-xl backdrop-blur-md relative overflow-hidden group hover:border-slate-700/90 transition-all">
            {/* Subtle atmospheric gradient in corner */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Engineering Philosophy & Background</span>
              </div>

              <div className="space-y-3.5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {narrative.map((paragraph, index) => (
                  <p key={index} className="text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Verified Technical Pillars */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Full-Stack (Next.js, React, Python)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Solvers (OR-Tools CP-SAT)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>Hackathon Proven Delivery</span>
              </div>
            </div>
          </div>

          {/* Bento Tile 2: Academic Anchor Card (Col 4) */}
          <div className="lg:col-span-4 rounded-2xl bg-[#090d18]/90 border border-slate-800/90 p-7 sm:p-8 flex flex-col justify-between shadow-xl backdrop-blur-md hover:border-slate-700/90 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <Badge variant="blue" size="sm">
                  Active Undergrad
                </Badge>
              </div>

              <h4 className="text-lg font-bold text-white tracking-tight mb-1">
                Haldia Institute of Technology
              </h4>
              <p className="text-xs font-mono text-cyan-400 mb-4">
                B.Tech in Computer Science & Engineering · 2025–2029
              </p>

              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Primary Focus</span>
                  <span className="font-semibold text-white">Algorithms, System Design, Scalable Web</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">High School Foundation</span>
                  <span className="font-semibold text-white">Holy Mission High School (86.8%)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Haldia, WB, India</span>
              <span className="text-emerald-400">● Enrolled Full-Time</span>
            </div>
          </div>

          {/* Bento Lower Row: 3 Highlight Cards (Col 4 Each) */}
          {highlights.map((card) => (
            <div
              key={card.id}
              className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-[#0b101e] to-[#070a14] border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-700 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:scale-105 transition-transform">
                    {getIcon(card.id)}
                  </div>
                  <Badge variant="blue" size="sm">
                    {card.badge}
                  </Badge>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">
                  {card.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-800/60 flex items-center text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                <span>Production Standard</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
