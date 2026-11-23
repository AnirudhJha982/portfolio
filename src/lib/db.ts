import fs from "fs";
import path from "path";
import crypto from "crypto";
import { personalInfo, aboutContent, technicalSkills, experienceTimeline, achievements, educationList, engineeringJourney } from "@/data/portfolioData";
import { featuredProjects, Project } from "@/data/projectsData";

export interface PersonalProfile {
  name: string;
  role: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  bio: string;
  fullBio: string;
  profileImage?: string;
  careerObjective: string;
}

export interface HeroContent {
  headlineLine1: string;
  headlineLine2: string;
  subheadline: string;
  availabilityBadge: string;
  showAvailability: boolean;
  ctaResumeText: string;
  ctaContactText: string;
  showTerminalVisual: boolean;
  backgroundStyle: "glow-mesh" | "particles" | "minimal-grid";
}

export interface AboutContentData {
  narrative: string[];
  highlights: {
    id: string;
    title: string;
    description: string;
    icon: string;
    badge: string;
  }[];
}

export interface SkillCategoryItem {
  name: string;
  icon?: string;
  level?: string;
  visible?: boolean;
}

export interface SkillCategoryData {
  id: string;
  title: string;
  description: string;
  skills: SkillCategoryItem[];
  order: number;
}

export interface ExperienceItemData {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: "Technical Society" | "Volunteer Initiative" | "Hackathon Team";
  description: string;
  highlights: string[];
  skills: string[];
  externalLink?: string;
  current?: boolean;
}

export interface AchievementItemData {
  id: string;
  title: string;
  category: "Hackathon" | "Competition" | "Certification" | "Technical";
  organization: string;
  year: string;
  description: string;
  badgeText: string;
  verified: boolean;
  link?: string;
}

export interface EducationItemData {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  duration: string;
  location: string;
  status: string;
  details: string[];
}

export interface AppearanceSettings {
  theme: "dark" | "light" | "system";
  accentPrimary: string; // e.g. #3b82f6
  accentSecondary: string; // e.g. #8b5cf6
  accentCyan: string; // e.g. #06b6d4
  fontFamily: "Geist" | "Inter" | "System";
  borderRadius: "sm" | "md" | "lg" | "xl";
  backgroundStyle: "gradient-mesh" | "deep-space" | "pure-black";
  enableGlowEffects: boolean;
  sectionVisibility: {
    hero: boolean;
    about: boolean;
    skills: boolean;
    projects: boolean;
    experience: boolean;
    achievements: boolean;
    education: boolean;
    journey: boolean;
    github: boolean;
    contact: boolean;
  };
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage: string;
  twitterHandle: string;
}

export interface ResumeMeta {
  fileName: string;
  fileUrl: string;
  fileSize: string;
  lastUpdated: string;
  fileData?: string; // base64 if uploaded locally
}

export interface PortfolioData {
  profile: PersonalProfile;
  hero: HeroContent;
  about: AboutContentData;
  skills: SkillCategoryData[];
  projects: (Project & { slug: string; status: "published" | "draft" | "archived"; order: number })[];
  experience: ExperienceItemData[];
  achievements: AchievementItemData[];
  education: EducationItemData[];
  journey: typeof engineeringJourney;
  appearance: AppearanceSettings;
  seo: SeoSettings;
  resume: ResumeMeta;
  meta: {
    lastPublishedAt: string;
    lastSavedAt: string;
    version: number;
    isPublic: boolean;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  createdAt: string;
  ip?: string;
}

export interface AdminUser {
  username: string;
  passwordHash: string;
  salt: string;
  updatedAt: string;
}

interface DatabaseSchema {
  admin: AdminUser;
  draft: PortfolioData;
  published: PortfolioData;
  messages: ContactMessage[];
}

const DB_PATH = path.join(process.cwd(), "data", "portfolio-db.json");

function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
}

