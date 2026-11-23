"use client";

import React, { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { ContactForm } from "./ContactForm";
import { Github, Linkedin } from "../ui/Icons";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { PersonalProfile } from "@/lib/db";

interface ContactProps {
  profile?: PersonalProfile;
  showTitle?: boolean;
}

export function Contact({ profile, showTitle = true }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = profile?.email || personalInfo.email;
  const phone = profile?.phone || personalInfo.phone;
  const location = profile?.location || personalInfo.location;
  const linkedin = profile?.linkedin || personalInfo.linkedin;
  const github = profile?.github || personalInfo.github;

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <SectionHeader
            badge="Get in Touch"
            title="Have an idea? Let's build something meaningful."
            subtitle="Currently open for Software Development and Web Development Internships. Feel free to reach out directly or send a message below."
          />
        )}

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Cards Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-white tracking-tight mb-4">
              Direct Contact Channels
            </h3>

            {/* Email Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090d16] border border-slate-800/90 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Email</div>
                  <a
                    href={`mailto:${email}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(email, "email")}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Copy Email"
                aria-label="Copy Email address"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090d16] border border-slate-800/90 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Phone</div>
                  <a
                    href={`tel:${phone}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                  >
                    +91 {phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(phone, "phone")}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Copy Phone"
                aria-label="Copy phone number"
              >
                {copiedPhone ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090d16] border border-slate-800/90 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-600/20 text-[#0077b5]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">LinkedIn</div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    in/anirudh-rishi
                  </div>
                </div>
              </div>

              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Open LinkedIn"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* GitHub Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#090d16] border border-slate-800/90 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-slate-800 text-white border border-slate-700">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">GitHub</div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    github.com/AnirudhJha982
                  </div>
                </div>
              </div>

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Open GitHub"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Location Card */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center gap-3 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>Location: {location}</span>
            </div>
          </div>

          {/* Interactive Contact Form Column */}
          <div className="lg:col-span-7 bg-[#090d16] border border-slate-800/90 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white tracking-tight mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Have an internship query, project idea, or technical question? Fill out the details below.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
