"use client";

import React, { useState, useEffect } from "react";
import { AchievementItemData } from "@/lib/db";
import { Save, Plus, Trash2, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function AdminAchievementsPage() {
  const [list, setList] = useState<AchievementItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.achievements) setList(data.achievements);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ achievements: list }),
      });
      if (!res.ok) throw new Error("Failed to save achievements.");
      setFeedback({ type: "success", message: "Achievements saved to draft!" });
      setTimeout(() => setFeedback(null), 3000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Save failed." });
    } finally {
      setSaving(false);
    }
  };

  const addAchievement = () => {
    const newItem: AchievementItemData = {
      id: `ach-${Date.now()}`,
      title: "New Achievement / Qualification",
      category: "Hackathon",
      organization: "Hackathon / Competition",
      year: "2026",
      description: "Description of the milestone or qualification.",
      badgeText: "Qualifier",
      verified: true,
    };
    setList([...list, newItem]);
  };

  const removeItem = (idx: number) => {
    setList(list.filter((_, i) => i !== idx));
  };

  if (loading) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Achievements CMS...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Honors & Achievements Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Maintain verified records for Smart India Hackathon qualifications, tournament finals, and technical certifications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={addAchievement}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Achievement</span>
          </button>

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save to Draft</span>
          </button>
        </div>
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

      <div className="space-y-6">
        {list.map((item, idx) => (
          <div
            key={item.id || idx}
            className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const copy = [...list];
                      copy[idx].title = e.target.value;
                      setList(copy);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-bold text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Organization</label>
                  <input
                    type="text"
                    value={item.organization}
                    onChange={(e) => {
                      const copy = [...list];
                      copy[idx].organization = e.target.value;
                      setList(copy);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-amber-400 font-semibold text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Year / Badge</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={item.year}
                      onChange={(e) => {
                        const copy = [...list];
                        copy[idx].year = e.target.value;
                        setList(copy);
                      }}
                      className="w-20 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs focus:border-blue-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.badgeText}
                      onChange={(e) => {
                        const copy = [...list];
                        copy[idx].badgeText = e.target.value;
                        setList(copy);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 text-xs focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => removeItem(idx)}
                className="p-2 rounded-lg bg-slate-850 hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors"
                title="Remove Entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Description</label>
              <textarea
                rows={2}
                value={item.description}
                onChange={(e) => {
                  const copy = [...list];
                  copy[idx].description = e.target.value;
                  setList(copy);
                }}
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs focus:border-blue-500 focus:outline-none resize-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

