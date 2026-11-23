"use client";

import React, { useState } from "react";
import { Save, CheckCircle2, AlertCircle, Loader2, RotateCcw, ShieldCheck } from "lucide-react";

export default function AdminSettingsPage() {
  const [username, setUsername] = useState("admin");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/cms/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update-credentials",
          username,
          currentPassword,
          newPassword: newPassword || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update credentials.");

      setFeedback({ type: "success", message: "Admin credentials successfully updated." });
      setCurrentPassword("");
      setNewPassword("");
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDatabase = async () => {
    if (!confirm("Are you sure you want to restore initial default content? This will reset all draft and published changes to seed data.")) {
      return;
    }

    setResetting(true);
    try {
      const res = await fetch("/api/cms/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset-default" }),
      });
      if (!res.ok) throw new Error("Reset failed.");
      alert("Database reset to verified seed state.");
      window.location.reload();
    } catch (err: any) {
      alert("Error resetting: " + err.message);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">Account & System Settings</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage master administrator authentication and system database states.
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

      {/* Credentials Card */}
      <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 space-y-6">
        <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-400" />
          <span>Update Admin Credentials</span>
        </h2>

        <form onSubmit={handleUpdateCredentials} className="space-y-4 max-w-xl">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Admin Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Current Password *
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              New Password (optional)
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep unchanged"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            {saving ? "Saving..." : "Update Credentials"}
          </button>
        </form>
      </div>

      {/* Danger Zone: Restore Seed Database */}
      <div className="rounded-2xl bg-red-950/10 border border-red-900/30 p-6 sm:p-8 space-y-4">
        <div>
          <h2 className="text-base font-bold text-red-400 tracking-tight flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-red-400" />
            <span>Reset Content to Verified Seed Data</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Restores initial default projects, skills, education, and milestones for Anirudh Rishi.
          </p>
        </div>

        <button
          onClick={handleResetDatabase}
          disabled={resetting}
          className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/40 text-xs font-semibold transition-all cursor-pointer"
        >
          {resetting ? "Restoring..." : "Restore Default Data"}
        </button>
      </div>
    </div>
  );
}