function generateInitialData(): PortfolioData {
  return {
    profile: {
      name: personalInfo.name,
      role: personalInfo.role,
      title: personalInfo.title,
      location: personalInfo.location,
      phone: personalInfo.phone,
      email: personalInfo.email,
      linkedin: personalInfo.linkedin,
      github: personalInfo.github,
      bio: personalInfo.bio,
      fullBio: aboutContent.narrative.join("\n\n"),
      careerObjective: personalInfo.careerObjective,
    },
    hero: {
      headlineLine1: personalInfo.heroHeadline.line1,
      headlineLine2: personalInfo.heroHeadline.line2,
      subheadline: personalInfo.heroSubheadline,
      availabilityBadge: "Open for SDE / Web Dev Internships",
      showAvailability: true,
      ctaResumeText: "Download Resume",
      ctaContactText: "Contact Me",
      showTerminalVisual: true,
      backgroundStyle: "glow-mesh",
    },
    about: {
      narrative: aboutContent.narrative,
      highlights: aboutContent.highlights,
    },
    skills: technicalSkills.map((cat, idx) => ({
      id: `cat-${idx + 1}`,
      title: cat.title,
      description: cat.description,
      skills: cat.skills.map((s) => ({ name: s.name, icon: s.icon, visible: true })),
      order: idx + 1,
    })),
    projects: featuredProjects.map((p, idx) => ({
      ...p,
      slug: p.id,
      status: "published",
      order: idx + 1,
    })),
    experience: experienceTimeline.map((e, idx) => ({
      id: `exp-${idx + 1}`,
      organization: e.organization,
      role: e.role,
      period: e.period,
      type: e.type,
      description: e.description,
      highlights: e.highlights,
      skills: e.skills,
      current: e.period.includes("Present"),
    })),
    achievements: achievements.map((a) => ({
      id: a.id,
      title: a.title,
      category: a.category,
      organization: a.organization,
      year: a.year,
      description: a.description,
      badgeText: a.badgeText,
      verified: a.verified,
      link: a.link,
    })),
    education: educationList.map((ed, idx) => ({
      id: `edu-${idx + 1}`,
      institution: ed.institution,
      degree: ed.degree,
      duration: ed.duration,
      location: ed.location,
      status: ed.status || "Graduated",
      details: ed.details,
    })),
    journey: engineeringJourney,
    appearance: {
      theme: "dark",
      accentPrimary: "#3b82f6",
      accentSecondary: "#8b5cf6",
      accentCyan: "#06b6d4",
      fontFamily: "Geist",
      borderRadius: "lg",
      backgroundStyle: "gradient-mesh",
      enableGlowEffects: true,
      sectionVisibility: {
        hero: true,
        about: true,
        skills: true,
        projects: true,
        experience: true,
        achievements: true,
        education: true,
        journey: true,
        github: true,
        contact: true,
      },
    },
    seo: {
      metaTitle: "Anirudh Rishi — Full-Stack Web Developer & SDE Intern Candidate",
      metaDescription:
        "Official developer portfolio of Anirudh Rishi, a Computer Science undergraduate at Haldia Institute of Technology. Experienced in React, Next.js, TypeScript, Python, MongoDB, and Google OR-Tools constraint optimization.",
      keywords: [
        "Anirudh Rishi",
        "Full-Stack Developer",
        "Software Development Engineer Intern",
        "Haldia Institute of Technology",
        "Next.js Developer",
        "TypeScript",
        "React",
        "Python",
        "MongoDB",
        "CampusOS AI",
        "Smart India Hackathon",
      ],
      canonicalUrl: "https://anirudhrishi.dev",
      ogImage: "https://avatars.githubusercontent.com/u/237312500?v=4",
      twitterHandle: "@AnirudhRishi",
    },
    resume: {
      fileName: "Anirudh_Rishi_Resume.pdf",
      fileUrl: "/resume.pdf",
      fileSize: "148 KB",
      lastUpdated: new Date().toISOString().split("T")[0],
    },
    meta: {
      lastPublishedAt: new Date().toISOString(),
      lastSavedAt: new Date().toISOString(),
      version: 1,
      isPublic: true,
    },
  };
}

class Database {
  private data: DatabaseSchema;
  private initialized: boolean = false;

  constructor() {
    this.ensureDir();
    this.data = this.load();
  }

