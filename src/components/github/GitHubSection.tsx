"use client";

import React, { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Github } from "../ui/Icons";
import {
  Star,
  GitFork,
  ExternalLink,
  Code2,
  FolderGit2,
  Users,
  Activity,
  Flame,
  Check,
} from "lucide-react";

interface RepoItem {
  name: string;
  html_url: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  homepage?: string;
  updated_at?: string;
}

interface UserProfile {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
}

export function GitHubSection() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [repos, setRepos] = useState<RepoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("Failed to fetch GitHub data");
        const data = await res.json();
        setProfile(data.user);
        setRepos(data.repos || []);
        setIsLive(!data.isFallback);
      } catch (err) {
        console.warn("Could not load github data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
  }, []);

  const languageColors: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    Python: "#3776AB",
    HTML: "#E34F26",
    CSS: "#563D7C",
    C: "#555555",
  };

  return (
    <section id="github" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Open Source & Codebase"
          title="GitHub Activity & Repositories"
          subtitle="Explore genuine public repositories, algorithmic solvers, and full-stack projects directly from GitHub."
        />

        {/* Profile Stats Overview Bar */}
        <div className="max-w-5xl mx-auto mb-10 rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center p-0.5 shadow-lg shadow-blue-600/30">
              {profile?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatar_url}
                  alt={profile.name || "Anirudh Rishi"}
                  className="w-full h-full rounded-2xl object-cover"
                />
              ) : (
                <Github className="w-8 h-8 text-white" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {profile?.name || "Anirudh Rishi"}
                </h3>
                <span className="text-xs font-mono text-cyan-400">
                  @{profile?.login || "AnirudhJha982"}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-md">
                {profile?.bio ||
                  "Computer Science Student | Developer | Open Source Learner | Building Real-World Projects"}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-6 text-center border-t sm:border-t-0 sm:border-l border-slate-800 pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto justify-around sm:justify-start">
            <div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {profile?.public_repos || 10}
              </div>
              <div className="text-xs text-slate-400 font-mono">Public Repos</div>
            </div>

            <div>
              <div className="text-lg sm:text-xl font-bold text-emerald-400">
                {profile?.followers || 5}
              </div>
              <div className="text-xs text-slate-400 font-mono">Followers</div>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Follow Profile</span>
            </a>
          </div>
        </div>

        {/* Public Repos Showcase Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {repos.slice(0, 6).map((repo) => (
            <div
              key={repo.name}
              className="rounded-xl bg-[#090d16] border border-slate-800/90 p-5 flex flex-col justify-between hover:border-slate-700 hover:shadow-lg hover:shadow-blue-950/20 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-blue-400" />
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-white hover:text-blue-400 transition-colors font-mono tracking-tight"
                    >
                      {repo.name}
                    </a>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                    title="View GitHub Repository"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-3">
                  {repo.description || "Open source software project by Anirudh Rishi."}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            languageColors[repo.language] || "#3b82f6",
                        }}
                      />
                      <span>{repo.language}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {repo.stargazers_count !== undefined && (
                    <span className="flex items-center gap-1 hover:text-amber-300">
                      <Star className="w-3 h-3 text-amber-400" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                  )}
                  {repo.forks_count !== undefined && (
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-slate-500" />
                      <span>{repo.forks_count}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Live GitHub Stats Cards from Readme */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-5 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-mono text-slate-400 mb-3 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-blue-400" />
              GitHub Productivity Metrics
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://github-readme-stats-sigma-five.vercel.app/api?username=AnirudhJha982&show_icons=true&theme=github_dark&hide_border=true&include_all_commits=true&count_private=true"
              alt="Anirudh Rishi GitHub Stats"
              className="w-full max-w-md rounded-xl"
              loading="lazy"
            />
          </div>

          <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-5 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-mono text-slate-400 mb-3 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              Commit Streak & Frequency
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://streak-stats.demolab.com?user=AnirudhJha982&theme=github-dark-blue&hide_border=true"
              alt="Anirudh Rishi GitHub Streak"
              className="w-full max-w-md rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

