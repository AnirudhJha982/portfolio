'use client';

import React, { useState } from 'react';
import { ExternalLink, Mail, Phone, Send } from 'lucide-react';
import { CONTACT_INFO, CONTACT_ITEMS, PROFILE } from '@/data/portfolio';
import LogoMark from '@/components/shared/LogoMark';

type SubmitState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'fallback'; mailtoUrl: string; message: string }
  | { status: 'sent'; message: string }
  | { status: 'error'; error: string; mailtoUrl?: string };

/**
 * Reference 2 — Floating Contact Command Deck:
 * - Center: 3D floating glass deck with 4 floating badges (GitHub, LinkedIn, Phone, Email)
 * - Right: Clean smoked-glass inquiry form (SUBMIT A SIGNAL)
 */
export default function ContactCommandSection() {
  const [name, setName] = useState('');
  const [emailOrIdea, setEmailOrIdea] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedIdea = emailOrIdea.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState({
        status: 'error',
        error: 'Please enter your name (at least 2 characters).',
      });
      return;
    }
    if (trimmedIdea.length < 3) {
      setSubmitState({
        status: 'error',
        error: 'Please include your email address or project topic (at least 3 characters).',
      });
      return;
    }
    if (trimmedMsg.length < 10) {
      setSubmitState({
        status: 'error',
        error: 'Please describe what we are building (at least 10 characters).',
      });
      return;
    }

    setSubmitState({ status: 'loading' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          projectIdea: trimmedIdea,
          message: trimmedMsg,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        mode?: string;
        mailtoUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: 'error',
          error: data.error ?? 'Could not process signal. Please use the email client fallback.',
          mailtoUrl: data.mailtoUrl,
        });
        return;
      }

      if (data.mode === 'server-delivered') {
        setSubmitState({
          status: 'sent',
          message: 'Signal delivered directly to Anirudh Rishi.',
        });
        setName('');
        setEmailOrIdea('');
        setMessage('');
        return;
      }

      setSubmitState({
        status: 'fallback',
        mailtoUrl: data.mailtoUrl ?? CONTACT_INFO.mailtoHref,
        message:
          'No live SMTP / Resend backend is configured in this environment. Use the pre-filled mailto button below to send directly.',
      });
    } catch {
      const fallbackUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        `[Portfolio Signal] ${trimmedIdea} — from ${trimmedName}`
      )}&body=${encodeURIComponent(trimmedMsg)}`;
      setSubmitState({
        status: 'fallback',
        mailtoUrl: fallbackUrl,
        message:
          'Network offline or mail relay unreachable. Launch your email client pre-filled with your brief below.',
      });
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Contact Command Deck"
      className="relative z-20 w-full pb-10 pt-14 sm:pb-12 sm:pt-20"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Direct Channel Cards (replaces 3D command deck) */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-block rounded-2xl border border-[#38BDF8]/25 bg-[rgba(6,13,31,0.88)] px-5 py-3.5 shadow-[0_18px_45px_rgba(2,8,24,0.85)] backdrop-blur-xl">
              <p className="font-mono text-xs tracking-[0.08em] text-[#7DD3FC]">
                CONTACT COMMAND DECK
                <span className="block text-[#F8FAFC]">LET&apos;S BUILD SOMETHING TOGETHER</span>
              </p>
              <div className="mt-2 h-[2px] w-10 bg-[#38BDF8]" />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="glass-obsidian group flex items-center justify-between gap-3 rounded-2xl p-4 hover:border-[#38BDF8]/65"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#040814]">
                      {item.logoPath ? (
                        <LogoMark
                          src={item.logoPath}
                          alt=""
                          needsLightTreatment={item.id === 'github'}
                          className="h-4 w-4"
                        />
                      ) : item.id === 'phone' ? (
                        <Phone className="h-4 w-4 text-[#7DD3FC]" />
                      ) : (
                        <Mail className="h-4 w-4 text-[#38BDF8]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#7DD3FC]">
                        {item.label}
                      </p>
                      <p className="truncate font-sans text-sm font-semibold text-[#F8FAFC] group-hover:text-[#BAE6FD]">
                        {item.displayValue}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Navy Glass Quick Signal Form */}
          <div className="lg:col-span-5">
            <div className="glass-obsidian rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#38BDF8]/20 pb-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-[#7DD3FC]">
                    TRANSMISSION BRIEF
                  </p>
                  <h2 className="mt-0.5 font-sans text-lg font-bold tracking-tight text-[#F8FAFC]">
                    SUBMIT A SIGNAL
                  </h2>
                </div>
                <span className="rounded-full border border-[#38BDF8]/25 bg-[#040814] px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.06em] text-[#CBD5E1]">
                  MAILTO READY
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1]"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#38BDF8]/25 bg-[#040814]/90 px-3.5 py-2.5 font-sans text-sm tracking-normal text-[#F8FAFC] placeholder-[#94A3B8]/70 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1]"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="text"
                    required
                    value={emailOrIdea}
                    onChange={(e) => setEmailOrIdea(e.target.value)}
                    placeholder="Email address"
                    className="mt-1.5 w-full rounded-xl border border-[#38BDF8]/25 bg-[#040814]/90 px-3.5 py-2.5 font-sans text-sm tracking-normal text-[#F8FAFC] placeholder-[#94A3B8]/70 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] tracking-[0.08em] text-[#CBD5E1]"
                  >
                    WHAT ARE WE BUILDING?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project"
                    className="mt-1.5 w-full rounded-xl border border-[#38BDF8]/25 bg-[#040814]/90 px-3.5 py-2.5 font-sans text-sm tracking-normal text-[#F8FAFC] placeholder-[#94A3B8]/70 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div aria-live="polite" className="min-h-[1.25rem]">
                  {submitState.status === 'error' && (
                    <div className="rounded-xl border border-[#38BDF8]/55 bg-[#38BDF8]/12 p-3 text-xs text-[#F8FAFC]">
                      <p>{submitState.error}</p>
                      {submitState.mailtoUrl && (
                        <a
                          href={submitState.mailtoUrl}
                          className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10.5px] text-[#7DD3FC] underline"
                        >
                          OPEN MAILTO CLIENT <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {submitState.status === 'sent' && (
                    <div className="rounded-xl border border-[#3ECF8E]/45 bg-[#3ECF8E]/12 p-3 text-xs text-[#3ECF8E]">
                      {submitState.message}
                    </div>
                  )}

                  {submitState.status === 'fallback' && (
                    <div className="rounded-xl border border-[#38BDF8]/50 bg-[#38BDF8]/12 p-3 text-xs text-[#F8FAFC]">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#7DD3FC]">
                        MAILTO FALLBACK ACTIVE
                      </p>
                      <p className="mt-1 text-[#E2E8F0]">{submitState.message}</p>
                      <a
                        href={submitState.mailtoUrl}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#040814]"
                      >
                        <Mail className="h-3 w-3" /> OPEN PRE-FILLED EMAIL
                      </a>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState.status === 'loading'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#7DD3FC]/80 bg-[#0284C7] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.08em] text-[#F8FAFC] hover:bg-[#38BDF8] hover:text-[#040814] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitState.status === 'loading' ? 'SENDING...' : 'SEND SIGNAL'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Signature */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#38BDF8]/20 pt-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#CBD5E1]">
            © 2026 {PROFILE.brandName.toUpperCase()} · {PROFILE.location.toUpperCase()}
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#7DD3FC]">
            {PROFILE.statement}
          </p>
        </div>
      </div>
    </footer>
  );
}
