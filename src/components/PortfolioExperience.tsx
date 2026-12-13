'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CHAMBER_Y,
  CONTACT_INFO,
  MILESTONES,
  PROJECTS,
  TECHNOLOGIES,
  TIMELINE_ARC_MARKERS,
} from '@/data/portfolio';
import { useDeviceProfile } from '@/hooks/useDeviceProfile';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import {
  computeChamberCameraY,
  INITIAL_SCENE_PROGRESS,
  invalidateScrollMetrics,
} from '@/lib/scroll-engine';
import type {
  Milestone,
  SceneProgress,
  TechCategory,
  Technology,
  TimelineCategory,
} from '@/types';
import ContactCommandSection from '@/components/sections/ContactCommandSection';
import HeroSection from '@/components/sections/HeroSection';
import JourneyTimelineSection from '@/components/sections/JourneyTimelineSection';
import PortraitSpotlightSection from '@/components/sections/PortraitSpotlightSection';
import ProjectsWallSection from '@/components/sections/ProjectsWallSection';
import TechUniverseSection from '@/components/sections/TechUniverseSection';
import { AudioProvider } from '@/components/ui/AudioController';
import Navbar from '@/components/ui/Navbar';
import ScrollAwakeningOverlay, {
  type ScrollAwakeningHandle,
} from '@/components/ui/ScrollAwakeningOverlay';

