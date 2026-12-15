'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { MILESTONES, PROJECTS, TECHNOLOGIES } from '@/data/portfolio';
import { invalidateScrollMetrics } from '@/lib/scroll-engine';
import type { Milestone, TechCategory, Technology, TimelineCategory } from '@/types';
import ContactCommandSection from '@/components/sections/ContactCommandSection';
import HeroSection from '@/components/sections/HeroSection';
import JourneyTimelineSection from '@/components/sections/JourneyTimelineSection';
import PortraitSpotlightSection from '@/components/sections/PortraitSpotlightSection';
import ProjectsWallSection from '@/components/sections/ProjectsWallSection';
import TechUniverseSection from '@/components/sections/TechUniverseSection';
import { AudioProvider } from '@/components/ui/AudioController';
import Navbar from '@/components/ui/Navbar';

const RecruiterView = dynamic(() => import('@/components/ui/RecruiterView'));
const TechInspectDrawer = dynamic(() => import('@/components/ui/TechInspectDrawer'), {
  ssr: false,
});
const ProjectDetailModal = dynamic(() => import('@/components/ui/ProjectDetailModal'), {
  ssr: false,
});
const CertificateVerifyModal = dynamic(
  () => import('@/components/ui/CertificateVerifyModal'),
  { ssr: false }
);

export default function PortfolioExperience() {
  const [viewMode, setViewMode] = useState<'standard' | 'recruiter'>('standard');
  const [techFilter, setTechFilter] = useState<'ALL' | TechCategory>('ALL');
  const [inspectingTech, setInspectingTech] = useState<Technology | null>(null);

  // Journey / Timeline state (EDUCATION -> CERTIFICATIONS -> HACKATHONS -> LEADERSHIP -> INVOLVEMENT)
  const [timelineFilter, setTimelineFilter] = useState<TimelineCategory>('ALL');
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);
  const [verifyingMilestone, setVerifyingMilestone] = useState<Milestone | null>(null);

  // Featured Projects state (6 projects)
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [projectDossierOpen, setProjectDossierOpen] = useState(false);

  const filteredMilestones = useMemo(
    () =>
      timelineFilter === 'ALL'
        ? MILESTONES
        : MILESTONES.filter((m) => m.category === timelineFilter),
    [timelineFilter]
  );

  const safeMilestoneIndex = Math.min(
    Math.max(0, activeMilestoneIndex),
    Math.max(0, filteredMilestones.length - 1)
  );
  const focusedMilestone = filteredMilestones[safeMilestoneIndex] ?? MILESTONES[0]!;

  const techPool = useMemo(() => {
    const list =
      techFilter === 'ALL'
        ? TECHNOLOGIES
        : TECHNOLOGIES.filter((t) => t.category === techFilter);
    return list.length > 0 ? list : TECHNOLOGIES;
  }, [techFilter]);

  const inspectingTechIndex = inspectingTech
    ? techPool.findIndex((t) => t.id === inspectingTech.id)
    : -1;

  const selectedProject = PROJECTS[selectedProjectIndex] ?? PROJECTS[0]!;

  const handleStepTech = useCallback(
    (delta: number) => {
      if (!inspectingTech || techPool.length === 0) return;
      const currentIdx = Math.max(0, inspectingTechIndex);
      const nextIdx = Math.min(techPool.length - 1, Math.max(0, currentIdx + delta));
      if (nextIdx === currentIdx) return;
      const next = techPool[nextIdx];
      if (next) setInspectingTech(next);
    },
    [inspectingTech, inspectingTechIndex, techPool]
  );

  const handleChangeTimelineFilter = useCallback((cat: TimelineCategory) => {
    setTimelineFilter(cat);
    setActiveMilestoneIndex(0);
  }, []);

  const handleStepRecord = useCallback(
    (delta: number) => {
      const len = filteredMilestones.length;
      if (len === 0) return;
      const nextIdx = Math.min(len - 1, Math.max(0, safeMilestoneIndex + delta));
      if (nextIdx !== safeMilestoneIndex) {
        setActiveMilestoneIndex(nextIdx);
      }
    },
    [filteredMilestones.length, safeMilestoneIndex]
  );

  const handleFocusProject = useCallback((idx: number, openModal = false) => {
    const normalized = Math.min(PROJECTS.length - 1, Math.max(0, idx));
    setSelectedProjectIndex(normalized);
    if (openModal) {
      setProjectDossierOpen(true);
    }
  }, []);

  const handleStepProject = useCallback(
    (delta: number) => {
      const next = Math.min(PROJECTS.length - 1, Math.max(0, selectedProjectIndex + delta));
      if (next !== selectedProjectIndex) {
        setSelectedProjectIndex(next);
      }
    },
    [selectedProjectIndex]
  );

  const handleToggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      invalidateScrollMetrics();
      return prev === 'standard' ? 'recruiter' : 'standard';
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <AudioProvider>
      <div className="relative min-h-screen bg-[#040814] text-[#F8FAFC]">
        <Navbar viewMode={viewMode} onToggleViewMode={handleToggleViewMode} />

        {viewMode === 'standard' ? (
          <div className="relative">
            <main id="universe-main">
              <HeroSection />
              <PortraitSpotlightSection />
              <TechUniverseSection
                categoryFilter={techFilter}
                onChangeFilter={setTechFilter}
                selectedTech={inspectingTech}
                onSelectTech={setInspectingTech}
              />
              <JourneyTimelineSection
                activeFilter={timelineFilter}
                onChangeFilter={handleChangeTimelineFilter}
                filteredMilestones={filteredMilestones}
                focusedMilestone={focusedMilestone}
                activeIndex={safeMilestoneIndex}
                onSelectIndex={setActiveMilestoneIndex}
                onSelectMilestone={setVerifyingMilestone}
                onStepRecord={handleStepRecord}
              />
              <ProjectsWallSection
                selectedIndex={selectedProjectIndex}
                selectedProject={selectedProject}
                onSelectIndex={(idx) => handleFocusProject(idx, false)}
                onOpenModal={() => setProjectDossierOpen(true)}
                onInspectProject={(idx) => handleFocusProject(idx, true)}
              />
            </main>

            <ContactCommandSection />
          </div>
        ) : (
          <RecruiterView
            onSwitchTo3D={handleToggleViewMode}
            onSelectProject={(idx) => handleFocusProject(idx, true)}
            onSelectTech={setInspectingTech}
            onSelectMilestone={setVerifyingMilestone}
          />
        )}

        {inspectingTech && (
          <TechInspectDrawer
            tech={inspectingTech}
            canPrev={inspectingTechIndex > 0}
            canNext={inspectingTechIndex >= 0 && inspectingTechIndex < techPool.length - 1}
            onClose={() => setInspectingTech(null)}
            onStep={handleStepTech}
          />
        )}

        {projectDossierOpen && (
          <ProjectDetailModal
            project={selectedProject}
            totalCount={PROJECTS.length}
            canPrev={selectedProjectIndex > 0}
            canNext={selectedProjectIndex < PROJECTS.length - 1}
            onClose={() => setProjectDossierOpen(false)}
            onStep={handleStepProject}
          />
        )}

        {verifyingMilestone && (
          <CertificateVerifyModal
            milestone={verifyingMilestone}
            onClose={() => setVerifyingMilestone(null)}
          />
        )}
      </div>
    </AudioProvider>
  );
}
