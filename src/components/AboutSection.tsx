import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Layers,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  achievements,
  educationInfo,
  organizationalExperiences,
  personalInfo,
  professionalExperiences,
  skillsData,
} from '../data/portfolioData';

type ExperienceTab = 'professional' | 'organizational';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('professional');

  const currentExperiences =
    activeTab === 'professional'
      ? professionalExperiences
      : organizationalExperiences;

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
            About Me
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Analytical Precision Meets Strategic Execution
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Combining Information Systems engineering, data-driven intelligence,
            and creative brand problem solving across enterprise and national arenas.
          </p>
        </motion.div>

        {/* Top Bento Grid: Bio + Education & Achievements */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#0F294A]">
                  Profile Summary
                </h3>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                  Final-Year IS · ITS
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-7">
                {personalInfo.bio}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
              <div className="rounded-xl bg-slate-50 px-3.5 py-3">
                <p className="font-display text-lg font-extrabold text-[#0F294A]">
                  09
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
                  5+ Roles
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Cross-Func Leadership
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education + Achievements Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-100/80 blur-2xl" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F294A] text-white shadow-xs">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                    Education
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                    {educationInfo.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {educationInfo.degree} ({educationInfo.period})
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-sky-200/80 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0F294A]">
                    <span>GPA: {educationInfo.gpa}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Achievements Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="flex-1 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
                  <Trophy className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-bold text-[#0F294A]">
                  National Achievements
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 transition-colors hover:border-sky-200 hover:bg-sky-50/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                        {item.year}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0F294A] shadow-2xs ring-1 ring-slate-200/70">
                        <Award className="h-3 w-3 text-sky-500" />
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Experience Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F294A]">
                Experience &amp; Leadership Track
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Toggle between enterprise internships, creative works, and campus
                leadership roles.
              </p>
            </div>

            {/* Animated Pill Tabs */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="inline-flex rounded-xl border border-slate-200/80 bg-slate-100/80 p-1"
            >
              {(
                [
                  {
                    id: 'professional',
                    label: 'Professional Works',
                    icon: Briefcase,
                    count: professionalExperiences.length,
                  },
                  {
                    id: 'organizational',
                    label: 'Organizational & Leadership',
                    icon: Users,
                    count: organizationalExperiences.length,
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
                    className={`relative flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#0F294A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experienceActiveTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#0F294A] shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4" />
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

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {currentExperiences.map((exp, idx) => (
                <div
                  key={`${exp.organization}-${exp.role}`}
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
                    {exp.highlight && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {exp.highlight}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Skills Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Hard Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F294A]">
                  Hard Skills
                </h3>
                <p className="text-xs text-slate-500">
                  Analytics, BI &amp; Brand Marketing
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillsData.hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-sky-100 bg-sky-50/70 px-3 py-1.5 text-xs font-semibold text-[#0F294A] transition-colors hover:border-sky-300 hover:bg-sky-100/70"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0F294A] ring-1 ring-blue-100">
                <HeartHandshake className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F294A]">
                  Soft Skills
                </h3>
                <p className="text-xs text-slate-500">Leadership &amp; Ethos</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillsData.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Software & Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="relative overflow-hidden rounded-2xl border border-[#0F294A]/15 bg-[#0F294A] p-6 text-white shadow-sm lg:col-span-4"
          >
            <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-sky-400/20 blur-2xl" />

            <div className="relative z-10 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/15">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Software &amp; Tech Stack
                </h3>
                <p className="text-xs text-sky-200/80">
                  Production Tools &amp; Platforms
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-4 flex flex-wrap gap-2">
              {skillsData.techStack.map((item) => (
                <span
                  key={item.name}
                  title={item.group}
                  className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-sky-50 backdrop-blur-xs transition-colors hover:border-sky-300/60 hover:bg-white/15"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
