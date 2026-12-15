'use client';

import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/portfolio';
import LogoMark from '@/components/shared/LogoMark';
import type { TechCategory, Technology } from '@/types';

const CATEGORIES: ('ALL' | TechCategory)[] = [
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

interface TechUniverseSectionProps {
  categoryFilter: 'ALL' | TechCategory;
  onChangeFilter: (cat: 'ALL' | TechCategory) => void;
  selectedTech: Technology | null;
  onSelectTech: (tech: Technology) => void;
}

/**
 * Static 2D Technical Skills section with category filtering and inspect drawer.
 */
export default function TechUniverseSection({
  categoryFilter,
  onChangeFilter,
  selectedTech,
  onSelectTech,
}: TechUniverseSectionProps) {
  const visibleGroups = useMemo(() => {
    if (categoryFilter === 'ALL') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g === categoryFilter);
  }, [categoryFilter]);

  return (
    <section
      id="universe"
      aria-label="Technical Skills"
      className="relative w-full py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] px-5 py-4 text-center shadow-[0_18px_45px_rgba(2,8,24,0.85)] backdrop-blur-xl">
          <h2 className="type-cinzel-title text-[#F8FAFC]">TECHNICAL SKILLS</h2>
          <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1] sm:text-[11px]">
            PROGRAMMING LANGUAGES, STACKS &amp; CORE COMPUTER SCIENCE · CLICK ANY SKILL TO INSPECT
          </p>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="mt-3.5 inline-flex flex-wrap justify-center gap-1 rounded-full border border-[#38BDF8]/20 bg-[#040814]/85 p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFilter(cat)}
                  className={`rounded-full px-3 py-1 font-mono text-[9.5px] tracking-[0.06em] sm:text-[10px] ${
                    active
                      ? 'bg-[#38BDF8] font-semibold text-[#040814]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 ${
            visibleGroups.length === 1 ? 'mx-auto max-w-3xl md:grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => {
            const items = TECHNOLOGIES.filter((t) => t.category === group);
            return (
              <div key={group} className="glass-obsidian space-y-3.5 rounded-2xl p-5">
                <div className="flex items-center justify-between border-b border-[#38BDF8]/18 pb-2.5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#7DD3FC]">
                    {group}
                  </p>
                  <span className="font-mono text-[10px] text-[#94A3B8]">
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => {
                    const isSelected = selectedTech?.id === tech.id;
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => onSelectTech(tech)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium ${
                          isSelected
                            ? 'border-[#38BDF8] bg-[#38BDF8]/18 text-[#F8FAFC]'
                            : 'border-[#38BDF8]/25 bg-[#040814]/90 text-[#F8FAFC] hover:border-[#38BDF8]'
                        }`}
                      >
                        <LogoMark
                          src={tech.logoPath}
                          alt={tech.name}
                          needsLightTreatment={tech.needsLightTreatment}
                          className="h-4 w-4 shrink-0"
                        />
                        <span>{tech.name}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#38BDF8]/70" />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
