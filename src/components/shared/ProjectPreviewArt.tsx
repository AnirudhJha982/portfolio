'use client';

import React from 'react';
import Image from 'next/image';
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
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#38BDF8]/20 bg-[#070D1C] p-2.5 sm:p-3 ${className}`}
    >
      {/* Subtle radial cyan ambient backlight behind portrait or widescreen captures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${project.accentColor}26, rgba(4, 8, 20, 0.92) 72%)`,
        }}
      />

      {/* Real Homepage Screenshot with preserved aspect ratio (zero cropping/distortion) */}
      <div className="relative z-10 h-full w-full overflow-hidden rounded-xl border border-[#38BDF8]/18 bg-[#040814]/85 p-1.5">
        <div className="relative h-full w-full">
          <Image
            src={project.previewImage}
            alt={`${project.title} homepage screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="rounded-lg object-contain"
          />
        </div>
      </div>

      {/* Subtle index & attribution badges in top-left corner */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full border border-[#38BDF8]/40 bg-[#040814]/88 px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.12em] text-[#BAE6FD] backdrop-blur-md">
          {project.indexLabel} · {(project.category ?? project.status).toUpperCase()}
        </span>
        {project.attribution && (
          <span className="rounded-full border border-[#3ECF8E]/45 bg-[#040814]/88 px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.08em] text-[#3ECF8E] backdrop-blur-md">
            {project.attribution.toUpperCase()}
          </span>
        )}
      </div>
    </div>
  );
}
