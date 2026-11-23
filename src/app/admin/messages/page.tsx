"use client";

import React, { useState, useEffect } from "react";
import { ContactMessage } from "@/lib/db";
import { Mail, Trash2, CheckCircle2, Archive, Check, Clock, Inbox, AlertCircle } from "lucide-react";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "archived">("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = () => {
    fetch("/api/cms/messages")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
      })
      .finally(() => setLoading(false));
  };

  const updateStatus = async (id: string, status: "unread" | "read" | "archived") => {
    await fetch("/api/cms/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setMessages(messages.map((m) => (m.id === id ? { ...m, status } : m)));
    if (selectedMessage?.id === id) {
      setSelectedMessage({ ...selectedMessage, status });
    }
  };

  const deleteMessage = async (id: string) => {
    await fetch(`/api/cms/messages?id=${id}`, { method: "DELETE" });
    setMessages(messages.filter((m) => m.id !== id));
    if (selectedMessage?.id === id) setSelectedMessage(null);
  };

  const displayedMessages = messages.filter((m) => {
    if (filter === "unread") return m.status === "unread";
    if (filter === "archived") return m.status === "archived";
    return m.status !== "archived";
  });

  if (loading) {
    return <div className="text-xs font-mono text-slate-400 p-8">Loading Inbound Messages...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Contact Messages & Inquiries</h1>
          <p className="text-xs text-slate-400 mt-1">
            Secure private inbox storing messages submitted through the public contact form.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl p-1 self-start sm:self-auto">
          {(["all", "unread", "archived"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                filter === tab ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List Column */}
        <div className="lg:col-span-5 space-y-2.5">
          {displayedMessages.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#090d16] border border-slate-800 text-center text-xs text-slate-400 font-mono">
              <Inbox className="w-6 h-6 mx-auto mb-2 text-slate-600" />
              No messages found in this view.
            </div>
          ) : (
            displayedMessages.map((m) => (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedMessage(m);
                  if (m.status === "unread") updateStatus(m.id, "read");
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedMessage?.id === m.id
                    ? "bg-[#0d1424] border-blue-500/60 shadow-lg shadow-blue-950/20"
                    : m.status === "unread"
                    ? "bg-[#0a0f1d] border-blue-900/50 hover:border-slate-700"
                    : "bg-[#090d16] border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${m.status === "unread" ? "text-blue-300" : "text-white"}`}>
                    {m.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-300 truncate mb-1">
                  {m.subject}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {m.message}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Selected Message Detail Column */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    {selectedMessage.subject}
                  </h2>
                  <div className="text-xs text-slate-400 mt-1">
                    From: <span className="text-white font-medium">{selectedMessage.name}</span> &lt;
                    <a href={`mailto:${selectedMessage.email}`} className="text-blue-400 underline">
                      {selectedMessage.email}
                    </a>
                    &gt;
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                    Received: {new Date(selectedMessage.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      updateStatus(
                        selectedMessage.id,
                        selectedMessage.status === "unread" ? "read" : "unread"
                      )
                    }
                    className="p-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-750 transition-colors"
                    title={selectedMessage.status === "unread" ? "Mark Read" : "Mark Unread"}
                  >
                    <Mail className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => updateStatus(selectedMessage.id, "archived")}
                    className="p-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-750 transition-colors"
                    title="Archive Message"
                  >
                    <Archive className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteMessage(selectedMessage.id)}
                    className="p-2 rounded-lg bg-slate-850 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-750 transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message Body */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                {selectedMessage.message}
              </div>

              <div className="pt-2 flex justify-end">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                    selectedMessage.subject
                  )}`}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all"
                >
                  Reply via Email Client
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#090d16] border border-slate-800 p-12 text-center text-xs text-slate-400 font-mono">
              Select an inquiry on the left to read and respond.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

