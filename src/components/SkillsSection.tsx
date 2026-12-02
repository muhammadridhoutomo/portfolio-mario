import { motion } from 'framer-motion';
import {
  BookOpen,
  Cpu,
  Handshake,
  HeartHandshake,
  Layers,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  hardSkills,
  softSkills,
  SoftSkillItem,
  softwareTools,
} from '../data/portfolioData';

const softSkillIconMap: Record<SoftSkillItem['icon'], typeof Lightbulb> = {
  Lightbulb,
  MessageSquare,
  Users,
  Handshake,
  ShieldCheck,
  BookOpen,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
};

export function SkillsSection() {
  return (
    <div className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-sky-500" />
          Core Capabilities
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Skills &amp; Tools
        </h2>
        <p className="mt-3 text-base text-slate-600">
          Core interpersonal strengths, analytical capabilities, and everyday
          production software powering data and brand execution.
        </p>
      </motion.div>

      {/* 3-Part Bento Grid */}
      <div className="space-y-6">
        {/* Top Row: 2 Columns (Soft Skills + Hard Skills) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Soft Skills (6 items) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F294A]">
                    Soft Skills
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Leadership, Collaboration &amp; Work Ethic
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
                {softSkills.length}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {softSkills.map((item) => {
                const Icon = softSkillIconMap[item.icon];
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/75 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/60 hover:shadow-xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#1D4ED8] shadow-2xs ring-1 ring-slate-200/70">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-[#0F294A]">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Card: Hard Skills (9 items) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1D4ED8] ring-1 ring-sky-100">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F294A]">
                    Hard Skills
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Data Analytics, BI &amp; Brand Marketing
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
                {hardSkills.length}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-xl border border-sky-200/80 bg-sky-50/75 px-4 py-2.5 text-sm font-semibold text-[#0F294A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-sky-100/75 hover:shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Row (Full-Width Card): Software & Tools (11 items) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F294A] text-sky-300 shadow-xs">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F294A]">
                  Software &amp; Tools
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Hover any tool to inspect how I apply it across analytics,
                  design, and delivery.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-semibold text-[#0F294A]">
              {softwareTools.length} Tools
            </span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {softwareTools.map((tool) => (
              <motion.div
                key={tool.id}
                variants={itemVariants}
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                tabIndex={0}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/80 px-3.5 py-5 text-center transition-colors duration-200 hover:border-sky-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                {/* Hover Tooltip Above Tile */}
                <div
                  role="tooltip"
                  className="pointer-events-none absolute -top-2 left-1/2 z-30 w-48 -translate-x-1/2 -translate-y-full rounded-xl bg-[#0F294A] px-3.5 py-2 text-center text-xs font-medium leading-snug text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-[calc(100%+4px)] group-hover:opacity-100 group-focus:-translate-y-[calc(100%+4px)] group-focus:opacity-100"
                >
                  {tool.description}
                  <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#0F294A]" />
                </div>

                {/* Brand Logo */}
                <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-white p-2.5 shadow-2xs ring-1 ring-slate-200/70">
                  <img
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                {/* Tool Name */}
                <span className="mt-3 text-sm font-bold leading-snug text-[#0F294A]">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
