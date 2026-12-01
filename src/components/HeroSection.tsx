import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  FolderKanban,
  GraduationCap,
  MapPin,
  MessageSquare,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  heroConfigByTrack,
  personalInfo,
  PortfolioTrack,
} from '../data/portfolioData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  activeTrack: PortfolioTrack;
}

const kpiIcons = [GraduationCap, Trophy, Award, FolderKanban];

export function HeroSection({ activeTrack }: HeroSectionProps) {
  const heroConfig = heroConfigByTrack[activeTrack];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
    >
      {/* Subtle Background Radial Gradients & Tech Grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-sky-200/35 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-40 h-[320px] w-[320px] rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            key={`hero-copy-${activeTrack}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Eyebrow Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200/90 bg-sky-50/90 px-4 py-1.5 text-xs font-semibold text-[#0F294A] shadow-2xs backdrop-blur-sm sm:text-sm">
              <span className="flex h-2 w-2 shrink-0 rounded-full bg-sky-500 ring-4 ring-sky-500/20" />
              <span>{heroConfig.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#0F294A] via-[#1D4ED8] to-[#0EA5E9] bg-clip-text text-transparent">
                Muhammad Ridho Utomo
              </span>{' '}
              <span className="text-[#0F294A]">(Mario)</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {heroConfig.subheadline}
            </p>

            {/* Location & Availability */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-600" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#1D4ED8]" />
                {personalInfo.availability}
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0F294A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg hover:shadow-blue-600/20"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F294A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/50"
              >
                <MessageSquare className="h-4 w-4 text-sky-600" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </motion.div>

          {/* Right Portrait & Analytical Card Column */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#0F294A]/15 via-sky-400/20 to-[#1D4ED8]/15 blur-xl" />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-slate-900/5">
                <div className="group relative aspect-[4/4.6] overflow-hidden rounded-xl">
                  <SmartImage
                    src={personalInfo.profileImage}
                    alt="Portrait of Muhammad Ridho Utomo (Mario)"
                    label="Portrait Photo · Hero Profile"
                    variant="profile"
                    className="h-full w-full rounded-xl"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/90 px-4 py-3">
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-sky-600">
                      Core Focus Pillars
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0F294A] sm:text-sm">
                      {personalInfo.portraitPillars}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F294A] font-mono text-xs font-semibold text-sky-300">
                    11
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-KPI Achievement Strip */}
        <motion.div
          key={`hero-kpis-${activeTrack}`}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {heroConfig.kpis.map((kpi, idx) => {
            const Icon = kpiIcons[idx] ?? Award;
            return (
              <div
                key={`${activeTrack}-${kpi.value}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-300/80 hover:shadow-md hover:shadow-sky-900/5"
              >
                <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-gradient-to-bl from-sky-100/70 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {kpi.accent}
                  </span>
                </div>
                <p className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#0F294A] sm:text-2xl">
                  {kpi.value}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-slate-600">
                  {kpi.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
