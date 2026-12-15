export type DeviceTier = 'desktop' | 'tablet' | 'mobile';
export type PerformanceTier = 'high' | 'medium' | 'low';

export type TechCategory =
  | 'PROGRAMMING LANGUAGES'
  | 'FRONTEND'
  | 'BACKEND'
  | 'DATABASES'
  | 'TOOLS & PLATFORMS'
  | 'CORE CONCEPTS';

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  logoPath: string;
  brandColor: string;
  glowColor: string;
  /** True when the source SVG uses dark/black fills or strokes that need light treatment on dark obsidian glass. */
  needsLightTreatment?: boolean;
  description: string;
  technicalContext: string;
  verifiedProjects: string[];
  orbitLayer: 0 | 1 | 2;
  orbitAngle: number;
}

export type TimelineCategory =
  | 'ALL'
  | 'EDUCATION'
  | 'CERTIFICATIONS'
  | 'HACKATHONS'
  | 'LEADERSHIP'
  | 'INVOLVEMENT';

export interface Certificate {
  id: string;
  label: string;
  url: string;
  verificationId?: string;
  issuer: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  degree: string;
  locationOrScore: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  meta?: string;
  recipient?: string;
  event?: string;
  achievement?: string;
  verificationUrl?: string;
}

export interface InvolvementItem {
  id: string;
  organization: string;
  role: string;
  categoryLabel?: string;
  location?: string;
  bullets: string[];
}

export interface Milestone {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<TimelineCategory, 'ALL'>;
  dateLabel: string;
  /** Index into TIMELINE_ARC_MARKERS (0..5) for clock sweep synchronization. */
  arcIndex: number;
  locationOrIssuer: string;
  summary: string;
  highlights: string[];
  verificationId?: string;
  certificateUrl?: string;
  certificateLabel?: string;
}

export interface Project {
  id: string;
  indexLabel: string;
  title: string;
  category?: string;
  attribution?: string;
  tagline: string;
  description: string;
  status: string;
  isMaintained: boolean;
  stack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
  previewKind:
    | 'vetogrid'
    | 'mandi-marg'
    | 'journix'
    | 'railway-info'
    | 'ipl-ai-akinator'
    | 'calculator'
    | 'access-route';
  highlights?: string[];
}

export interface ContactItem {
  id: 'phone' | 'email' | 'github' | 'linkedin';
  label: string;
  value: string;
  displayValue: string;
  href: string;
  copyValue?: string;
  external?: boolean;
  logoPath?: string;
  accentColor: string;
}

export interface NavSection {
  id: 'hero' | 'universe' | 'timeline' | 'projects' | 'about' | 'contact';
  number: string;
  label: string;
}

export interface SceneProgress {
  hero: number;
  universe: number;
  timeline: number;
  projects: number;
  manifesto: number;
  contact: number;
  overall: number;
  activeCameraY: number;
}

export interface DeviceProfile {
  tier: DeviceTier;
  performanceTier: PerformanceTier;
  width: number;
  height: number;
  dpr: [number, number];
  isTouch: boolean;
  prefersReducedMotion: boolean;
  particleMultiplier: number;
  reflectorResolution: number;
  reflectorBlur: [number, number];
  multisampling: number;
  enableReflector: boolean;
  enablePostprocessing: boolean;
  enableCustomCursor: boolean;
  maxOrbitCount: number;
}
