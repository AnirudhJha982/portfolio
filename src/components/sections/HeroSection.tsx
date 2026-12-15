'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO, PROFILE, PROJECTS } from '@/data/portfolio';
import { scrollToSection } from '@/lib/scroll-engine';
import LogoMark from '@/components/shared/LogoMark';

/**
 * Clean static 2D Hero Section preserving the dark navy/cyan visual identity.
 */
export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero — Anirudh Rishi Portfolio"
      className="relative w-full pb-14 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity & Primary Actions */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[rgba(6,13,31,0.88)] px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#7DD3FC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {PROFILE.heroWelcome}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/20 bg-[#040814]/85 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-[#CBD5E1]">
                <MapPin className="h-3 w-3 text-[#38BDF8]" />
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#7DD3FC]">
                {PROFILE.heroBadge} · {PROFILE.professionalTitle}
              </p>
              <h1 className="font-anton-display text-4xl leading-[1.03] tracking-[0.02em] text-[#F8FAFC] sm:text-6xl">
                BUILDING DIGITAL EXPERIENCES THAT{' '}
                <span className="text-[#38BDF8]">SOLVE REAL PROBLEMS.</span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {PROFILE.heroDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROFILE.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-[#BAE6FD]"
                >
                  {role}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#040814] hover:bg-[#BAE6FD]"
              >
                <span>EXPLORE {PROJECTS.length} PROJECTS</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#040814]/90 px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-[#F8FAFC] hover:border-[#38BDF8]"
              >
                <LogoMark src="/logos/github.svg" alt="" needsLightTreatment className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#040814]/90 px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-[#F8FAFC] hover:border-[#38BDF8]"
              >
                <LogoMark src="/logos/linkedin.svg" alt="" className="h-3.5 w-3.5" />
                <span>LINKEDIN</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/40 bg-[#38BDF8]/12 px-4 py-2.5 font-mono text-xs tracking-[0.08em] text-[#BAE6FD] hover:bg-[#38BDF8]/22"
              >
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>CONTACT ME</span>
              </button>
            </div>
          </div>

          {/* Right: Static 2D Portrait Card */}
          <div className="lg:col-span-5">
            <div className="glass-obsidian relative mx-auto max-w-[400px] overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#040814] pt-4">
                <Image
                  src={PROFILE.portraits.anirudh}
                  alt={PROFILE.brandName}
                  width={928}
                  height={1024}
                  priority
                  className="mx-auto max-h-[380px] w-auto object-contain"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#38BDF8]/20 pt-3 font-mono text-[10px] tracking-[0.1em]">
                <span className="text-[#F8FAFC]">{PROFILE.brandName.toUpperCase()}</span>
                <span className="text-[#7DD3FC]">B.TECH CSE · 2025–2029</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.1em] text-[#F8FAFC] hover:border-[#38BDF8]"
          >
            <span>EXPLORE PORTFOLIO</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#38BDF8]" />
          </button>
        </div>
      </div>
    </section>
  );
}
