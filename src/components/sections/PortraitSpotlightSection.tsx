'use client';

import React from 'react';
import { ABOUT_CONTENT, PROFILE } from '@/data/portfolio';

const WHO_I_AM = `${ABOUT_CONTENT.paragraphs[0]} ${ABOUT_CONTENT.paragraphs[1]}`;
const WHAT_I_DO = `${ABOUT_CONTENT.paragraphs[2]} ${ABOUT_CONTENT.paragraphs[3]}`;

const CORE_SKILLS = [
  'C',
  'Python',
  'Java',
  'JavaScript',
  'TypeScript',
  'SQL',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'Flask',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'Git / GitHub',
  'Vercel',
] as const;

/**
 * Static 2D About Section displaying full bio immediately without animations.
 */
export default function PortraitSpotlightSection() {
  return (
    <section
      id="about"
      aria-label="About — Anirudh Rishi"
      className="relative w-full py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Static Dark-Navy Glass About Card */}
          <aside className="flex flex-col justify-between space-y-4 rounded-3xl border border-[#38BDF8]/30 bg-[rgba(6,13,31,0.92)] p-5 shadow-[0_24px_64px_rgba(2,8,24,0.92)] backdrop-blur-xl sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#38BDF8]/20 pb-3">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#7DD3FC]">
                ABOUT · HALDIA INSTITUTE OF TECHNOLOGY
              </span>
            </div>

            <div>
              <h2 className="font-anton-display text-2xl leading-[1.06] tracking-[0.03em] text-[#F8FAFC] sm:text-3xl">
                ABOUT ME — <span className="text-[#38BDF8]">THE BUILDER BEHIND THE CODE</span>
              </h2>
            </div>

            <div className="space-y-3 border-l-2 border-[#38BDF8]/70 pl-3.5">
              <div>
                <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#7DD3FC]">
                  01 // WHO I AM
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#F8FAFC]">{WHO_I_AM}</p>
              </div>

              <div>
                <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#7DD3FC]">
                  02 // WHAT I BUILD
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#E2E8F0]">{WHAT_I_DO}</p>
              </div>
            </div>

            <div className="border-t border-[#38BDF8]/20 pt-3">
              <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#7DD3FC]">
                03 // CORE TECHNOLOGIES
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CORE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#38BDF8]/30 bg-[#040814]/90 px-2.5 py-0.5 font-mono text-[10px] text-[#BAE6FD]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#38BDF8]/15 pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[#7DD3FC]">
              <span>B.TECH CSE (2025–2029)</span>
              <span>
                {PROFILE.brandName.toUpperCase()} · {PROFILE.location.toUpperCase()}
              </span>
            </div>
          </aside>

          {/* Right: Static 2D Engineering Focus Summary Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="glass-obsidian flex-1 rounded-3xl p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#7DD3FC]">
                ENGINEERING FOCUS
              </p>
              <h3 className="mt-2 font-sans text-xl font-bold text-[#F8FAFC]">
                {PROFILE.statement}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {PROFILE.philosophy.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#38BDF8]/20 bg-[#040814]/85 px-3.5 py-3"
                  >
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#BAE6FD]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-obsidian rounded-3xl p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#7DD3FC]">
                ACADEMIC PROFILE
              </p>
              <p className="mt-2 font-sans text-base font-bold text-[#F8FAFC]">
                Haldia Institute of Technology
              </p>
              <p className="mt-0.5 text-sm text-[#CBD5E1]">
                B.Tech — Computer Science and Engineering · 2025–2029
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#38BDF8]">
                Full-Stack Web Development · Optimization · REST APIs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
