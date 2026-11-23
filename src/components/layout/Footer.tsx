"use client";

import React from "react";
import { Github, Linkedin } from "../ui/Icons";
import { Mail, ArrowUp } from "lucide-react";
import { PersonalProfile } from "@/lib/db";

interface FooterProps {
  profile?: PersonalProfile;
}

export function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const name = profile?.name || "Anirudh Rishi";
  const title = profile?.title || "Computer Science Undergraduate | Full-Stack Developer";
  const github = profile?.github || "https://github.com/AnirudhJha982";
  const linkedin = profile?.linkedin || "https://linkedin.com/in/anirudh-rishi";
  const email = profile?.email || "jhaanirudh982@gmail.com";

  return (
    <footer className="border-t border-slate-800/90 bg-[#04060b] py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* Identity & Role */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-mono font-bold text-xs text-white">
                AR
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {name}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {title}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="GitHub"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="Email"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white transition-all ml-2 cursor-pointer"
              title="Back to Top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Bottom Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500 font-mono">
          <div>
            &copy; {currentYear} {name}. All rights reserved.
          </div>
          <div className="text-slate-400">
            &quot;Designed and built with curiosity, creativity and code.&quot;
          </div>
        </div>
      </div>
    </footer>
  );
}
