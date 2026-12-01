import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  BarChart3,
  Briefcase,
  Calendar,
  Compass,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Instagram,
  Layers,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Youtube,
} from 'lucide-react';
import {
  educationInfo,
  ExecutiveCertification,
  experiences,
  honorsAndAwards,
  personalInfo,
  PortfolioTrack,
  SkillGroup,
  skillGroups,
} from '../data/portfolioData';
import { CertificationsShowcase } from './CertificationsShowcase';

interface AboutSectionProps {
  activeTrack: PortfolioTrack;
  onVerifyCertificate: (cert: ExecutiveCertification) => void;
}

type ExperienceTab = 'all' | 'internship' | 'leadership' | 'organization';

const skillIconMap: Record<SkillGroup['id'], typeof Database> = {
  data: Database,
  bi: BarChart3,
  marketing: Megaphone,
  methodologies: Compass,
};

export function AboutSection({
  activeTrack,
  onVerifyCertificate,
}: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('all');

  const filteredExperiences = useMemo(() => {
    if (activeTab === 'all') return experiences;
    return experiences.filter((item) => item.type === activeTab);
  }, [activeTab]);

  const internshipCount = experiences.filter(
    (e) => e.type === 'internship'
  ).length;
  const leadershipCount = experiences.filter(
    (e) => e.type === 'leadership'
  ).length;
  const organizationCount = experiences.filter(
    (e) => e.type === 'organization'
  ).length;

  return (
    <section
      id="about"
      className="relative border-y border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-sky-500" />
            About Me &amp; Credentials
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Analytical Precision Meets Strategic Execution
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Combining data analytics, enterprise information systems, and
            international executive marketing training to deliver measurable
            digital and business outcomes.
          </p>
        </motion.div>

        {/* Top Bento Row: Profile Summary + Education */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#0F294A]">
                  Profile Summary
                </h3>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                  Final-Year IS · ITS
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-7">
                {personalInfo.aboutSummary}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
              <div className="rounded-xl bg-slate-50 px-3.5 py-3">
                <p className="font-display text-lg font-extrabold text-[#0F294A]">
                  11
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Real-Case Projects
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 px-3.5 py-3">
                <p className="font-display text-lg font-extrabold text-[#0F294A]">
                  2 BUMN
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Enterprise Internships
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 px-3.5 py-3">
                <p className="font-display text-lg font-extrabold text-[#0F294A]">
                  21M+
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Organic Campaign Views
                </p>
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-sky-100/80 blur-2xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F294A] text-white shadow-xs">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    Education
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                    {educationInfo.institution}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm font-semibold text-[#0F294A]">
                {educationInfo.degree}
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span>{educationInfo.period}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Focus: {educationInfo.focus}
              </p>
            </div>

            <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200/80 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0F294A]">
                GPA: {educationInfo.gpa}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50/80 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                UNSW × Unilever · SAP Certified
              </span>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Certifications & Executive Training Section */}
        <CertificationsShowcase
          activeTrack={activeTrack}
          onVerifyCertificate={onVerifyCertificate}
        />

        {/* National Honors & Scholarships Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F294A]">
                National Honors, IP Recognition &amp; Scholarships
              </h3>
              <p className="text-xs text-slate-500">
                National competition medals, DJKI IP registration nomination,
                and merit scholarship
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {honorsAndAwards.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all duration-200 hover:border-sky-200 hover:bg-white hover:shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                      {item.year}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#0F294A] ring-1 ring-slate-200/80">
                      <BadgeCheck className="h-3 w-3 text-sky-500" />
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-bold leading-snug text-slate-900">
                    {item.title}
                  </p>
                </div>
                <p className="mt-2 text-[11px] leading-snug text-slate-500">
                  {item.issuer}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience & Leadership Track */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F294A]">
                Experience &amp; Leadership Track
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Enterprise internships, creative campaign leadership, and
                cross-functional organizational impact.
              </p>
            </div>

            {/* Animated Pill Tabs */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="inline-flex max-w-full shrink-0 flex-nowrap items-center overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-100/80 p-1"
            >
              {(
                [
                  {
                    id: 'all',
                    label: 'All Roles',
                    icon: Layers,
                    count: experiences.length,
                  },
                  {
                    id: 'internship',
                    label: 'Internships',
                    icon: Briefcase,
                    count: internshipCount,
                  },
                  {
                    id: 'leadership',
                    label: 'Leadership',
                    icon: Trophy,
                    count: leadershipCount,
                  },
                  {
                    id: 'organization',
                    label: 'Organization',
                    icon: Users,
                    count: organizationCount,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#0F294A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experienceActiveTab"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#0F294A] shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? 'bg-white/15 text-sky-200'
                          : 'bg-white text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'all' ? (
            <div className="mt-6 space-y-8">
              {/* Group 1: Enterprise Internships */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#0F294A] text-white">
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F294A]">
                    Enterprise Internships ({internshipCount})
                  </h4>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {experiences
                    .filter((e) => e.type === 'internship')
                    .map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="group relative flex flex-col justify-between rounded-2xl border border-blue-200/80 bg-gradient-to-b from-sky-50/45 to-[#F8FAFC]/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/80">
                              <Calendar className="h-3 w-3 text-sky-600" />
                              {exp.period}
                            </span>
                            <span className="rounded-md bg-[#0F294A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                              Internship · 0{idx + 1}
                            </span>
                          </div>

                          <h4 className="mt-4 font-display text-base font-bold text-[#0F294A]">
                            {exp.role}
                          </h4>
                          <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">
                            {exp.organization}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                            {exp.impact}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/60 pt-3">
                          {exp.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-md border border-sky-100 bg-white px-2 py-0.5 text-[10px] font-bold text-[#0F294A]"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>

                        {exp.documents && exp.documents.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {exp.documents.map((doc) => (
                              <a
                                key={doc.url}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#0F294A] shadow-2xs transition-colors hover:border-[#1D4ED8] hover:bg-sky-50"
                              >
                                <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" />
                                <span>{doc.label}</span>
                                <ExternalLink className="h-3 w-3 text-slate-400" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              {/* Group 2: Leadership (3) */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-[#1D4ED8]">
                    <Trophy className="h-3.5 w-3.5" />
                  </span>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F294A]">
                    Leadership ({leadershipCount})
                  </h4>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {experiences
                    .filter((e) => e.type === 'leadership')
                    .map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/90 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/80">
                              <Calendar className="h-3 w-3 text-sky-600" />
                              {exp.period}
                            </span>
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              0{idx + 1}
                            </span>
                          </div>

                          <h4 className="mt-4 font-display text-base font-bold text-[#0F294A]">
                            {exp.role}
                          </h4>
                          <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">
                            {exp.organization}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                            {exp.impact}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/60 pt-3">
                          {exp.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-md border border-sky-100 bg-sky-50/80 px-2 py-0.5 text-[10px] font-bold text-[#0F294A]"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>

                        {exp.links && exp.links.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {exp.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F294A] shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50"
                              >
                                {link.platform === 'instagram' ? (
                                  <Instagram className="h-3 w-3 text-[#1D4ED8]" />
                                ) : (
                                  <Youtube className="h-3 w-3 text-red-600" />
                                )}
                                <span>{link.label}</span>
                                <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              {/* Group 3: Organization (1) */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                    <Users className="h-3.5 w-3.5" />
                  </span>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F294A]">
                    Organization ({organizationCount})
                  </h4>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {experiences
                    .filter((e) => e.type === 'organization')
                    .map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/90 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/80">
                              <Calendar className="h-3 w-3 text-sky-600" />
                              {exp.period}
                            </span>
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              0{idx + 1}
                            </span>
                          </div>

                          <h4 className="mt-4 font-display text-base font-bold text-[#0F294A]">
                            {exp.role}
                          </h4>
                          <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">
                            {exp.organization}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                            {exp.impact}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/60 pt-3">
                          {exp.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-md border border-sky-100 bg-sky-50/80 px-2 py-0.5 text-[10px] font-bold text-[#0F294A]"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>

                        {exp.links && exp.links.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {exp.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F294A] shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50"
                              >
                                {link.platform === 'instagram' ? (
                                  <Instagram className="h-3 w-3 text-[#1D4ED8]" />
                                ) : (
                                  <Youtube className="h-3 w-3 text-red-600" />
                                )}
                                <span>{link.label}</span>
                                <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredExperiences.map((exp, idx) => (
                  <motion.div
                    layout
                    key={exp.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/90 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/80">
                          <Calendar className="h-3 w-3 text-sky-600" />
                          {exp.period}
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-base font-bold text-[#0F294A]">
                        {exp.role}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">
                        {exp.organization}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {exp.impact}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/60 pt-3">
                      {exp.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md border border-sky-100 bg-sky-50/80 px-2 py-0.5 text-[10px] font-bold text-[#0F294A]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {exp.documents && exp.documents.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.documents.map((doc) => (
                          <a
                            key={doc.url}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#0F294A] shadow-2xs transition-colors hover:border-[#1D4ED8] hover:bg-sky-50"
                          >
                            <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" />
                            <span>{doc.label}</span>
                            <ExternalLink className="h-3 w-3 text-slate-400" />
                          </a>
                        ))}
                      </div>
                    )}

                    {exp.links && exp.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F294A] shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50"
                          >
                            {link.platform === 'instagram' ? (
                              <Instagram className="h-3 w-3 text-[#1D4ED8]" />
                            ) : (
                              <Youtube className="h-3 w-3 text-red-600" />
                            )}
                            <span>{link.label}</span>
                            <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>

        {/* Skills Bento Grid (Balanced 2x2 Layout) */}
        <div className="mt-8">
          <div className="mb-4">
            <h3 className="font-display text-xl font-bold text-[#0F294A]">
              Core Competencies &amp; Toolkit
            </h3>
            <p className="text-xs text-slate-500">
              End-to-end capabilities spanning data engineering, BI dashboards,
              digital commerce, brand strategy, and UU PDP governance
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = skillIconMap[group.id];
              const isFeatured = Boolean(group.featured);
              return (
                <div
                  key={group.id}
                  className={
                    isFeatured
                      ? 'relative overflow-hidden rounded-2xl border border-[#0F294A]/20 bg-[#0F294A] p-6 text-white shadow-md'
                      : 'rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs'
                  }
                >
                  {isFeatured && (
                    <>
                      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
                      <div className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-sky-400/20 blur-2xl" />
                    </>
                  )}

                  <div className="relative z-10 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isFeatured
                          ? 'bg-white/10 text-sky-300 ring-1 ring-white/15'
                          : 'bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4
                        className={`font-display text-base font-bold ${
                          isFeatured ? 'text-white' : 'text-[#0F294A]'
                        }`}
                      >
                        {group.title}
                      </h4>
                      <p
                        className={`text-xs ${
                          isFeatured ? 'text-sky-200/80' : 'text-slate-500'
                        }`}
                      >
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={
                          isFeatured
                            ? 'rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-sky-50 backdrop-blur-xs transition-colors hover:border-sky-300/60 hover:bg-white/15'
                            : 'rounded-lg border border-sky-100 bg-sky-50/65 px-3 py-1.5 text-xs font-semibold text-[#0F294A] transition-colors hover:border-sky-300 hover:bg-sky-100/70'
                        }
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
