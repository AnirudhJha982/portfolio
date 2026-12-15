'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Layers } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/portfolio';
import LogoMark from '@/components/shared/LogoMark';
import ProjectPreviewArt from '@/components/shared/ProjectPreviewArt';
import type { Project } from '@/types';

interface ProjectsWallSectionProps {
  selectedIndex: number;
  selectedProject: Project;
  onSelectIndex: (idx: number) => void;
  onOpenModal: () => void;
  onInspectProject: (idx: number) => void;
}

/**
 * Clean 2D Featured Projects Gallery:
 * - Preserves dark-navy glassmorphic styling, cyan accents, and Prev/Next spotlight bar
 * - Displays all 6 projects with real homepage screenshots, short descriptions, tech stack,
 *   LIVE DEMO / GITHUB links, and click-to-inspect ProjectDetailModal
 */
export default function ProjectsWallSection({
  selectedIndex,
  selectedProject,
  onSelectIndex,
  onOpenModal,
  onInspectProject,
}: ProjectsWallSectionProps) {
  const canPrev = selectedIndex > 0;
  const canNext = selectedIndex < PROJECTS.length - 1;

  const step = (delta: number) => {
    const next = Math.min(PROJECTS.length - 1, Math.max(0, selectedIndex + delta));
    if (next !== selectedIndex) {
      onSelectIndex(next);
    }
  };

  return (
    <section
      id="projects"
      aria-label={`Featured Projects — ${PROJECTS.length} Selected Projects`}
      className="relative w-full py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 sm:px-8">
        {/* Header + Active Project Navigation Strip */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 shadow-[0_18px_45px_rgba(2,8,24,0.85)] backdrop-blur-xl lg:flex-row lg:items-center">
          <div>
            <h2 className="type-cinzel-title text-[#F8FAFC]">
              SELECTED <span className="text-[#38BDF8]">PROJECTS (0{PROJECTS.length})</span>
            </h2>
            <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1]">
              {PROFILE.projectsSubtitles.join(' · ')} · CLICK ANY CARD TO INSPECT
            </p>
          </div>

          {/* Bounded Prev/Next Project Control Pill */}
          <div className="glass-pill flex flex-wrap items-center gap-2 rounded-2xl px-3.5 py-2 sm:rounded-full">
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!canPrev}
                onClick={() => step(-1)}
                aria-label="Previous project"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-[#040814]/85 text-[#F8FAFC] hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#38BDF8]/25"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={!canNext}
                onClick={() => step(1)}
                aria-label="Next project"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-[#040814]/85 text-[#F8FAFC] hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#38BDF8]/25"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mr-1 min-w-0 max-w-[200px] sm:max-w-[240px]">
              <p className="truncate font-sans text-xs font-semibold text-[#F8FAFC]">
                {selectedProject.indexLabel} · {selectedProject.title}
              </p>
            </div>

            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#040814] hover:bg-[#BAE6FD]"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#040814]/85 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F8FAFC] hover:border-[#38BDF8]"
              >
                <LogoMark src="/logos/github.svg" alt="" needsLightTreatment className="h-3 w-3" />
                <span>GITHUB</span>
              </a>
            )}

            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-1 rounded-full border border-[#7DD3FC]/65 bg-[#38BDF8]/18 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#F8FAFC] hover:bg-[#7DD3FC] hover:text-[#040814]"
            >
              <Layers className="h-3 w-3" />
              <span>INSPECT</span>
            </button>
          </div>
        </div>

        {/* 6-Project Responsive 2D Card Grid with Real Screenshots */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const active = idx === selectedIndex;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between overflow-hidden rounded-3xl border bg-[rgba(6,13,31,0.92)] shadow-[0_20px_48px_rgba(2,8,24,0.8)] backdrop-blur-md ${
                  active
                    ? 'border-[#38BDF8]'
                    : 'border-[#38BDF8]/25 hover:border-[#38BDF8]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onInspectProject(idx)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="group flex flex-1 flex-col text-left"
                >
                  <ProjectPreviewArt
                    project={project}
                    className="rounded-none border-0 border-b border-[#38BDF8]/20"
                  />

                  <div className="flex flex-1 flex-col justify-between space-y-3 p-5">
                    <div>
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

                      <h3 className="mt-1.5 font-sans text-lg font-bold leading-snug text-[#F8FAFC] group-hover:text-[#7DD3FC]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#CBD5E1]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#38BDF8]/25 bg-[#040814] px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#38BDF8]/15 px-5 py-3">
                  <div className="flex flex-wrap gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#040814] hover:bg-[#BAE6FD]"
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
                        className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#040814]/85 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F8FAFC] hover:border-[#38BDF8]"
                      >
                        <LogoMark
                          src="/logos/github.svg"
                          alt=""
                          needsLightTreatment
                          className="h-3 w-3"
                        />
                        <span>GITHUB</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProject(idx)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#7DD3FC]/45 bg-[#38BDF8]/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#BAE6FD] hover:bg-[#38BDF8]/24"
                  >
                    <Layers className="h-3 w-3" />
                    <span>INSPECT</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
