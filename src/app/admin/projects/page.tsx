"use client";

import React, { useState, useEffect } from "react";
import { Project } from "@/data/projectsData";
import { Badge } from "@/components/ui/Badge";
import { Github } from "@/components/ui/Icons";
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Star,
  Save,
  X,
  Loader2,
  Trophy,
} from "lucide-react";

interface AdminProjectItem extends Project {
  slug: string;
  status: "published" | "draft" | "archived";
  order: number;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<AdminProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<AdminProjectItem> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects) {
          setProjects(data.projects);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const persistProjects = async (updatedProjects: AdminProjectItem[], msg: string) => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: updatedProjects }),
      });
      if (!res.ok) throw new Error("Failed to save projects to draft.");
      setProjects(updatedProjects);
      setFeedback({ type: "success", message: msg });
      setTimeout(() => setFeedback(null), 3000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Save failed." });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = (id: string) => {
    const updated = projects.map((p) => {
      if (p.id === id) {
        const nextStatus = p.status === "published" ? "draft" : "published";
        return { ...p, status: nextStatus as any };
      }
      return p;
    });
    persistProjects(updated, "Project publication status toggled.");
  };

  const handleToggleFeatured = (id: string) => {
    const updated = projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
    persistProjects(updated, "Project featured status updated.");
  };

  const handleMoveOrder = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const copy = [...projects];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    // update order numbers
    const updated = copy.map((p, i) => ({ ...p, order: i + 1 }));
    persistProjects(updated, "Project display order updated.");
  };

  const handleDuplicate = (project: AdminProjectItem) => {
    const newId = `${project.id}-copy-${Date.now().toString(36)}`;
    const duplicate: AdminProjectItem = {
      ...project,
      id: newId,
      slug: `${project.slug}-copy`,
      title: `${project.title} (Copy)`,
      status: "draft",
      order: projects.length + 1,
    };
    const updated = [...projects, duplicate];
    persistProjects(updated, `Duplicated "${project.title}" as draft.`);
  };

  const handleDelete = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    setDeleteConfirmId(null);
    persistProjects(updated, "Project removed from draft.");
  };

  const openAddModal = () => {
    setEditingProject({
      id: `proj-${Date.now()}`,
      slug: `new-project-${Date.now().toString(36)}`,
      title: "",
      subtitle: "",
      category: "Full-Stack",
      description: "",
      detailedDescription: "",
      technologies: ["React", "TypeScript", "Next.js"],
      problemSolved: "",
      keyFeatures: [""],
      individualContribution: [""],
      challengesAndDecisions: [
        { challenge: "Scalability under high concurrent load", decision: "Optimized indexing and caching", impact: "Zero lag" },
      ],
      githubUrl: "https://github.com/AnirudhJha982",
      liveUrl: "",
      featured: false,
      status: "published",
      tags: ["Full-Stack", "TypeScript"],
      previewGradient: "from-blue-600/30 via-indigo-600/20 to-purple-800/30",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (project: AdminProjectItem) => {
    setEditingProject({ ...project });
    setIsModalOpen(true);
  };

  const handleSaveModalProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title) return;

    const exists = projects.some((p) => p.id === editingProject.id);
    let updated: AdminProjectItem[];

    if (exists) {
      updated = projects.map((p) =>
        p.id === editingProject.id ? ({ ...p, ...editingProject } as AdminProjectItem) : p
      );
    } else {
      updated = [...projects, { ...editingProject, order: projects.length + 1 } as AdminProjectItem];
    }

    setIsModalOpen(false);
    setEditingProject(null);
    persistProjects(updated, `Saved project "${editingProject.title}".`);
  };

  if (loading) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Projects CMS...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Project Showcase Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Create, edit, duplicate, reorder, and publish featured engineering case studies.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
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

      {/* Projects Table / Card List */}
      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="rounded-xl bg-[#090d16] border border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-700 transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Order Controls */}
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <button
                  onClick={() => handleMoveOrder(idx, "up")}
                  disabled={idx === 0}
                  className="p-1 hover:text-white disabled:opacity-20 cursor-pointer"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono font-bold text-slate-400">{idx + 1}</span>
                <button
                  onClick={() => handleMoveOrder(idx, "down")}
                  disabled={idx === projects.length - 1}
                  className="p-1 hover:text-white disabled:opacity-20 cursor-pointer"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Info */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-white text-base">{project.title}</span>
                  <Badge variant="blue" size="sm">{project.category}</Badge>
                  {project.status === "published" ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-semibold">
                      Published
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-semibold">
                      Draft
                    </span>
                  )}
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/30 text-[10px] font-semibold flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-purple-400" />
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-400 line-clamp-1">{project.subtitle}</p>

                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-slate-500">
                  <span>Slug: <code className="text-cyan-400">/projects/{project.slug || project.id}</code></span>
                  <span>·</span>
                  <span>Stack: {project.technologies.slice(0, 4).join(", ")}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                onClick={() => handleToggleStatus(project.id)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title={project.status === "published" ? "Unpublish (Make Draft)" : "Publish Project"}
              >
                {project.status === "published" ? (
                  <Eye className="w-4 h-4 text-emerald-400" />
                ) : (
                  <EyeOff className="w-4 h-4 text-amber-400" />
                )}
              </button>

              <button
                onClick={() => handleToggleFeatured(project.id)}
                className={`p-2 rounded-lg bg-slate-900 border border-slate-800 transition-colors cursor-pointer ${
                  project.featured ? "text-purple-400" : "text-slate-500 hover:text-purple-300"
                }`}
                title="Toggle Featured"
              >
                <Star className={`w-4 h-4 ${project.featured ? "fill-purple-400" : ""}`} />
              </button>

              <button
                onClick={() => handleDuplicate(project)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Duplicate Project"
              >
                <Copy className="w-4 h-4" />
              </button>

              <button
                onClick={() => openEditModal(project)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                title="Edit Project Details"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              {deleteConfirmId === project.id ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="px-2 py-1 bg-red-600 text-white rounded text-xs font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(null)}
                    className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-xs"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirmId(project.id)}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Project Add / Edit Modal */}
      {isModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white tracking-tight">
                {projects.some((p) => p.id === editingProject.id) ? "Edit Project" : "Add New Project"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModalProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={editingProject.category || "Full-Stack"}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Optimization & AI">Optimization & AI</option>
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Mobile & Web">Mobile & Web</option>
                    <option value="Systems & API">Systems & API</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Achievement Badge (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SIH College Qualifier"
                    value={editingProject.achievementBadge || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, achievementBadge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={editingProject.liveUrl || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                    GitHub Repository URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={editingProject.githubUrl || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={editingProject.subtitle || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingProject.description || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Detailed Case Study Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingProject.detailedDescription || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, detailedDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Problem Solved *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingProject.problemSolved || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, problemSolved: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Technologies (Comma Separated)
                </label>
                <input
                  type="text"
                  value={(editingProject.technologies || []).join(", ")}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-3 border-t border-slate-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.status === "published"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        status: e.target.checked ? "published" : "draft",
                      })
                    }
                    className="w-4 h-4 rounded bg-slate-900 text-blue-600 focus:ring-0"
                  />
                  <span className="text-xs text-slate-300">Set Published</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.featured || false}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, featured: e.target.checked })
                    }
                    className="w-4 h-4 rounded bg-slate-900 text-blue-600 focus:ring-0"
                  />
                  <span className="text-xs text-slate-300">Mark as Featured</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30"
                >
                  Save Project to Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
