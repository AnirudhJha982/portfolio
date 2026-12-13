'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  CERTIFICATIONS_LIST,
  CONTACT_INFO,
  CONTACT_ITEMS,
  EDUCATION_LIST,
  INVOLVEMENT_LIST,
  MILESTONES,
  PROFILE,
  PROJECTS,
  TECHNOLOGIES,
} from '@/data/portfolio';
import LogoMark from '@/components/shared/LogoMark';
import ProjectPreviewArt from '@/components/shared/ProjectPreviewArt';
import type { Milestone, Project, TechCategory, Technology } from '@/types';

interface RecruiterViewProps {
  onSwitchTo3D: () => void;
  onSelectProject: (idx: number) => void;
  onSelectTech: (tech: Technology) => void;
  onSelectMilestone: (milestone: Milestone) => void;
}

const TECH_FILTER_TABS: ('ALL' | TechCategory)[] = [
  'ALL',
  'PROGRAMMING LANGUAGES',
  'FRONTEND',
  'BACKEND',
  'DATABASES',
  'TOOLS & PLATFORMS',
  'CORE CONCEPTS',
];

const SKILL_GROUPS: TechCategory[] = [
  'PROGRAMMING LANGUAGES',
  'FRONTEND',
  'BACKEND',
  'DATABASES',
  'TOOLS & PLATFORMS',
  'CORE CONCEPTS',
];

/**
 * Clean, scannable, ATS-friendly Classic / Recruiter layout containing Anirudh Rishi's
 * complete verified profile, skills, 4 projects, education, 6 certifications, and involvement.
 */
