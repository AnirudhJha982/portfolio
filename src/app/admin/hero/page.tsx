"use client";

import React, { useState, useEffect } from "react";
import { HeroContent } from "@/lib/db";
import { Save, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function AdminHeroPage() {
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setHero(data.hero);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!hero) return;
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setHero({
      ...hero,
      [e.target.name]: value,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hero) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hero }),
      });

      if (!res.ok) throw new Error("Failed to save hero content");
      setFeedback({ type: "success", message: "Hero section saved to draft!" });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Failed to save" });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !hero) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Hero Settings...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">Hero Section Editor</h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure the primary headlines, CTAs, availability pill, and visual styling for first-time visitors.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
              : "bg-red-500/10 border border-red-500/30 text-red-400"
          }`}
        >
          {feedback.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedback.message}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Headline Line 1
            </label>
            <input
              type="text"
              name="headlineLine1"
              required
              value={hero.headlineLine1}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Headline Line 2 (Gradient Highlight)
            </label>
            <input
              type="text"
              name="headlineLine2"
              required
              value={hero.headlineLine2}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Hero Subheadline / Bio Introduction
          </label>
          <textarea
            name="subheadline"
            rows={3}
            required
            value={hero.subheadline}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Availability Badge Text
            </label>
            <input
              type="text"
              name="availabilityBadge"
              value={hero.availabilityBadge}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Background Lighting Style
            </label>
            <select
              name="backgroundStyle"
              value={hero.backgroundStyle}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="glow-mesh">Atmospheric Radial Glow Mesh</option>
              <option value="particles">Deep Space Dark</option>
              <option value="minimal-grid">Minimal Grid Lines</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Primary CTA Label
            </label>
            <input
              type="text"
              name="ctaResumeText"
              value={hero.ctaResumeText}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Secondary CTA Label
            </label>
            <input
              type="text"
              name="ctaContactText"
              value={hero.ctaContactText}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800/80">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="showAvailability"
              checked={hero.showAvailability}
              onChange={(e) => setHero({ ...hero, showAvailability: e.target.checked })}
              className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-0"
            />
            <span className="text-xs text-slate-300">Show Availability Badge</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="showTerminalVisual"
              checked={hero.showTerminalVisual}
              onChange={(e) => setHero({ ...hero, showTerminalVisual: e.target.checked })}
              className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-0"
            />
            <span className="text-xs text-slate-300">Show Interactive Terminal Visual</span>
          </label>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Hero to Draft</span>
          </button>
        </div>
      </form>
    </div>
  );
}

