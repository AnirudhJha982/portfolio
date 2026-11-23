"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FolderGit2,
  FileText,
  Mail,
  Upload,
  Eye,
  Plus,
  CheckCircle2,
  Clock,
  Sparkles,
  Cpu,
  Layers,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";
import { PortfolioData, ContactMessage } from "@/lib/db";

export default function AdminOverviewPage() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/cms/content?mode=draft").then((res) => (res.ok ? res.json() : null)),
      fetch("/api/cms/messages").then((res) => (res.ok ? res.json() : [])),
    ])
      .then(([cmsData, msgList]) => {
        setData(cmsData);
        setMessages(msgList || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePublish = async () => {
    setPublishing(true);
    setPublishSuccess(false);
    try {
      const res = await fetch("/api/cms/publish", { method: "POST" });
      if (res.ok) {
        setPublishSuccess(true);
        const updated = await res.json();
        setData((prev) => (prev ? { ...prev, meta: updated.published.meta } : null));
        setTimeout(() => setPublishSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPublishing(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-xs font-mono text-slate-400 animate-pulse">
          Loading Portfolio Studio...
        </div>
      </div>
    );
  }

  const totalProjects = data.projects.length;
  const publishedProjects = data.projects.filter((p) => p.status === "published").length;
  const draftProjects = data.projects.filter((p) => p.status === "draft").length;
  const unreadMessages = messages.filter((m) => m.status === "unread").length;
  const lastPublished = data.meta.lastPublishedAt
    ? new Date(data.meta.lastPublishedAt).toLocaleString()
    : "Not yet published";

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">
            Owner: {data.profile.name}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Portfolio Management Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Control public content, edit projects, manage inbound inquiries, and publish changes in real time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/editor"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Visual Editor</span>
          </Link>

          <button
            onClick={handlePublish}
            disabled={publishing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
          >
            {publishSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Live Site Updated!</span>
              </>
            ) : publishing ? (
              <span>Publishing...</span>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Publish All Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Real Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Projects */}
        <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Total Projects</span>
            <FolderGit2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">{totalProjects}</div>
          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <span className="text-emerald-400 font-medium">{publishedProjects} Published</span>
            <span>·</span>
            <span className="text-amber-400 font-medium">{draftProjects} Drafts</span>
          </div>
        </div>

        {/* Contact Messages */}
        <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Inbound Messages</span>
            <Mail className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">{messages.length}</div>
          <div className="text-[11px] text-slate-400">
            {unreadMessages > 0 ? (
              <span className="text-red-400 font-semibold">{unreadMessages} unread inquiry</span>
            ) : (
              <span className="text-slate-500">All messages caught up</span>
            )}
          </div>
        </div>

        {/* Portfolio Status */}
        <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Portfolio Status</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">Live & Public</div>
          <div className="text-[11px] text-slate-400 truncate">
            Version v{data.meta.version || 1}
          </div>
        </div>

        {/* Last Published */}
        <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Last Published</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-sm font-semibold text-white truncate mt-1">
            {lastPublished}
          </div>
          <div className="text-[11px] text-slate-500 font-mono">Sync to Production</div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white tracking-tight">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Link
            href="/admin/projects"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 text-left transition-all group"
          >
            <Plus className="w-5 h-5 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Add Project</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Create case study</div>
          </Link>

          <Link
            href="/admin/hero"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-850 text-left transition-all group"
          >
            <Sparkles className="w-5 h-5 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Edit Hero</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Headlines & CTAs</div>
          </Link>

          <Link
            href="/admin/skills"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-850 text-left transition-all group"
          >
            <Cpu className="w-5 h-5 text-violet-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Manage Skills</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Add tech & tools</div>
          </Link>

          <Link
            href="/admin/resume"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-850 text-left transition-all group"
          >
            <FileText className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Update Resume</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Upload new PDF</div>
          </Link>

          <Link
            href="/admin/editor"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-850 text-left transition-all group"
          >
            <Layers className="w-5 h-5 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Live Editor</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Split view preview</div>
          </Link>

          <Link
            href="/"
            target="_blank"
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 text-left transition-all group"
          >
            <ArrowUpRight className="w-5 h-5 text-slate-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">View Site</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Public preview</div>
          </Link>
        </div>
      </div>

      {/* Recent Contact Messages Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white tracking-tight">Recent Inquiries</h2>
          <Link href="/admin/messages" className="text-xs font-mono text-blue-400 hover:underline">
            View All ({messages.length}) →
          </Link>
        </div>

        {messages.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#090d16] border border-slate-800 text-center text-xs text-slate-400 font-mono">
            No contact messages yet.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl bg-[#090d16] border border-slate-800 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-xs sm:text-sm">{m.name}</span>
                    <span className="text-xs text-slate-400 font-mono">&lt;{m.email}&gt;</span>
                    {m.status === "unread" && (
                      <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-bold">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-blue-400 mt-1">{m.subject}</div>
                  <p className="text-xs text-slate-300 line-clamp-2 mt-1">{m.message}</p>
                </div>

                <div className="text-[11px] font-mono text-slate-500 whitespace-nowrap">
                  {new Date(m.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

