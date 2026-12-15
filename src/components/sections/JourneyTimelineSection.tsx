'use client';

import React from 'react';
import { Award, Calendar, ChevronLeft, ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { TIMELINE_ARC_MARKERS, TIMELINE_FILTERS } from '@/data/portfolio';
import type { Milestone, TimelineCategory } from '@/types';

interface JourneyTimelineSectionProps {
  activeFilter: TimelineCategory;
  onChangeFilter: (cat: TimelineCategory) => void;
  filteredMilestones: Milestone[];
  focusedMilestone: Milestone;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onSelectMilestone: (m: Milestone) => void;
  onStepRecord: (delta: number) => void;
}

/**
 * Clean 2D Journey & Credentials Timeline:
 * - Preserves Cinzel serif heading + category filter pills in mandatory sequence
 * - Active spotlight HUD card with bounded Next / Previous milestone navigation
 * - Scannable 2D timeline index allowing direct selection or details modal inspection
 */
export default function JourneyTimelineSection({
  activeFilter,
  onChangeFilter,
  filteredMilestones,
  focusedMilestone,
  activeIndex,
  onSelectIndex,
  onSelectMilestone,
  onStepRecord,
}: JourneyTimelineSectionProps) {
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < filteredMilestones.length - 1;

  return (
    <section
      id="timeline"
      aria-label="Education, Certifications, Hackathons, Leadership & Involvement Timeline"
      className="relative w-full py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 sm:px-8">
        {/* Top Header & Category Filter Pills */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] p-5 shadow-[0_18px_45px_rgba(2,8,24,0.85)] backdrop-blur-xl lg:flex-row lg:items-center">
          <div>
            <h2 className="type-cinzel-title text-[#7DD3FC]">
              JOURNEY &amp; <span className="text-[#F8FAFC]">CREDENTIALS</span>
            </h2>
            <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1]">
              EDUCATION · CERTIFICATIONS · HACKATHONS · LEADERSHIP · INVOLVEMENT
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter timeline milestones"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[#38BDF8]/20 bg-[#040814]/85 p-1"
          >
            {TIMELINE_FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFilter(f.id)}
                  className={`rounded-full px-3 py-1 font-mono text-[9.5px] tracking-[0.06em] sm:text-[10px] ${
                    active
                      ? 'bg-[#38BDF8] font-semibold text-[#040814]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Interactive Spotlight + Scannable Sequence List */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Active Milestone Spotlight Card */}
          <aside className="rounded-3xl border border-[#38BDF8]/30 bg-[rgba(6,13,31,0.92)] p-5 shadow-[0_24px_60px_-14px_rgba(2,8,24,0.95)] backdrop-blur-2xl sm:p-6 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#38BDF8]/20 pb-3">
              <span className="font-mono text-[10px] tracking-[0.08em] text-[#7DD3FC]">
                {focusedMilestone.dateLabel === 'Undated'
                  ? 'UNDATED'
                  : TIMELINE_ARC_MARKERS[focusedMilestone.arcIndex]}{' '}
                {'//'} {focusedMilestone.category}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => onStepRecord(-1)}
                  aria-label="Previous milestone"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-[#040814]/85 text-[#F8FAFC] hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#38BDF8]/25"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => onStepRecord(1)}
                  aria-label="Next milestone"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#38BDF8]/25 bg-[#040814]/85 text-[#F8FAFC] hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#38BDF8]/25"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <h3 className="mt-3 font-sans text-xl font-bold leading-snug tracking-tight text-[#F8FAFC]">
              {focusedMilestone.title}
            </h3>
            <p className="mt-1 font-mono text-xs tracking-[0.04em] text-[#38BDF8]">
              {focusedMilestone.subtitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E2E8F0]">
              {focusedMilestone.summary}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-3 font-mono text-[10.5px] text-[#CBD5E1]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#7DD3FC]" />
                {focusedMilestone.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                {focusedMilestone.locationOrIssuer}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 rounded-2xl border border-[#38BDF8]/18 bg-[#040814]/80 p-3.5">
              {focusedMilestone.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#38BDF8]/20 pt-3">
              <span className="font-mono text-[10px] tracking-[0.06em] text-[#CBD5E1]">
                {activeIndex + 1} / {filteredMilestones.length} VERIFIED RECORDS
              </span>

              <div className="flex items-center gap-1.5">
                {focusedMilestone.certificateUrl && (
                  <a
                    href={focusedMilestone.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#040814] hover:bg-[#BAE6FD]"
                  >
                    <span>Verify Certificate</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onSelectMilestone(focusedMilestone)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#040814]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] text-[#F8FAFC] hover:border-[#7DD3FC]"
                >
                  <Award className="h-3 w-3 text-[#7DD3FC]" />
                  <span>DETAILS</span>
                </button>
              </div>
            </div>
          </aside>

          {/* 2D Ordered Timeline Index */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {filteredMilestones.map((m, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div
                  key={m.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[rgba(12,26,56,0.92)]'
                      : 'border-[#38BDF8]/20 bg-[rgba(6,13,31,0.88)] hover:border-[#38BDF8]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    className="text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9.5px] tracking-[0.08em] text-[#7DD3FC]">
                        {String(idx + 1).padStart(2, '0')} · {m.category}
                      </span>
                      <span className="font-mono text-[10px] text-[#BAE6FD]">
                        {m.dateLabel}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-sans text-sm font-bold text-[#F8FAFC]">
                      {m.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[10.5px] text-[#38BDF8]">
                      {m.subtitle}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {m.summary}
                    </p>
                  </button>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#38BDF8]/15 pt-2.5">
                    <span className="truncate font-mono text-[9.5px] text-[#94A3B8]">
                      {m.locationOrIssuer}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {m.certificateUrl && (
                        <a
                          href={m.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8]/16 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#040814]"
                        >
                          <span>VERIFY</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectIndex(idx);
                          onSelectMilestone(m);
                        }}
                        className="rounded-full border border-[#38BDF8]/25 bg-[#040814]/85 px-2.5 py-0.5 font-mono text-[9.5px] text-[#CBD5E1] hover:border-[#38BDF8] hover:text-[#F8FAFC]"
                      >
                        DETAILS
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
