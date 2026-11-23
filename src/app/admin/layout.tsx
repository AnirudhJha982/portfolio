"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Sparkles,
  FileText,
  FolderGit2,
  Cpu,
  Briefcase,
  Trophy,
  GraduationCap,
  FileDown,
  Mail,
  Palette,
  Search,
  Settings,
  Eye,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle2,
  Clock,
  Layers,
  Edit3,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  // If on /admin/login, don't show the dashboard shell
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!isLoginPage) {
      fetch("/api/cms/messages")
        .then((res) => (res.ok ? res.json() : []))
        .then((msgs) => {
          if (Array.isArray(msgs)) {
            setUnreadCount(msgs.filter((m) => m.status === "unread").length);
          }
        })
        .catch(() => {});
    }
  }, [pathname, isLoginPage]);

  const handlePublish = async () => {
    setPublishing(true);
    setPublishSuccess(false);
    try {
      const res = await fetch("/api/cms/publish", { method: "POST" });
      if (res.ok) {
        setPublishSuccess(true);
        setTimeout(() => setPublishSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPublishing(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  const navItems = [
    { label: "Overview", href: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Live Visual Editor", href: "/admin/editor", icon: <Edit3 className="w-4 h-4 text-cyan-400" />, badge: "Split View" },
    { label: "Personal Profile", href: "/admin/profile", icon: <User className="w-4 h-4" /> },
    { label: "Hero Section", href: "/admin/hero", icon: <Sparkles className="w-4 h-4" /> },
    { label: "About Me", href: "/admin/about", icon: <FileText className="w-4 h-4" /> },
    { label: "Projects", href: "/admin/projects", icon: <FolderGit2 className="w-4 h-4" /> },
    { label: "Skills", href: "/admin/skills", icon: <Cpu className="w-4 h-4" /> },
    { label: "Experience", href: "/admin/experience", icon: <Briefcase className="w-4 h-4" /> },
    { label: "Achievements", href: "/admin/achievements", icon: <Trophy className="w-4 h-4" /> },
    { label: "Education", href: "/admin/education", icon: <GraduationCap className="w-4 h-4" /> },
    { label: "Resume Manager", href: "/admin/resume", icon: <FileDown className="w-4 h-4" /> },
    {
      label: "Messages",
      href: "/admin/messages",
      icon: <Mail className="w-4 h-4" />,
      count: unreadCount,
    },
    { label: "Appearance", href: "/admin/appearance", icon: <Palette className="w-4 h-4" /> },
    { label: "SEO Settings", href: "/admin/seo", icon: <Search className="w-4 h-4" /> },
    { label: "Account Settings", href: "/admin/settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="h-16 bg-[#090d16] border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center font-mono font-bold text-xs text-white">
              CMS
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-sm text-white">Portfolio Studio</span>
              <span className="text-[10px] text-cyan-400 font-mono block -mt-1">
                Anirudh Rishi
              </span>
            </div>
          </Link>
        </div>

        {/* Global CMS Actions */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Preview Live Portfolio</span>
          </Link>

          <button
            onClick={handlePublish}
            disabled={publishing}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-lg transition-all cursor-pointer ${
              publishSuccess
                ? "bg-emerald-600 text-white"
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/25"
            }`}
          >
            {publishSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Published!</span>
              </>
            ) : publishing ? (
              <span>Publishing...</span>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5" />
                <span>Publish Changes</span>
              </>
            )}
          </button>

          <button
            onClick={handleLogout}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700/80 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (Desktop) */}
        <aside
          className={`hidden md:flex flex-col bg-[#070a12] border-r border-slate-800 transition-all duration-200 select-none ${
            collapsed ? "w-16" : "w-64"
          }`}
        >
          {/* Navigation Items */}
          <div className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    active
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold"
                      : "text-slate-400 hover:text-white hover:bg-slate-850"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && (
                    <div className="flex-1 flex items-center justify-between">
                      <span>{item.label}</span>
                      {item.count !== undefined && item.count > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                          {item.count}
                        </span>
                      )}
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Collapse Toggle */}
          <div className="p-3 border-t border-slate-800/80 flex items-center justify-end">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/80 md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <div
              className="w-64 bg-[#090d16] h-full p-4 space-y-1 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pb-3 mb-2 border-b border-slate-800 font-bold text-sm text-white">
                CMS Navigation
              </div>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium ${
                    pathname === item.href
                      ? "bg-blue-600 text-white font-semibold"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                      {item.count}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#05070d]">
          {children}
        </main>
      </div>
    </div>
  );
}

