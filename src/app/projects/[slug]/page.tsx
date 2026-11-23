import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";
import { Badge } from "@/components/ui/Badge";
import { Github } from "@/components/ui/Icons";
import {
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  Target,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = db.getPublishedData();
  const project = data.projects.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study | Anirudh Rishi`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const data = db.getPublishedData();
  const project = data.projects.find((p) => p.slug === slug || p.id === slug);

  if (!project || project.status === "draft" || project.status === "archived") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      <BackgroundGlow />
      <Navbar profile={data.profile} />

      <main className="pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          {/* Hero Banner */}
          <div className="space-y-4 pb-8 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="blue">{project.category}</Badge>
              {project.achievementBadge && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{project.achievementBadge}</span>
                </div>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 font-medium">
              {project.subtitle}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Live Deployment</span>
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Source Code on GitHub</span>
              </a>
            </div>
          </div>

          {/* Stats Bar */}
          {project.stats && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-8">
              {project.stats.map((s, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#090d16] border border-slate-800 text-center sm:text-left"
                >
                  <div className="text-xs text-slate-400 font-mono">{s.label}</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-1">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Deep-Dive Case Study Sections */}
          <div className="space-y-10 mt-10">
            {/* System Overview */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                System Overview & Architecture
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                {project.detailedDescription}
              </p>
            </section>

            {/* Problem Solved */}
            <section className="p-6 rounded-2xl bg-blue-950/20 border border-blue-900/40 space-y-3">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
                <Target className="w-4 h-4" />
                <span>The Problem Solved</span>
              </div>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {project.problemSolved}
              </p>
            </section>

            {/* Tech Stack */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white tracking-tight">
                Technologies & Runtimes
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Key Features */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Key Technical Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Challenges & Technical Decisions */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Engineering Challenges & Technical Decisions
              </h2>
              <div className="space-y-4">
                {project.challengesAndDecisions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-3.5"
                  >
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-300">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white">Challenge: </span>
                        {item.challenge}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-blue-300 pl-4 border-l-2 border-blue-500/60">
                      <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-400" />
                      <div>
                        <span className="font-semibold text-white">
                          Technical Decision:{" "}
                        </span>
                        {item.decision}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-300 pl-4 border-l-2 border-emerald-500/60">
                      <Zap className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-400" />
                      <div>
                        <span className="font-semibold text-white">
                          System Impact:{" "}
                        </span>
                        {item.impact}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Individual Contribution */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Anirudh&apos;s Engineering Contribution
              </h2>
              <div className="space-y-3">
                {project.individualContribution.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-slate-300"
                  >
                    <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer profile={data.profile} />
    </div>
  );
}
