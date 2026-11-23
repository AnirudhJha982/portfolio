"use client";

import React, { useState } from "react";
import { Modal } from "../ui/Modal";
import { personalInfo, educationList, experienceTimeline, technicalSkills, achievements } from "@/data/portfolioData";
import { featuredProjects } from "@/data/projectsData";
import { Printer, Download, Copy, Check, ExternalLink } from "lucide-react";
import { PersonalProfile, ResumeMeta } from "@/lib/db";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile?: PersonalProfile;
  resumeMeta?: ResumeMeta;
}

export function ResumeModal({ isOpen, onClose, profile, resumeMeta }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  const name = profile?.name || personalInfo.name;
  const title = profile?.title || personalInfo.title;
  const location = profile?.location || personalInfo.location;
  const phone = profile?.phone || personalInfo.phone;
  const email = profile?.email || personalInfo.email;
  const linkedin = profile?.linkedin || personalInfo.linkedin;
  const github = profile?.github || personalInfo.github;
  const objective = profile?.careerObjective || personalInfo.careerObjective;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textContent = `
${name.toUpperCase()}
${title}
${location} | Phone: ${phone} | Email: ${email}
LinkedIn: ${linkedin} | GitHub: ${github}

CAREER OBJECTIVE
${objective}

EDUCATION
${educationList.map(e => `${e.institution} — ${e.degree} (${e.duration})\n${e.details.join("; ")}`).join("\n\n")}

TECHNICAL SKILLS
${technicalSkills.map(s => `${s.title}: ${s.skills.map(sk => sk.name).join(", ")}`).join("\n")}

FEATURED PROJECTS
${featuredProjects.slice(0, 4).map(p => `${p.title} (${p.technologies.join(", ")})\n- ${p.description}\n- Problem Solved: ${p.problemSolved}\n- Key Contribution: ${p.individualContribution.join("; ")}`).join("\n\n")}

EXPERIENCE & LEADERSHIP
${experienceTimeline.map(exp => `${exp.organization} — ${exp.role} (${exp.period})\n${exp.highlights.join("\n")}`).join("\n\n")}

ACHIEVEMENTS
${achievements.map(a => `- ${a.title} (${a.year}): ${a.description}`).join("\n")}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="4xl">
      <div className="space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Verified Candidate Profile
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {name} — Engineering Resume
            </h2>
            {resumeMeta?.lastUpdated && (
              <span className="text-[11px] text-slate-500 font-mono">
                Last updated: {resumeMeta.lastUpdated}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {resumeMeta?.fileUrl && (
              <a
                href={resumeMeta.fileUrl}
                download
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors cursor-pointer shadow-lg shadow-blue-600/20"
            >
              <Printer className="w-4 h-4" />
              <span>Print Layout</span>
            </button>
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#080c14] border border-slate-800/80 text-slate-300 font-sans space-y-6 text-sm">
          {/* Header */}
          <div className="border-b border-slate-800 pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {name}
            </h1>
            <p className="text-blue-400 font-medium text-sm sm:text-base mt-0.5">
              {title}
            </p>
            <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs text-slate-400 mt-2.5">
              <span>📍 {location}</span>
              <span>📞 {phone}</span>
              <a href={`mailto:${email}`} className="text-cyan-400 hover:underline">
                ✉️ {email}
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                💼 LinkedIn
              </a>
              <a href={github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                🐙 GitHub
              </a>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 border-b border-slate-800 pb-1">
              Career Objective
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {objective}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 border-b border-slate-800 pb-1">
              Education
            </h3>
            <div className="space-y-3">
              {educationList.map((edu, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-semibold text-white">{edu.institution}</span>
                    <span className="text-xs text-slate-400">{edu.duration}</span>
                  </div>
                  <div className="text-xs text-blue-400">{edu.degree} · {edu.location}</div>
                  <ul className="list-disc list-inside text-xs text-slate-400 space-y-0.5">
                    {edu.details.map((d, dIdx) => (
                      <li key={dIdx}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-800 pb-1">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {technicalSkills.map((cat, idx) => (
                <div key={idx}>
                  <span className="font-semibold text-slate-200">{cat.title}: </span>
                  <span className="text-slate-400">{cat.skills.map(s => s.name).join(", ")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 border-b border-slate-800 pb-1">
              Featured Projects
            </h3>
            <div className="space-y-4">
              {featuredProjects.slice(0, 4).map((p) => (
                <div key={p.id} className="space-y-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-semibold text-white flex items-center gap-2">
                      {p.title}
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </span>
                    <span className="text-[11px] text-cyan-400 font-mono">
                      {p.technologies.slice(0, 4).join(" · ")}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{p.description}</p>
                  <div className="text-xs text-slate-400">
                    <span className="text-slate-300 font-medium">Contribution: </span>
                    {p.individualContribution[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-800 pb-1">
              Experience & Activities
            </h3>
            <div className="space-y-3">
              {experienceTimeline.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-semibold text-white">{exp.organization}</span>
                    <span className="text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <div className="text-xs text-blue-400">{exp.role}</div>
                  <p className="text-xs text-slate-300">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-800 pb-1">
              Key Achievements
            </h3>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {achievements.map((ach) => (
                <li key={ach.id}>
                  <span className="font-medium text-white">{ach.title}</span> ({ach.year}) — {ach.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
