"use client";

import React, { useState, useEffect, useRef } from "react";
import { ResumeMeta } from "@/lib/db";
import { Upload, FileText, Download, CheckCircle2, AlertCircle, Loader2, RefreshCw } from "lucide-react";

export default function AdminResumePage() {
  const [resume, setResume] = useState<ResumeMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/cms/content?mode=draft")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.resume) setResume(data.resume);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setFeedback({ type: "error", message: "Only PDF files are supported." });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFeedback({ type: "error", message: "File exceeds 10MB limit." });
      return;
    }

    setUploading(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/cms/resume/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to upload resume.");

      setResume(data.resume);
      setFeedback({
        type: "success",
        message: "New resume uploaded to draft state! Publish changes to update the live link.",
      });
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Upload failed." });
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Resume Manager...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">Resume Document Manager</h1>
        <p className="text-xs text-slate-400 mt-1">
          Upload and replace your PDF resume. Validates file types and sizes with secure storage.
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

      {/* Current Resume Status Card */}
      <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base font-bold text-white tracking-tight">
                {resume?.fileName || "Anirudh_Rishi_Resume.pdf"}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">
                Size: {resume?.fileSize || "148 KB"} · Last Updated: {resume?.lastUpdated || "Recent"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {resume?.fileUrl && (
              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download Document</span>
              </a>
            )}

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
            >
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>Replace Resume PDF</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Upload Zone / Drop Instructions */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-slate-900/40 hover:bg-slate-900/70"
        >
          <Upload className="w-8 h-8 text-blue-400 mx-auto mb-3" />
          <div className="text-sm font-semibold text-white">Click to upload a new resume PDF</div>
          <p className="text-xs text-slate-400 mt-1">Supports standard PDF format up to 10MB.</p>
        </div>
      </div>
    </div>
  );
}