  private ensureDir() {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private load(): DatabaseSchema {
    if (fs.existsSync(DB_PATH)) {
      try {
        const raw = fs.readFileSync(DB_PATH, "utf-8");
        return JSON.parse(raw);
      } catch (err) {
        console.error("Failed to parse DB file, re-initializing:", err);
      }
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const defaultPass = "admin123";
    const initial = generateInitialData();

    const initialDb: DatabaseSchema = {
      admin: {
        username: "admin",
        salt,
        passwordHash: hashPassword(defaultPass, salt),
        updatedAt: new Date().toISOString(),
      },
      draft: JSON.parse(JSON.stringify(initial)),
      published: JSON.parse(JSON.stringify(initial)),
      messages: [
        {
          id: "msg-welcome-1",
          name: "Recruitment Team",
          email: "talent@techcorp.io",
          subject: "SDE Intern Assessment & Interview",
          message:
            "Hi Anirudh, we were thoroughly impressed by your work on CampusOS AI and the 23-locale Kisan Portal. We would love to discuss an internship role with our core engineering team.",
          status: "unread",
          createdAt: new Date().toISOString(),
        },
      ],
    };

    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), "utf-8");
    return initialDb;
  }

  private save() {
    this.ensureDir();
    fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), "utf-8");
  }

  // --- Published View (Used by Public routes) ---
  public getPublishedData(): PortfolioData {
    return this.data.published;
  }

  // --- Draft View (Used by Admin Editor) ---
  public getDraftData(): PortfolioData {
    return this.data.draft;
  }

  public updateDraftData(updater: (draft: PortfolioData) => void): PortfolioData {
    updater(this.data.draft);
    this.data.draft.meta.lastSavedAt = new Date().toISOString();
    this.save();
    return this.data.draft;
  }

  public publishChanges(): PortfolioData {
    this.data.draft.meta.lastPublishedAt = new Date().toISOString();
    this.data.draft.meta.version = (this.data.draft.meta.version || 1) + 1;
    this.data.published = JSON.parse(JSON.stringify(this.data.draft));
    this.save();
    return this.data.published;
  }

  public discardDraftChanges(): PortfolioData {
    this.data.draft = JSON.parse(JSON.stringify(this.data.published));
    this.save();
    return this.data.draft;
  }

  // --- Messages Management ---
  public getMessages(): ContactMessage[] {
    return this.data.messages || [];
  }

  public addMessage(name: string, email: string, subject: string, message: string, ip?: string): ContactMessage {
    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      subject: subject || "General Inquiry",
      message,
      status: "unread",
      createdAt: new Date().toISOString(),
      ip,
    };
    if (!this.data.messages) this.data.messages = [];
    this.data.messages.unshift(newMsg);
    this.save();
    return newMsg;
  }

  public updateMessageStatus(id: string, status: "unread" | "read" | "archived"): boolean {
    const msg = this.data.messages.find((m) => m.id === id);
    if (!msg) return false;
    msg.status = status;
    this.save();
    return true;
  }

  public deleteMessage(id: string): boolean {
    const idx = this.data.messages.findIndex((m) => m.id === id);
    if (idx === -1) return false;
    this.data.messages.splice(idx, 1);
    this.save();
    return true;
  }

  // --- Admin Auth ---
  public verifyAdminPassword(password: string): boolean {
    const hash = hashPassword(password, this.data.admin.salt);
    return hash === this.data.admin.passwordHash;
  }

  public updateAdminCredentials(username: string, newPassword?: string): void {
    if (username) this.data.admin.username = username;
    if (newPassword) {
      const salt = crypto.randomBytes(16).toString("hex");
      this.data.admin.salt = salt;
      this.data.admin.passwordHash = hashPassword(newPassword, salt);
    }
    this.data.admin.updatedAt = new Date().toISOString();
    this.save();
  }

  public getAdminInfo() {
    return {
      username: this.data.admin.username,
      updatedAt: this.data.admin.updatedAt,
    };
  }

  public resetToDefault(): PortfolioData {
    const initial = generateInitialData();
    this.data.draft = JSON.parse(JSON.stringify(initial));
    this.data.published = JSON.parse(JSON.stringify(initial));
    this.save();
    return this.data.published;
  }
}

// Global singleton instance
const globalForDb = global as unknown as { dbInstance?: Database };
export const db = globalForDb.dbInstance || new Database();
if (process.env.NODE_ENV !== "production") globalForDb.dbInstance = db;

