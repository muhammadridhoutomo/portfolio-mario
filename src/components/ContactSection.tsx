import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.contact.email);
      setCopied(true);
      onShowToast(`Copied ${personalInfo.contact.email} to clipboard!`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onShowToast(`Email: ${personalInfo.contact.email}`);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200/80 bg-[#F8FAFC] pb-12 pt-20 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* High-Contrast Deep Navy Blue CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl bg-[#0F294A] px-6 py-12 text-white shadow-xl shadow-[#0F294A]/15 sm:px-12 sm:py-16"
        >
          {/* Ambient Decorative Backgrounds */}
          <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-75" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#1D4ED8]/35 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-200 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                Let&apos;s Connect
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {personalInfo.contact.headline}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-sky-100/85">
                {personalInfo.contact.subtext}
              </p>

              {/* Quick Copy Email & WhatsApp Action Bar */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-sky-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-[#0F294A]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={personalInfo.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-sky-300" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Contact Channel Cards (2x2 Grid on sm+) */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-300/30">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/80">
                      Email
                    </p>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">
                      {personalInfo.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-sky-200 transition-colors hover:bg-sky-500 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* WhatsApp / Phone */}
              <a
                href={personalInfo.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/15"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-300/30">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/80">
                      WhatsApp / Phone
                    </p>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">
                      {personalInfo.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-200 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/15"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-300/30">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/80">
                      LinkedIn
                    </p>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">
                      {personalInfo.contact.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-200 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* Instagram */}
              <a
                href={personalInfo.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/15"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-300/30">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/80">
                      Instagram
                    </p>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">
                      {personalInfo.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-200 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 sm:flex-row">
          <p className="text-center text-sm text-slate-500 sm:text-left">
            &copy; 2026 Muhammad Ridho Utomo. Built with React &amp; Tailwind CSS.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-[#0F294A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-sky-600" />
          </a>
        </footer>
      </div>
    </section>
  );
}
