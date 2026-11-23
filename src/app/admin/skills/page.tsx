"use client";

import React, { useState, useEffect } from "react";
import { SkillCategoryData } from "@/lib/db";
import { Save, Plus, Trash2, CheckCircle2, AlertCircle, Loader2, ArrowUp, ArrowDown } from "lucide-react";

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategoryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.skills) setCategories(data.skills);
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
        body: JSON.stringify({ skills: categories }),
      });
      if (!res.ok) throw new Error("Failed to save skills.");
      setFeedback({ type: "success", message: "Skills saved to draft! Remember to publish when ready." });
      setTimeout(() => setFeedback(null), 3000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Save failed." });
    } finally {
      setSaving(false);
    }
  };

  const addSkillToCategory = (catIndex: number) => {
    const copy = [...categories];
    copy[catIndex].skills.push({ name: "New Skill", visible: true });
    setCategories(copy);
  };

  const removeSkillFromCategory = (catIndex: number, skillIndex: number) => {
    const copy = [...categories];
    copy[catIndex].skills = copy[catIndex].skills.filter((_, i) => i !== skillIndex);
    setCategories(copy);
  };

  const updateSkillName = (catIndex: number, skillIndex: number, name: string) => {
    const copy = [...categories];
    copy[catIndex].skills[skillIndex].name = name;
    setCategories(copy);
  };

  const addCategory = () => {
    const newCat: SkillCategoryData = {
      id: `cat-${Date.now()}`,
      title: "New Category",
      description: "Category description",
      order: categories.length + 1,
      skills: [{ name: "Example Tool", visible: true }],
    };
    setCategories([...categories, newCat]);
  };

  const removeCategory = (catIndex: number) => {
    setCategories(categories.filter((_, i) => i !== catIndex));
  };

  if (loading) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Skills CMS...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Skills & Tech Stack Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize skills by categories (Programming Languages, Frontend, Backend, Databases, Tools, Core CS). No fake percentages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={addCategory}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Category</span>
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
        {categories.map((cat, catIdx) => (
          <div
            key={cat.id || catIdx}
            className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={cat.title}
                  onChange={(e) => {
                    const copy = [...categories];
                    copy[catIdx].title = e.target.value;
                    setCategories(copy);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-bold text-sm focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={cat.description}
                  onChange={(e) => {
                    const copy = [...categories];
                    copy[catIdx].description = e.target.value;
                    setCategories(copy);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <button
                onClick={() => removeCategory(catIdx)}
                className="p-2 rounded-lg bg-slate-850 hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors"
                title="Remove Category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Skills chips in this category */}
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2 items-center">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs"
                  >
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => updateSkillName(catIdx, sIdx, e.target.value)}
                      className="bg-transparent text-white focus:outline-none w-24 sm:w-28 text-xs font-mono"
                    />
                    <button
                      onClick={() => removeSkillFromCategory(catIdx, sIdx)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => addSkillToCategory(catIdx)}
                  className="px-3 py-1.5 rounded-xl bg-slate-850 hover:bg-slate-800 border border-dashed border-slate-700 text-slate-400 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Skill</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

