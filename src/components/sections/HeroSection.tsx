'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { scrollToSection } from '@/hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero HUD Overlay preserving the floating glassmorphic style & fiery/ice-blue 3D ANIRUDH sculpture:
 * - Centered top "WELCOME TO MY WORLD"
 * - Left vertical column of glowing chevrons + "ANIRUDH RISHI" pill + headline/summary/action controls
 * - Minimal bottom scroll exploration prompt
 */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const hud = hudRef.current;
      if (!section || !hud) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        gsap.fromTo(
          hud.querySelectorAll('[data-hero-reveal]'),
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            delay: 0.15,
            ease: 'power3.out',
          }
        );
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (hud) {
            const fade = Math.max(0, 1 - self.progress * 2.5);
            hud.style.opacity = `${fade}`;
            hud.style.transform = `translate3d(0, ${-self.progress * 24}px, 0)`;
          }
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero — Anirudh Rishi Portfolio"
      className="relative min-h-[165svh] w-full"
    >
      <h1 className="sr-only">
        {PROFILE.brandName} — {PROFILE.professionalTitle}
      </h1>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div
          ref={hudRef}
          className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 pb-6 pt-20 sm:px-8 sm:pb-8 sm:pt-24"
        >
          {/* Top-center "••• WELCOME TO MY WORLD •••" */}
          <div
            data-hero-reveal
            className="mt-1 flex items-center justify-center gap-3 text-center"
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1 w-1 rounded-full bg-[#CBD5E1]/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span className="h-2 w-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_#38BDF8]" />
            </span>
            <p className="rounded-full border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#F8FAFC] backdrop-blur-md sm:text-xs">
              {PROFILE.heroWelcome}
            </p>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_#38BDF8]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span className="h-1 w-1 rounded-full bg-[#CBD5E1]/60" />
            </span>
          </div>

          {/* Left Glowing Chevrons only (no card/panel so 3D ANIRUDH & portrait remain unobstructed) */}
          <div
            data-hero-reveal
            className="my-auto flex flex-col items-start gap-2.5 sm:pl-2"
          >
            <button
              type="button"
              onClick={() => scrollToSection('universe')}
              aria-label="Scroll into Tech Stack"
              data-magnetic
              className="pointer-events-auto flex flex-col items-center gap-1 rounded-xl p-1 transition-transform hover:translate-x-0.5"
            >
              {[0, 1, 2, 3, 4].map((idx) => (
                <ChevronRight
                  key={idx}
                  className="h-4 w-4 text-[#7DD3FC] drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                  style={{ opacity: 0.45 + idx * 0.13 }}
                />
              ))}
            </button>
          </div>

          {/* Bottom Bar: Professional Title + Scroll Trigger */}
          <div
            data-hero-reveal
            className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-end"
          >
            <p className="rounded-full border border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] px-4 py-1.5 font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1] backdrop-blur-md">
              {PROFILE.roles.join(' · ')}
            </p>

            <button
              type="button"
              data-magnetic
              onClick={() => scrollToSection('universe')}
              className="glass-pill pointer-events-auto group inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.1em] text-[#F8FAFC] transition-colors hover:border-[#38BDF8]"
            >
              <span>SCROLL TO ENTER</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#38BDF8] transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