export default function RecruiterView({
  onSwitchTo3D,
  onSelectProject,
  onSelectTech,
  onSelectMilestone,
}: RecruiterViewProps) {
  const [techFilter, setTechFilter] = useState<'ALL' | TechCategory>('ALL');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    PROJECTS[0]?.id ?? null
  );

  const visibleGroups = useMemo(() => {
    if (techFilter === 'ALL') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g === techFilter);
  }, [techFilter]);

  return (
    <main
      id="recruiter-main"
      className="relative min-h-screen bg-[radial-gradient(circle_at_15%_10%,rgba(56,189,248,0.12),transparent_42%),radial-gradient(circle_at_85%_20%,rgba(125,211,252,0.08),transparent_38%),linear-gradient(180deg,#040814_0%,#071021_50%,#091326_100%)] pb-24 pt-28 text-[#F8FAFC]"
    >
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* 01 // Hero / Candidate Overview */}
        <section
          id="hero"
          className="rounded-3xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-6 shadow-[0_24px_64px_rgba(2,8,24,0.85)] backdrop-blur-md sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#040814]/80 px-3.5 py-1 font-mono text-[11px] tracking-[0.12em] text-[#7DD3FC]">
                <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>CLASSIC / RECRUITER MODE · ATS-FRIENDLY BRIEF</span>
              </div>

              <h1 className="font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
                {PROFILE.brandName}
              </h1>
              <p className="text-base font-medium text-[#7DD3FC] sm:text-lg">
                {PROFILE.professionalTitle}
              </p>
              <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {PROFILE.heroDescription}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-2 font-mono text-xs font-semibold tracking-[0.08em] text-[#040814] transition-colors hover:bg-[#BAE6FD]"
                >
                  <span>EXPLORE {PROJECTS.length} PROJECTS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#040814]/85 px-4 py-2 font-mono text-xs tracking-[0.08em] text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
                >
                  <LogoMark src="/logos/github.svg" alt="" needsLightTreatment className="h-3.5 w-3.5" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#040814]/85 px-4 py-2 font-mono text-xs tracking-[0.08em] text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
                >
                  <LogoMark src="/logos/linkedin.svg" alt="" className="h-3.5 w-3.5" />
                  <span>LINKEDIN</span>
                </a>
                <button
                  type="button"
                  onClick={onSwitchTo3D}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/40 bg-[#38BDF8]/12 px-4 py-2 font-mono text-xs tracking-[0.08em] text-[#BAE6FD] transition-colors hover:bg-[#38BDF8]/22"
                >
                  <span>LAUNCH 3D CHRONOSPHERE</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:w-[320px] lg:shrink-0">
              <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#040814]/80 p-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#7DD3FC]">
                  FEATURED PROJECTS
                </p>
                <p className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
                  0{PROJECTS.length}
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">Live full-stack systems</p>
              </div>
              <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#040814]/80 p-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#7DD3FC]">
                  CERTIFICATIONS
                </p>
                <p className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
                  0{CERTIFICATIONS_LIST.length}
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">Hackathons &amp; workshops</p>
              </div>
              <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#040814]/80 p-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#7DD3FC]">
                  TECH &amp; CONCEPTS
                </p>
                <p className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
                  {TECHNOLOGIES.length}
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">Across 6 categories</p>
              </div>
              <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#040814]/80 p-4">
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#7DD3FC]">
                  EDUCATION
                </p>
                <p className="mt-1 font-sans text-base font-bold text-[#F8FAFC]">
                  2025–2029
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">B.Tech CSE · HIT</p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 // About */}
        <section
          id="about"
          className="rounded-3xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-6 shadow-[0_20px_50px_rgba(2,8,24,0.8)] backdrop-blur-md sm:p-8"
        >
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
              02 // {ABOUT_CONTENT.heading}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para} className="text-sm leading-relaxed text-[#E2E8F0]">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 03 // Technical Skills */}
        <section id="universe" className="space-y-5">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 backdrop-blur-md sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
                03 // TECHNICAL SKILLS
              </p>
              <h2 className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
                Skills &amp; Core Concepts ({TECHNOLOGIES.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TECH_FILTER_TABS.map((tab) => {
                const active = techFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTechFilter(tab)}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors ${active
                        ? 'bg-[#38BDF8] font-semibold text-[#040814]'
                        : 'border border-[#38BDF8]/20 bg-[#040814]/80 text-[#CBD5E1] hover:text-[#F8FAFC]'
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => {
              const items = TECHNOLOGIES.filter((t) => t.category === group);
              return (
                <div
                  key={group}
                  className="rounded-2xl border border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] p-5 space-y-3.5"
                >
                  <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#7DD3FC]">
                    {group}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => onSelectTech(tech)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/25 bg-[#040814]/90 px-3 py-1.5 text-left text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
                      >
                        <LogoMark
                          src={tech.logoPath}
                          alt={tech.name}
                          needsLightTreatment={tech.needsLightTreatment}
                          className="h-4 w-4 shrink-0"
                        />
                        <span>{tech.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 04 // Featured Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 backdrop-blur-md sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
                04 // SELECTED PROJECTS
              </p>
              <h2 className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                Projects (0{PROJECTS.length})
              </h2>
            </div>
            <p className="font-mono text-xs text-[#CBD5E1]">
              Click any project card to expand features or inspect full details
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project: Project, idx: number) => {
              const expanded = expandedProjectId === project.id;
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.9)] shadow-[0_20px_48px_rgba(2,8,24,0.8)] backdrop-blur-md transition-colors hover:border-[#38BDF8]/55"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProjectId((prev) =>
                          prev === project.id ? null : project.id
                        )
                      }
                      className="w-full text-left"
                    >
                      <ProjectPreviewArt
                        project={project}
                        className="border-b border-[#38BDF8]/20"
                      />
                      <div className="p-5 pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          {project.category && (
                            <span className="font-mono text-[10px] tracking-[0.1em] text-[#38BDF8]">
                              {project.category.toUpperCase()}
                            </span>
                          )}
                          {project.attribution && (
                            <span className="rounded-full border border-[#3ECF8E]/40 bg-[#3ECF8E]/12 px-2.5 py-0.5 font-mono text-[9.5px] text-[#3ECF8E]">
                              {project.attribution}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 font-sans text-xl font-bold text-[#F8FAFC]">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#7DD3FC]">
                          {project.tagline}
                        </p>
                      </div>
                    </button>

                    {expanded && (
                      <div className="space-y-3 px-5 pb-4">
                        <p className="text-sm leading-relaxed text-[#E2E8F0]">
                          {project.description}
                        </p>
                        <ul className="space-y-1.5">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2 text-xs text-[#CBD5E1]"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#38BDF8]/25 bg-[#040814] px-2.5 py-0.5 font-mono text-[10.5px] text-[#CBD5E1]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#38BDF8]/15 px-5 py-3.5">
                    <div className="flex flex-wrap gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#040814] transition-colors hover:bg-[#BAE6FD]"
                        >
                          <span>LIVE DEMO</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#040814] px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.08em] text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
                        >
                          <LogoMark src="/logos/github.svg" alt="" needsLightTreatment className="h-3 w-3" />
                          <span>GITHUB</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(idx)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/12 px-3 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#BAE6FD] hover:bg-[#38BDF8]/22"
                    >
                      <Layers className="h-3 w-3" />
                      <span>{expanded ? 'FULL DOSSIER' : 'EXPAND'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 05 // Education & Certifications */}
        <section id="timeline" className="space-y-6">
          <div className="rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 backdrop-blur-md">
            <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
              05 // EDUCATION &amp; CERTIFICATIONS
            </p>
            <h2 className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
              Academic Background &amp; Verified Credentials
            </h2>
          </div>

          {/* Education Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#7DD3FC]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    EDUCATION
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#BAE6FD]">
                    {edu.period}
                  </span>
                </div>
                <h3 className="font-sans text-base font-bold text-[#F8FAFC]">
                  {edu.institution}
                </h3>
                <p className="text-xs font-medium text-[#E2E8F0]">{edu.degree}</p>
                <p className="font-mono text-[11px] text-[#38BDF8]">
                  {edu.locationOrScore}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS_LIST.map((cert) => {
              const milestoneMatch = MILESTONES.find((m) => m.id === cert.id);
              return (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] p-5"
                >
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#7DD3FC]">
                      <Award className="h-3.5 w-3.5" />
                      {cert.issuer.toUpperCase()}
                    </span>
                    <h3 className="font-sans text-base font-bold text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                    {cert.meta && (
                      <p className="font-mono text-[11px] text-[#38BDF8]">{cert.meta}</p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#38BDF8]/15 pt-3">
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#040814] transition-colors hover:bg-[#BAE6FD]"
                      >
                        <span>VERIFY CERTIFICATE</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {milestoneMatch && (
                      <button
                        type="button"
                        onClick={() => onSelectMilestone(milestoneMatch)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/25 bg-[#040814] px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F8FAFC] hover:border-[#38BDF8]"
                      >
                        <Award className="h-3 w-3 text-[#7DD3FC]" />
                        <span>DETAILS</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 06 // Community & Technical Involvement */}
        <section id="involvement" className="space-y-5">
          <div className="rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 backdrop-blur-md">
            <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
              06 // COMMUNITY &amp; TECHNICAL INVOLVEMENT
            </p>
            <h2 className="mt-1 font-sans text-2xl font-bold text-[#F8FAFC]">
              Experience, Clubs &amp; Volunteering
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {INVOLVEMENT_LIST.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#7DD3FC]">
                    <Users className="h-3.5 w-3.5" />
                    {(item.categoryLabel ?? item.role).toUpperCase()}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#CBD5E1]">
                      <MapPin className="h-3 w-3 text-[#38BDF8]" />
                      {item.location}
                    </span>
                  )}
                </div>
                <h3 className="font-sans text-lg font-bold text-[#F8FAFC]">
                  {item.organization}
                </h3>
                <ul className="space-y-1.5">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#E2E8F0]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 07 // Contact */}
        <section
          id="contact"
          className="rounded-3xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.9)] p-6 shadow-[0_24px_64px_rgba(2,8,24,0.85)] backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.14em] text-[#7DD3FC]">
                07 // DIRECT CHANNELS
              </p>
              <h2 className="font-sans text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                LET&apos;S BUILD SOMETHING TOGETHER.
              </h2>
              <p className="text-sm text-[#CBD5E1]">
                Have an idea, project, or opportunity? Let&apos;s connect and turn it into reality.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#040814]/90 px-4 py-2 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                >
                  {item.id === 'email' ? (
                    <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                  ) : item.id === 'phone' ? (
                    <Phone className="h-3.5 w-3.5 text-[#7DD3FC]" />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5 text-[#7DD3FC]" />
                  )}
                  <span>
                    {item.label}: {item.displayValue}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
