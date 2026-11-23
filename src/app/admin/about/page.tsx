"use client";

import React, { useState, useEffect } from "react";
import { AboutContentData } from "@/lib/db";
import { Save, CheckCircle2, AlertCircle, Loader2, Plus, Trash2 } from "lucide-react";

export default function AdminAboutPage() {
  const [about, setAbout] = useState<AboutContentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setAbout(data.about);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleParagraphChange = (index: number, val: string) => {
    if (!about) return;
    const updated = [...about.narrative];
    updated[index] = val;
    setAbout({ ...about, narrative: updated });
  };

  const addParagraph = () => {
    if (!about) return;
    setAbout({ ...about, narrative: [...about.narrative, ""] });
  };

  const removeParagraph = (index: number) => {
    if (!about) return;
    const updated = about.narrative.filter((_, i) => i !== index);
    setAbout({ ...about, narrative: updated });
  };

  const handleHighlightChange = (index: number, field: string, val: string) => {
    if (!about) return;
    const updated = [...about.highlights];
    updated[index] = { ...updated[index], [field]: val };
    setAbout({ ...about, highlights: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!about) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ about }),
      });

      if (!res.ok) throw new Error("Failed to save about content");
      setFeedback({ type: "success", message: "About section saved to draft!" });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Failed to save" });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !about) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading About Me Settings...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">About Me Management</h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize your engineering biography narrative paragraphs and the three highlight feature cards.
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

      <form onSubmit={handleSave} className="space-y-8">
        {/* Narrative Paragraphs */}
        <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white tracking-tight">Biography Narrative Paragraphs</h2>
            <button
              type="button"
              onClick={addParagraph}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Paragraph</span>
            </button>
          </div>

          <div className="space-y-3">
            {about.narrative.map((p, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <textarea
                  rows={3}
                  value={p}
                  onChange={(e) => handleParagraphChange(idx, e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:border-blue-500 focus:outline-none resize-none"
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(idx)}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 transition-colors"
                  title="Remove Paragraph"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Three Highlight Cards */}
        <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 space-y-6">
          <h2 className="text-base font-bold text-white tracking-tight">Core Competency Highlight Cards</h2>

          <div className="space-y-4">
            {about.highlights.map((card, idx) => (
              <div key={card.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                      Card Title
                    </label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => handleHighlightChange(idx, "title", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-850 border border-slate-750 text-white text-xs focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={card.badge}
                      onChange={(e) => handleHighlightChange(idx, "badge", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-850 border border-slate-750 text-white text-xs focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Card Description
                  </label>
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) => handleHighlightChange(idx, "description", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-850 border border-slate-750 text-white text-xs focus:border-blue-500 focus:outline-none resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save About Me to Draft</span>
          </button>
        </div>
      </form>
    </div>
  );
}