// Lazy-load 3D WebGL runtime + off-screen chambers, Recruiter view, custom cursor & modals
const SceneCanvas = dynamic(() => import('@/components/canvas/SceneCanvas'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.22),#040814_72%)]"
    />
  ),
});
const HeroFlyThroughScene = dynamic(
  () => import('@/components/canvas/HeroFlyThroughScene'),
  { ssr: false }
);
const TechUniverseScene = dynamic(
  () => import('@/components/canvas/TechUniverseScene'),
  { ssr: false }
);
const GoldenClockScene = dynamic(
  () => import('@/components/canvas/GoldenClockScene'),
  { ssr: false }
);
const CinemaWallScene = dynamic(
  () => import('@/components/canvas/CinemaWallScene'),
  { ssr: false }
);
const PortraitSpotlightScene = dynamic(
  () => import('@/components/canvas/PortraitSpotlightScene'),
  { ssr: false }
);
const ContactCommandScene = dynamic(
  () => import('@/components/canvas/ContactCommandScene'),
  { ssr: false }
);
const RecruiterView = dynamic(() => import('@/components/ui/RecruiterView'));
const MagneticCursor = dynamic(() => import('@/components/ui/MagneticCursor'), {
  ssr: false,
});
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

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioExperience() {
  const profile = useDeviceProfile();
  useSmoothScroll(!profile.prefersReducedMotion && !profile.isTouch);

  const rootRef = useRef<HTMLDivElement>(null);
  const awakeningRef = useRef<ScrollAwakeningHandle>(null);
  const sceneProgressRef = useRef<SceneProgress>({ ...INITIAL_SCENE_PROGRESS });
  const prevTimelineEpochRef = useRef(0);
  const epochOverrideRef = useRef<{ active: boolean; atProgress: number }>({
    active: false,
    atProgress: 0,
  });
  const prevProjectIdxRef = useRef(0);
  const projectOverrideRef = useRef<{ active: boolean; atProgress: number }>({
    active: false,
    atProgress: 0,
  });

  const [viewMode, setViewMode] = useState<'3d' | 'recruiter'>('3d');
  const [mountedChambers, setMountedChambers] = useState({
    universe: false,
    timeline: false,
    projects: false,
    about: false,
    contact: false,
  });
  const mountedChambersRef = useRef(mountedChambers);
  const [techFilter, setTechFilter] = useState<'ALL' | TechCategory>('ALL');
  const [hoveredTech, setHoveredTech] = useState<Technology | null>(null);
  const [inspectingTech, setInspectingTech] = useState<Technology | null>(null);

  // Timeline state (Education, Certifications, Leadership & Involvement across 6 epochs)
  const [timelineFilter, setTimelineFilter] = useState<TimelineCategory>('ALL');
  const [selectedArcIndex, setSelectedArcIndex] = useState<number | null>(null);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);
  const [verifyingMilestone, setVerifyingMilestone] = useState<Milestone | null>(null);

  // Projects Cinema Gallery state (7 featured exhibits)
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [projectDossierOpen, setProjectDossierOpen] = useState(false);

  const filteredMilestones = useMemo(
    () =>
      timelineFilter === 'ALL'
        ? MILESTONES
        : MILESTONES.filter((m) => m.category === timelineFilter),
    [timelineFilter]
  );
  const filteredMilestonesRef = useRef(filteredMilestones);
  useEffect(() => {
    filteredMilestonesRef.current = filteredMilestones;
  }, [filteredMilestones]);

  const safeMilestoneIndex = Math.min(
    Math.max(0, activeMilestoneIndex),
    Math.max(0, filteredMilestones.length - 1)
  );
  const focusedMilestone =
    filteredMilestones[safeMilestoneIndex] ?? MILESTONES[0]!;
  const effectiveEpoch = selectedArcIndex ?? focusedMilestone.arcIndex;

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

  // Unified GSAP ScrollTrigger + cached scroll coordinate engine (zero forced layout during scroll)
  useEffect(() => {
    if (viewMode !== '3d') return;
    invalidateScrollMetrics();
    let lastScrollY = -1;

    const ctx = gsap.context(() => {
      const sync = (force = false) => {
        const currentY = window.scrollY;
        if (!force && currentY === lastScrollY) return;
        lastScrollY = currentY;
        const vh = Math.max(1, window.innerHeight);
        const { activeCameraY, progress } = computeChamberCameraY(currentY, vh);
        sceneProgressRef.current = { ...progress, activeCameraY };
        awakeningRef.current?.updateProgress(progress.overall);

        // Proximity-gated mounting of off-screen chambers (46-unit pre-roll lead + Hero scroll threshold)
        const cur = mountedChambersRef.current;
        const needUniv =
          !cur.universe &&
          (progress.hero > 0.12 || Math.abs(activeCameraY - CHAMBER_Y.universe) < 46);
        const needTime = !cur.timeline && Math.abs(activeCameraY - CHAMBER_Y.timeline) < 46;
        const needProj = !cur.projects && Math.abs(activeCameraY - CHAMBER_Y.projects) < 46;
        const needAbt = !cur.about && Math.abs(activeCameraY - CHAMBER_Y.manifesto) < 46;
        const needCont = !cur.contact && Math.abs(activeCameraY - CHAMBER_Y.contact) < 46;
        if (needUniv || needTime || needProj || needAbt || needCont) {
          const next = {
            universe: cur.universe || needUniv,
            timeline: cur.timeline || needTime,
            projects: cur.projects || needProj,
            about: cur.about || needAbt,
            contact: cur.contact || needCont,
          };
          mountedChambersRef.current = next;
          setMountedChambers(next);
        }

        if (
          epochOverrideRef.current.active &&
          Math.abs(progress.timeline - epochOverrideRef.current.atProgress) > 0.14
        ) {
          epochOverrideRef.current.active = false;
          setSelectedArcIndex(null);
        }

        const nextEpoch = Math.min(
          TIMELINE_ARC_MARKERS.length - 1,
          Math.max(0, Math.round(progress.timeline * (TIMELINE_ARC_MARKERS.length - 1)))
        );
        if (prevTimelineEpochRef.current !== nextEpoch) {
          prevTimelineEpochRef.current = nextEpoch;
          if (!epochOverrideRef.current.active) {
            const matchIdx = filteredMilestonesRef.current.findIndex(
              (m) => m.arcIndex === nextEpoch
            );
            if (matchIdx >= 0) {
              setActiveMilestoneIndex(matchIdx);
            }
          }
        }

        if (
          projectOverrideRef.current.active &&
          Math.abs(progress.projects - projectOverrideRef.current.atProgress) > 0.14
        ) {
          projectOverrideRef.current.active = false;
        }

        if (!projectOverrideRef.current.active) {
          const nextProj = Math.min(
            PROJECTS.length - 1,
            Math.max(0, Math.round(progress.projects * (PROJECTS.length - 1)))
          );
          if (prevProjectIdxRef.current !== nextProj) {
            prevProjectIdxRef.current = nextProj;
            setSelectedProjectIndex(nextProj);
          }
        }
      };

      const onScroll = () => sync(false);
      const onResize = () => {
        invalidateScrollMetrics();
        sync(true);
      };

      sync(true);
      const refreshId = window.requestAnimationFrame(() => {
        invalidateScrollMetrics();
        ScrollTrigger.refresh();
      });
      const trigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: onScroll,
      });

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      return () => {
        window.cancelAnimationFrame(refreshId);
        trigger.kill();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      };
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [viewMode]);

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
    const nextList =
      cat === 'ALL' ? MILESTONES : MILESTONES.filter((m) => m.category === cat);
    epochOverrideRef.current = {
      active: cat !== 'ALL',
      atProgress: sceneProgressRef.current.timeline,
    };
    setTimelineFilter(cat);
    setActiveMilestoneIndex(0);
    setSelectedArcIndex(cat === 'ALL' ? null : (nextList[0]?.arcIndex ?? null));
  }, []);

  const handleSelectEpoch = useCallback(
    (arcIndex: number | null) => {
      if (arcIndex === null) {
        epochOverrideRef.current.active = false;
        setSelectedArcIndex(null);
        return;
      }
      epochOverrideRef.current = {
        active: true,
        atProgress: sceneProgressRef.current.timeline,
      };
      setSelectedArcIndex(arcIndex);
      const matchIdx = filteredMilestones.findIndex((m) => m.arcIndex === arcIndex);
      if (matchIdx >= 0) {
        setActiveMilestoneIndex(matchIdx);
      }
    },
    [filteredMilestones]
  );

  const handleStepRecord = useCallback(
    (delta: number) => {
      const len = filteredMilestones.length;
      if (len === 0) return;
      const nextIdx = Math.min(len - 1, Math.max(0, safeMilestoneIndex + delta));
      if (nextIdx === safeMilestoneIndex) return;
      const nextMilestone = filteredMilestones[nextIdx];
      epochOverrideRef.current = {
        active: true,
        atProgress: sceneProgressRef.current.timeline,
      };
      setActiveMilestoneIndex(nextIdx);
      if (nextMilestone) {
        setSelectedArcIndex(nextMilestone.arcIndex);
      }
    },
    [filteredMilestones, safeMilestoneIndex]
  );

  const handleFocusProject = useCallback((idx: number, openModal = false) => {
    const normalized = Math.min(PROJECTS.length - 1, Math.max(0, idx));
    projectOverrideRef.current = {
      active: true,
      atProgress: sceneProgressRef.current.projects,
    };
    prevProjectIdxRef.current = normalized;
    setSelectedProjectIndex(normalized);
    if (openModal) {
      setProjectDossierOpen(true);
    }
  }, []);

  const handleStepProject = useCallback(
    (delta: number) => {
      const next = Math.min(
        PROJECTS.length - 1,
        Math.max(0, selectedProjectIndex + delta)
      );
      if (next === selectedProjectIndex) return;
      projectOverrideRef.current = {
        active: true,
        atProgress: sceneProgressRef.current.projects,
      };
      prevProjectIdxRef.current = next;
      setSelectedProjectIndex(next);
    },
    [selectedProjectIndex]
  );

  const handleContactChannel = useCallback(
    (id: 'github' | 'linkedin' | 'phone' | 'email') => {
      if (id === 'github') {
        window.open(CONTACT_INFO.githubUrl, '_blank', 'noopener,noreferrer');
      } else if (id === 'linkedin') {
        window.open(CONTACT_INFO.linkedinUrl, '_blank', 'noopener,noreferrer');
      } else if (id === 'phone') {
        window.location.href = CONTACT_INFO.telHref;
      } else if (id === 'email') {
        window.location.href = CONTACT_INFO.mailtoHref;
      }
    },
    []
  );

  const handleToggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      const next = prev === '3d' ? 'recruiter' : '3d';
      if (next === '3d') {
        const reset = {
          universe: false,
          timeline: false,
          projects: false,
          about: false,
          contact: false,
        };
        mountedChambersRef.current = reset;
        setMountedChambers(reset);
        invalidateScrollMetrics();
      }
      return next;
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <AudioProvider>
      <div ref={rootRef} className="relative min-h-screen bg-[#040814] text-[#F8FAFC]">
        <div
          aria-hidden="true"
          className="film-grain-overlay fixed inset-0 z-[60] opacity-60"
        />

        {viewMode === '3d' && <ScrollAwakeningOverlay ref={awakeningRef} />}

        {profile.enableCustomCursor && <MagneticCursor />}
        <Navbar viewMode={viewMode} onToggleViewMode={handleToggleViewMode} />

        {viewMode === '3d' ? (
          <>
            {/* Unified Fixed Full-Screen 3D WebGL Chronosphere */}
            <SceneCanvas
              sceneProgressRef={sceneProgressRef}
              selectedProjectIndex={selectedProjectIndex}
            >
              <HeroFlyThroughScene sceneProgressRef={sceneProgressRef} />

              {mountedChambers.universe && (
                <TechUniverseScene
                  sceneProgressRef={sceneProgressRef}
                  categoryFilter={techFilter}
                  selectedTechId={inspectingTech?.id ?? null}
                  onHoverTech={setHoveredTech}
                  onSelectTech={setInspectingTech}
                />
              )}

              {mountedChambers.timeline && (
                <GoldenClockScene
                  sceneProgressRef={sceneProgressRef}
                  milestones={MILESTONES}
                  allFilteredMilestones={filteredMilestones}
                  selectedArcIndex={selectedArcIndex}
                  focusedEpochIndex={effectiveEpoch}
                  selectedMilestoneId={focusedMilestone.id}
                  onSelectEpoch={(idx) => handleSelectEpoch(idx)}
                  onSelectMilestone={setVerifyingMilestone}
                />
              )}

              {mountedChambers.projects && (
                <CinemaWallScene
                  sceneProgressRef={sceneProgressRef}
                  selectedIndex={selectedProjectIndex}
                  onSelectProject={(idx) => handleFocusProject(idx, true)}
                />
              )}

              {mountedChambers.about && (
                <PortraitSpotlightScene sceneProgressRef={sceneProgressRef} />
              )}

              {mountedChambers.contact && (
                <ContactCommandScene
                  sceneProgressRef={sceneProgressRef}
                  onSelectChannel={handleContactChannel}
                />
              )}
            </SceneCanvas>

            {/* Scrollable Spatial Section Overlays */}
            <main id="universe-main" className="pointer-events-none relative z-20">
              <HeroSection />

              <TechUniverseSection
                categoryFilter={techFilter}
                onChangeFilter={setTechFilter}
                hoveredTech={hoveredTech}
                selectedTech={inspectingTech}
                onSelectTech={setInspectingTech}
              />

              <JourneyTimelineSection
                activeFilter={timelineFilter}
                onChangeFilter={handleChangeTimelineFilter}
                filteredMilestones={filteredMilestones}
                focusedMilestone={focusedMilestone}
                activeIndex={safeMilestoneIndex}
                effectiveEpoch={effectiveEpoch}
                selectedArcIndex={selectedArcIndex}
                onSelectEpoch={handleSelectEpoch}
                onSelectMilestone={setVerifyingMilestone}
                onStepRecord={handleStepRecord}
              />

              <ProjectsWallSection
                selectedIndex={selectedProjectIndex}
                selectedProject={selectedProject}
                onSelectIndex={(idx) => handleFocusProject(idx, false)}
                onOpenModal={() => setProjectDossierOpen(true)}
              />

              <PortraitSpotlightSection />
            </main>

            <ContactCommandSection />
          </>
        ) : (
          <RecruiterView
            onSwitchTo3D={handleToggleViewMode}
            onSelectProject={(idx) => handleFocusProject(idx, true)}
            onSelectTech={setInspectingTech}
            onSelectMilestone={setVerifyingMilestone}
          />
        )}

        {/* Accessible Drawers & Modals (mounted cleanly on demand) */}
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
