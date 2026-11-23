"use client";

import React from "react";
import { Project } from "@/data/projectsData";
import { Badge } from "../ui/Badge";
import { Github } from "../ui/Icons";
import { ExternalLink, ArrowUpRight, Cpu, Layers, Trophy, CheckCircle2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  return (
    <div className="group rounded-2xl bg-[#090d16] border border-slate-800/90 hover:border-slate-700/90 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-blue-950/25 hover:-translate-y-1">
      {/* Visual Header / Mockup Banner */}
      <div
        className={`relative h-44 sm:h-48 w-full bg-gradient-to-br ${project.previewGradient} p-5 flex flex-col justify-between overflow-hidden border-b border-slate-800/80`}
      >
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/5 blur-xl group-hover:scale-125 transition-transform duration-500" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <Badge variant="blue" size="sm">
            {project.category}
          </Badge>
          {project.achievementBadge && (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold backdrop-blur-md">
              <Trophy className="w-3 h-3" />
              <span>{project.achievementBadge}</span>
            </div>
          )}
        </div>

        {/* Dynamic Project Graphic Representation */}
        <div className="relative z-10">
          <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight drop-shadow-md">
            {project.title}
          </h4>
          <p className="text-xs text-slate-200/90 font-medium line-clamp-1 mt-0.5">
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 font-normal">
            {project.description}
          </p>

          {/* Quick Problem Solved snippet */}
          <div className="text-xs text-slate-400 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/70">
            <span className="text-blue-400 font-semibold font-mono">Problem: </span>
            <span className="line-clamp-2">{project.problemSolved}</span>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/90 text-slate-300 border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/50 text-slate-400">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Card Footer with Details & External Links */}
        <div className="pt-4 border-t border-slate-800/70 flex items-center justify-between gap-2">
          {/* Architecture Details Trigger */}
          <button
            onClick={() => onOpenDetails(project)}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer group/btn"
          >
            <span>Architecture & Decisions</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>

          {/* Direct Code / Demo Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
              title="View Repository"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github className="w-3.5 h-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-md shadow-blue-600/20"
                title="Open Live Deployment"
                aria-label={`Visit live deployment of ${project.title}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

