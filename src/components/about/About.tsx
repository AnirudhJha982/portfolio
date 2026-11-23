import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Code2, Cpu, Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { PersonalProfile, AboutContentData } from "@/lib/db";

interface AboutProps {
  profile?: PersonalProfile;
  aboutData?: AboutContentData;
}

export function About({ profile, aboutData }: AboutProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case "full-stack":
        return <Code2 className="w-6 h-6 text-blue-400" />;
      case "problem-solving":
        return <Cpu className="w-6 h-6 text-violet-400" />;
      case "collaboration":
        return <Users2 className="w-6 h-6 text-cyan-400" />;
      default:
        return <Code2 className="w-6 h-6 text-blue-400" />;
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
      title: "Problem Solving",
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
          subtitle="A passionate Computer Science undergraduate with a foundation in full-stack engineering, algorithmic optimization, and collaborative product delivery."
        />

        {/* Narrative & Philosophy */}
        <div className="max-w-4xl mx-auto bg-[#0b0f19]/70 border border-slate-800/80 rounded-2xl p-6 sm:p-10 backdrop-blur-md shadow-xl mb-12">
          <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {narrative.map((paragraph, index) => (
              <p key={index} className="text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Full-Stack Development (React, Next.js, Python)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>Constraint-Based Optimization (OR-Tools CP-SAT)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              <span>Hackathon-Tested Team Contributor</span>
            </div>
          </div>
        </div>

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((card) => (
            <div
              key={card.id}
              className="relative rounded-2xl bg-gradient-to-b from-[#0e1424] to-[#090d16] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/60 group-hover:scale-105 transition-transform">
                    {getIcon(card.id)}
                  </div>
                  <Badge variant="blue" size="sm">
                    {card.badge}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 tracking-tight group-hover:text-blue-400 transition-colors">
                  {card.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                <span>Production Focus</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
