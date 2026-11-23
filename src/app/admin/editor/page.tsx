"use client";

import React, { useState, useEffect } from "react";
import { PortfolioData } from "@/lib/db";
import {
  Monitor,
  Tablet,
  Smartphone,
  Save,
  Upload,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Palette,
  Eye,
  Type,
  Layers,
  ChevronDown,
  User,
} from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Experience } from "@/components/experience/Experience";
import { Achievements } from "@/components/experience/Achievements";
import { Education } from "@/components/experience/Education";
import { DeveloperJourney } from "@/components/journey/DeveloperJourney";
import { GitHubSection } from "@/components/github/GitHubSection";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/hero/BackgroundGlow";

export default function VisualEditorPage() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Viewport framing: 'desktop' (100%), 'tablet' (768px), 'mobile' (375px)
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"hero" | "profile" | "appearance" | "visibility">("hero");

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((draft) => {
        if (draft) setData(draft);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSaveDraft = async () => {
    if (!data) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to save draft.");
      setFeedback({ type: "success", message: "Draft saved successfully!" });
      setTimeout(() => setFeedback(null), 3000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    setFeedback(null);
    try {
      // Save current draft first
      await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // Then publish
      const res = await fetch("/api/cms/publish", { method: "POST" });
      if (!res.ok) throw new Error("Failed to publish.");
      setFeedback({ type: "success", message: "Portfolio published live to production!" });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setPublishing(false);
    }
  };

  const handleDiscard = async () => {
    if (!confirm("Discard all draft edits and revert to published version?")) return;
    setLoading(true);
    try {
      const res = await fetch("/api/cms/publish?action=discard", { method: "POST" });
      const resData = await res.json();
      if (resData.draft) {
        setData(resData.draft);
        setFeedback({ type: "success", message: "Draft discarded. Restored published state." });
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return <div className="text-xs font-mono text-slate-400 p-8">Initializing Live Visual Editor...</div>;
  }

  const { profile, hero, about, skills, projects, experience, achievements, appearance } = data;
  const visibility = appearance?.sectionVisibility || {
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
  };

  const viewportWidthClass = {
    desktop: "w-full",
    tablet: "w-[768px] mx-auto border-x border-slate-700 shadow-2xl",
    mobile: "w-[380px] mx-auto border-x border-slate-700 shadow-2xl",
  }[viewport];

  return (
    <div className="-m-4 sm:-m-6 lg:-m-8 flex flex-col h-[calc(100vh-4rem)] overflow-hidden bg-[#04060b]">
      {/* Editor Top Bar */}
      <div className="h-14 bg-[#090d16] border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-xs sm:text-sm flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Live Visual Editor</span>
          </span>
          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
            · Real-time Interactive Split View
          </span>
        </div>

        {/* Device Viewport Selector */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
          <button
            onClick={() => setViewport("desktop")}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewport === "desktop" ? "bg-blue-600 text-white font-semibold" : "text-slate-400 hover:text-white"
            }`}
            title="Desktop 100%"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Desktop</span>
          </button>
          <button
            onClick={() => setViewport("tablet")}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewport === "tablet" ? "bg-blue-600 text-white font-semibold" : "text-slate-400 hover:text-white"
            }`}
            title="Tablet 768px"
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Tablet</span>
          </button>
          <button
            onClick={() => setViewport("mobile")}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewport === "mobile" ? "bg-blue-600 text-white font-semibold" : "text-slate-400 hover:text-white"
            }`}
            title="Mobile 375px"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Mobile</span>
          </button>
        </div>

        {/* Save / Discard / Publish Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDiscard}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white text-xs border border-slate-750 transition-colors"
            title="Discard Draft Changes"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:mr-1 inline" />
            <span className="hidden sm:inline">Discard</span>
          </button>

          <button
            onClick={handleSaveDraft}
            disabled={saving}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Save Draft</span>
          </button>

          <button
            onClick={handlePublish}
            disabled={publishing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            {publishing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
            <span>Publish Live</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`px-4 py-2 text-xs flex items-center justify-between border-b ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              : "bg-red-500/10 border-red-500/20 text-red-400"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{feedback.message}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="text-slate-400 hover:text-white">
            ×
          </button>
        </div>
      )}

      {/* Split Body Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL: Editable Controls */}
        <div className="w-full lg:w-96 xl:w-[420px] bg-[#070a12] border-r border-slate-800 flex flex-col z-10 flex-shrink-0">
          {/* Tab Selector */}
          <div className="grid grid-cols-4 p-2 gap-1 border-b border-slate-800 bg-[#090d16]">
            {[
              { id: "hero", label: "Hero", icon: <Sparkles className="w-3.5 h-3.5" /> },
              { id: "profile", label: "Profile", icon: <User className="w-3.5 h-3.5" /> },
              { id: "appearance", label: "Theme", icon: <Palette className="w-3.5 h-3.5" /> },
              { id: "visibility", label: "Sections", icon: <Layers className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white hover:bg-slate-850"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Fields Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {activeTab === "hero" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Headline Line 1
                  </label>
                  <input
                    type="text"
                    value={hero.headlineLine1}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...hero, headlineLine1: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Headline Line 2 (Highlighted)
                  </label>
                  <input
                    type="text"
                    value={hero.headlineLine2}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...hero, headlineLine2: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Subheadline Introduction
                  </label>
                  <textarea
                    rows={4}
                    value={hero.subheadline}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...hero, subheadline: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Availability Pill Text
                  </label>
                  <input
                    type="text"
                    value={hero.availabilityBadge}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...hero, availabilityBadge: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hero.showAvailability}
                      onChange={(e) =>
                        setData({ ...data, hero: { ...hero, showAvailability: e.target.checked } })
                      }
                      className="w-4 h-4 rounded bg-slate-900 text-blue-600 focus:ring-0"
                    />
                    <span className="text-xs text-slate-300">Show Availability Badge</span>
                  </label>
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Candidate Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...profile, name: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    value={profile.title}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...profile, title: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...profile, location: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...profile, email: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...profile, phone: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Primary Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={appearance.accentPrimary}
                      onChange={(e) =>
                        setData({
                          ...data,
                          appearance: { ...appearance, accentPrimary: e.target.value },
                        })
                      }
                      className="w-8 h-8 rounded-lg bg-transparent border-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={appearance.accentPrimary}
                      onChange={(e) =>
                        setData({
                          ...data,
                          appearance: { ...appearance, accentPrimary: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Atmospheric Background
                  </label>
                  <select
                    value={appearance.backgroundStyle}
                    onChange={(e) =>
                      setData({
                        ...data,
                        appearance: { ...appearance, backgroundStyle: e.target.value as any },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                  >
                    <option value="gradient-mesh">Radial Gradient Mesh</option>
                    <option value="deep-space">Deep Space Obsidian</option>
                    <option value="pure-black">Pure Black</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === "visibility" && (
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-slate-400 uppercase block mb-2">
                  Toggle Section Visibility
                </span>
                {Object.entries(visibility).map(([key, isVis]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs cursor-pointer"
                  >
                    <span className="capitalize text-slate-300">{key} Section</span>
                    <input
                      type="checkbox"
                      checked={isVis}
                      onChange={() =>
                        setData({
                          ...data,
                          appearance: {
                            ...appearance,
                            sectionVisibility: {
                              ...visibility,
                              [key]: !isVis,
                            },
                          },
                        })
                      }
                      className="w-4 h-4 rounded bg-slate-800 text-blue-600 focus:ring-0"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Real-Time Interactive Canvas Preview */}
        <div className="flex-1 bg-[#020307] overflow-y-auto p-4 sm:p-6 flex justify-center">
          <div className={`${viewportWidthClass} transition-all duration-300 min-h-full bg-[#05070d] text-slate-100 rounded-xl overflow-hidden relative shadow-2xl`}>
            {/* Dynamic Background Atmosphere */}
            <BackgroundGlow />

            {/* Public Section Previews with Live Local State */}
            {visibility.hero && (
              <Hero profile={profile} hero={hero} />
            )}

            {visibility.about && (
              <About profile={profile} aboutData={about} />
            )}

            {visibility.skills && (
              <Skills skillsData={skills} />
            )}

            {visibility.projects && (
              <Projects projectsList={projects} />
            )}

            {visibility.experience && (
              <Experience experienceList={experience} />
            )}

            {visibility.achievements && (
              <Achievements achievementsList={achievements} />
            )}

            {visibility.education && (
              <Education />
            )}

            {visibility.journey && (
              <DeveloperJourney />
            )}

            {visibility.github && (
              <GitHubSection />
            )}

            {visibility.contact && (
              <Contact profile={profile} />
            )}

            <Footer profile={profile} />
          </div>
        </div>
      </div>
    </div>
  );
}

