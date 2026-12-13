'use client';

import React from 'react';
import type { Project } from '@/types';

interface ProjectPreviewArtProps {
  project: Project;
  className?: string;
}

export default function ProjectPreviewArt({
  project,
  className = '',
}: ProjectPreviewArtProps) {
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden bg-[#040814] p-5 sm:p-6 flex flex-col justify-between ${className}`}
    >
      {/* Atmospheric grid & radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Top HUD bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-[#38BDF8]/35 bg-[#060D1F]/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#BAE6FD]">
            PROJECT {project.indexLabel} · {(project.category ?? project.status).toUpperCase()}
          </span>
          {project.attribution && (
            <span className="rounded-full border border-[#3ECF8E]/40 bg-[#3ECF8E]/12 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.08em] text-[#3ECF8E]">
              {project.attribution.toUpperCase()}
            </span>
          )}
        </div>
        <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
      </div>

      {/* Center Display Title */}
      <div className="relative z-10 my-auto">
        <p className="font-anton-display text-2xl leading-tight tracking-[0.03em] text-[#F8FAFC] sm:text-3xl">
          {project.title}
        </p>
        <p className="mt-1.5 font-mono text-[11px] tracking-[0.06em] text-[#7DD3FC] line-clamp-1">
          {project.tagline}
        </p>
      </div>

      {/* Bottom Stack Strip */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[#38BDF8]/25 bg-[#060D1F]/90 px-2.5 py-0.5 font-mono text-[10px] text-[#E2E8F0]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
