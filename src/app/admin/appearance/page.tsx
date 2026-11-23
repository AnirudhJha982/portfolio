"use client";

import React, { useState, useEffect } from "react";
import { AppearanceSettings } from "@/lib/db";
import { Save, CheckCircle2, AlertCircle, Loader2, Palette } from "lucide-react";

export default function AdminAppearancePage() {
  const [appearance, setAppearance] = useState<AppearanceSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.appearance) setAppearance(data.appearance);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appearance) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appearance }),
      });
      if (!res.ok) throw new Error("Failed to save appearance");
      setFeedback({ type: "success", message: "Appearance preferences saved to draft!" });
      setTimeout(() => setFeedback(null), 3000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  const toggleSection = (sectionKey: keyof AppearanceSettings["sectionVisibility"]) => {
    if (!appearance) return;
    setAppearance({
      ...appearance,
      sectionVisibility: {
        ...appearance.sectionVisibility,
        [sectionKey]: !appearance.sectionVisibility[sectionKey],
      },
    });
  };

  if (loading || !appearance) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Appearance Settings...</div>;
  }

  const colorPresets = [
    { label: "Electric Blue", hex: "#3b82f6" },
    { label: "Cyan Tech", hex: "#06b6d4" },
    { label: "Violet Glow", hex: "#8b5cf6" },
    { label: "Emerald Clean", hex: "#10b981" },
    { label: "Amber Warm", hex: "#f59e0b" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">Appearance & Theme Customization</h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize accent color schemes, visual style, background aesthetics, and section visibility on the public site.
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
        {/* Accent Colors */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Primary Accent Color
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {colorPresets.map((preset) => (
              <button
                key={preset.hex}
                type="button"
                onClick={() => setAppearance({ ...appearance, accentPrimary: preset.hex })}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                  appearance.accentPrimary === preset.hex
                    ? "border-white bg-slate-800 text-white font-bold"
                    : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: preset.hex }} />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-slate-800">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Theme Mode
            </label>
            <select
              value={appearance.theme}
              onChange={(e) => setAppearance({ ...appearance, theme: e.target.value as any })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
            >
              <option value="dark">Dark Theme (Recommended)</option>
              <option value="system">System Preference</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Atmospheric Background
            </label>
            <select
              value={appearance.backgroundStyle}
              onChange={(e) => setAppearance({ ...appearance, backgroundStyle: e.target.value as any })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
            >
              <option value="gradient-mesh">Radial Gradient Mesh</option>
              <option value="deep-space">Deep Space Obsidian</option>
              <option value="pure-black">Pure Minimalist Black</option>
            </select>
          </div>
        </div>

        {/* Section Visibility Controls */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Public Section Visibility
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(appearance.sectionVisibility).map(([key, isVisible]) => (
              <label
                key={key}
                className="flex items-center gap-2 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer text-xs"
              >
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={() => toggleSection(key as any)}
                  className="w-4 h-4 rounded bg-slate-850 text-blue-600 focus:ring-0"
                />
                <span className="capitalize text-slate-300">{key} Section</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-3 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Appearance to Draft</span>
          </button>
        </div>
      </form>
    </div>
  );
}

