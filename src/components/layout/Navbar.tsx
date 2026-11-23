"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Send, Sparkles, LayoutDashboard, Menu, X } from "lucide-react";
import { PersonalProfile } from "@/lib/db";

interface NavbarProps {
  profile?: PersonalProfile;
  onOpenResume?: () => void;
  onOpenContact?: () => void;
}

export function Navbar({ profile, onOpenResume, onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "/about", hash: "#about" },
    { label: "Skills", href: "/#skills", hash: "#skills" },
    { label: "Projects", href: "/projects", hash: "#projects" },
    { label: "Experience", href: "/experience", hash: "#experience" },
    { label: "Achievements", href: "/achievements", hash: "#achievements" },
    { label: "Contact", href: "/contact", hash: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, hash: string) => {
    if (pathname === "/" && hash) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setMobileMenuOpen(false);
    }
  };

  const name = profile?.name || "Anirudh Rishi";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#060810]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-black/50 py-2.5"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-white transition-all cursor-pointer"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center font-mono font-bold text-xs text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 group-hover:shadow-blue-500/50 transition-all">
              AR
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#05070d] rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-sm sm:text-base leading-tight text-white group-hover:text-blue-400 transition-colors">
              {name}
            </span>
            <span className="text-[10px] font-mono text-slate-400 tracking-wider">
              CS Undergrad · Full-Stack
            </span>
          </div>
        </Link>

        {/* Floating Island Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 border border-slate-800/90 rounded-full px-3 py-1.5 backdrop-blur-xl shadow-inner shadow-white/5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={pathname === "/" ? link.hash : link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.hash)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons & Studio Switcher */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Direct Link to Studio / Admin CMS */}
          <Link
            href="/admin"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-950/40 hover:bg-violet-900/50 text-violet-300 hover:text-violet-200 text-xs font-semibold border border-violet-700/40 hover:border-violet-600/60 transition-all duration-200 cursor-pointer shadow-sm shadow-violet-950/50"
            title="Open Admin CMS Studio"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
            <span>Studio</span>
          </Link>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700/70 hover:border-slate-600 transition-all cursor-pointer hover:shadow-lg hover:shadow-slate-900/50"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Resume</span>
            </button>
          )}

          {onOpenContact ? (
            <button
              onClick={onOpenContact}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all cursor-pointer shadow-lg shadow-blue-600/30 hover:scale-[1.02]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          ) : (
            <Link
              href="/contact"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/30 hover:scale-[1.02]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </Link>
          )}
        </div>

        {/* Mobile Navigation Trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            href="/admin"
            className="p-2 rounded-lg bg-violet-950/40 text-violet-400 border border-violet-800/40"
            title="Admin Studio"
          >
            <Sparkles className="w-4 h-4" />
          </Link>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="p-2 rounded-lg bg-slate-800 text-blue-400 border border-slate-700"
              title="Resume"
            >
              <FileText className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800/90 text-slate-300 hover:text-white border border-slate-700"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#090d18]/98 border-b border-slate-800/90 backdrop-blur-2xl px-5 py-5 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.hash)}
                className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-violet-950/60 border border-violet-700/50 text-violet-200 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>Open Admin Studio CMS</span>
            </Link>

            {onOpenResume && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>View Full Resume</span>
              </button>
            )}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
            >
              <Send className="w-4 h-4" />
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
