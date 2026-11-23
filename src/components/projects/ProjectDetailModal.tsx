"use client";

import React, { useState } from "react";
import { Project } from "@/data/projectsData";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { Github } from "../ui/Icons";
import {
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  Target,
  Layers,
} from "lucide-react";

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  isOpen,
  onClose,
}: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "features" | "engineering" | "contribution"
  >("overview");

  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="4xl">
      <div className="space-y-6">
        {/* Header & Badges */}
        <div className="space-y-2 pb-4 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">{project.category}</Badge>
            {project.achievementBadge && (
              <Badge variant="emerald">{project.achievementBadge}</Badge>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-medium">
            {project.subtitle}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2 overflow-x-auto">
          {[
            { id: "overview", label: "Overview & Impact" },
            { id: "features", label: "Key Features" },
            { id: "engineering", label: "Architecture & Challenges" },
            { id: "contribution", label: "My Contribution" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview & Metrics */}
        {activeTab === "overview" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* Project Stats Matrix */}
            {project.stats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.stats.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800"
                  >
                    <div className="text-xs text-slate-400 font-mono">
                      {s.label}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                System Context & Architecture
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.detailedDescription}
              </p>
            </div>

            {/* Problem Solved */}
            <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 space-y-2">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
                <Target className="w-4 h-4" />
                <span>The Engineering Problem Solved</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.problemSolved}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/80 text-cyan-300 border border-slate-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Key Features */}
        {activeTab === "features" && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Core Functional Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800/90 text-xs sm:text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Engineering Challenges & Decisions */}
        {activeTab === "engineering" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Technical Decisions & Bottlenecks
            </h4>
            {project.challengesAndDecisions.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3"
              >
                <div className="flex items-start gap-2 text-xs sm:text-sm text-amber-300">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Challenge: </span>
                    {item.challenge}
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs sm:text-sm text-blue-300 pl-4 border-l-2 border-blue-500/50">
                  <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-400" />
                  <div>
                    <span className="font-semibold text-white">
                      Technical Decision:{" "}
                    </span>
                    {item.decision}
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-300 pl-4 border-l-2 border-emerald-500/50">
                  <Zap className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <span className="font-semibold text-white">
                      System Impact:{" "}
                    </span>
                    {item.impact}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Individual Contribution */}
        {activeTab === "contribution" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Anirudh&apos;s Engineering Ownership
            </h4>
            <div className="space-y-2.5">
              {project.individualContribution.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Links (Live URL & GitHub Repo) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/25"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visit Live Deployment</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Inspect Code Repository</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 transition-colors cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </Modal>
  );
}

