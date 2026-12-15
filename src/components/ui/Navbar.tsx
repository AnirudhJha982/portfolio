'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Layers, Menu, Sparkles, X } from 'lucide-react';
import { CONTACT_INFO, PROFILE } from '@/data/portfolio';
import {
  getActiveNavSectionId,
  getScrollFraction,
  invalidateScrollMetrics,
  scrollToSection,
} from '@/lib/scroll-engine';
import LogoMark from '@/components/shared/LogoMark';
import AudioController from '@/components/ui/AudioController';
import type { NavSection } from '@/types';

const PRIMARY_NAV_LINKS: { id: NavSection['id']; num: string; label: string }[] = [
  { id: 'hero', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'universe', num: '03', label: 'Tech' },
  { id: 'timeline', num: '04', label: 'Timeline' },
  { id: 'projects', num: '05', label: 'Projects' },
  { id: 'contact', num: '06', label: 'Contact' },
];

interface NavbarProps {
  viewMode: 'standard' | 'recruiter';
  onToggleViewMode: () => void;
}

/**
 * Clean static 2D navigation bar preserving dark glassmorphism & cyan accents.
 */
export default function Navbar({ viewMode, onToggleViewMode }: NavbarProps) {
  const [activeId, setActiveId] = useState<NavSection['id']>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastActive: NavSection['id'] = 'hero';
    invalidateScrollMetrics();

    const updateScroll = () => {
      const sy = window.scrollY;
      const vh = Math.max(1, window.innerHeight);
      const clamped = getScrollFraction(sy, vh);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.round(clamped * 1000) / 10}%`;
      }

      const current = getActiveNavSectionId(sy, vh);
      if (current !== lastActive) {
        lastActive = current;
        setActiveId(current);
      }
    };

    const handleResize = () => {
      invalidateScrollMetrics();
      updateScroll();
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [viewMode]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [mobileOpen]);

  const navigate = (id: NavSection['id']) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-2.5"
        >
          {/* Top-Left Brand Pill */}
          <div className="pointer-events-auto relative shrink-0">
            <span
              aria-hidden="true"
              className="liquid-orb-shell pointer-events-none absolute inset-0 rounded-full"
            />
            <button
              type="button"
              onClick={() => navigate('hero')}
              className="group relative z-10 flex h-11 items-center gap-2.5 rounded-full px-4 text-left sm:h-12 sm:px-5"
            >
              <span className="font-anton-display text-base tracking-[0.09em] text-[#F8FAFC] group-hover:text-[#00d4ff] sm:text-lg">
                {PROFILE.monogram}
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-[1px] bg-[#38BDF8]/35 xl:block" />
              <span className="hidden whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-[#CBD5E1] group-hover:text-[#F8FAFC] xl:inline">
                {PROFILE.heroTopRole}
              </span>
            </button>
          </div>

          {/* Top-Center Section Links (Desktop) */}
          <div className="pointer-events-auto relative hidden shrink-0 lg:block">
            <div
              aria-hidden="true"
              className="liquid-orb-shell pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            >
              <div
                ref={progressBarRef}
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] bg-[#38BDF8]"
                style={{ width: '0%' }}
              />
            </div>

            <div className="relative z-10 flex h-12 items-center gap-1 rounded-full px-2">
              {PRIMARY_NAV_LINKS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigate(sec.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] ${
                      isActive
                        ? 'liquid-sphere-active text-[#F8FAFC]'
                        : 'text-[#CBD5E1] hover:bg-[#38BDF8]/12 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Top-Right Recruiter View + Socials + Sound + Mobile Toggle */}
          <div className="pointer-events-auto relative shrink-0">
            <span
              aria-hidden="true"
              className="liquid-orb-shell pointer-events-none absolute inset-0 rounded-full"
            />
            <div className="relative z-10 flex h-11 items-center gap-1.5 rounded-full px-2 sm:h-12 sm:px-2.5">
              <button
                type="button"
                onClick={onToggleViewMode}
                aria-pressed={viewMode === 'recruiter'}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] font-semibold tracking-[0.06em] sm:px-3 ${
                  viewMode === 'recruiter'
                    ? 'liquid-sphere-active text-[#F8FAFC]'
                    : 'liquid-sphere-orb text-[#BAE6FD] hover:border-[#7DD3FC]/75 hover:text-[#F8FAFC]'
                }`}
              >
                {viewMode === 'recruiter' ? (
                  <>
                    <Sparkles className="h-3 w-3 shrink-0 text-[#00d4ff]" />
                    <span>Standard View</span>
                  </>
                ) : (
                  <>
                    <Layers className="h-3 w-3 shrink-0 text-[#38BDF8]" />
                    <span className="hidden sm:inline">Classic / Recruiter View</span>
                    <span className="sm:hidden">Recruiter View</span>
                  </>
                )}
              </button>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anirudh Rishi on GitHub"
                className="liquid-sphere-orb hidden h-8 w-8 shrink-0 items-center justify-center rounded-full hover:border-[#00d4ff] sm:inline-flex"
              >
                <LogoMark
                  src="/logos/github.svg"
                  alt="GitHub"
                  needsLightTreatment
                  className="h-3.5 w-3.5"
                />
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anirudh Rishi on LinkedIn"
                className="liquid-sphere-orb hidden h-8 w-8 shrink-0 items-center justify-center rounded-full hover:border-[#00d4ff] sm:inline-flex"
              >
                <LogoMark src="/logos/linkedin.svg" alt="LinkedIn" className="h-3.5 w-3.5" />
              </a>

              <AudioController />

              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[#F8FAFC] lg:hidden ${
                  mobileOpen ? 'liquid-sphere-active' : 'liquid-sphere-orb'
                }`}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Static Navigation Overlay */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#040814]/92 px-5 pb-8 pt-24 backdrop-blur-xl lg:hidden"
        >
          <div onClick={(e) => e.stopPropagation()} className="mx-auto w-full max-w-md space-y-3">
            <p className="mb-3 text-center font-mono text-[10px] tracking-[0.22em] text-[#7DD3FC]">
              {PROFILE.heroTopRole} · {PROFILE.location.toUpperCase()}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {PRIMARY_NAV_LINKS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigate(sec.id)}
                    className={`flex items-center justify-between rounded-full px-4 py-3.5 text-left ${
                      isActive ? 'liquid-sphere-active' : 'liquid-orb-shell'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-[#7DD3FC]">{sec.num}</span>
                      <span className="font-sans text-sm font-semibold tracking-wide text-[#F8FAFC]">
                        {sec.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#00d4ff]" />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-orb-shell mx-auto mt-6 flex w-full max-w-md items-center justify-between rounded-full px-5 py-3.5"
          >
            <div>
              <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#CBD5E1]">
                {PROFILE.brandName.toUpperCase()}
              </p>
              <p className="mt-0.5 font-sans text-xs font-medium text-[#7DD3FC]">
                {PROFILE.statement}
              </p>
            </div>
            <div className="flex gap-2">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="liquid-sphere-orb flex h-9 w-9 items-center justify-center rounded-full"
              >
                <LogoMark src="/logos/github.svg" alt="" needsLightTreatment className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="liquid-sphere-orb flex h-9 w-9 items-center justify-center rounded-full"
              >
                <LogoMark src="/logos/linkedin.svg" alt="" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
