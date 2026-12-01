import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  ChevronDown,
  Database,
  ExternalLink,
  Globe,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  ExecutiveCertification,
  getOrderedCertifications,
  PortfolioTrack,
} from '../data/portfolioData';

interface CertificationsShowcaseProps {
  activeTrack: PortfolioTrack;
  onVerifyCertificate: (cert: ExecutiveCertification) => void;
}

export function CertificationsShowcase({
  activeTrack,
  onVerifyCertificate,
}: CertificationsShowcaseProps) {
  const [expandedByCard, setExpandedByCard] = useState<
    Record<string, number | null>
  >({
    'unsw-unilever': 0,
    'sap-s4hana': 0,
  });
  const orderedCerts = getOrderedCertifications(activeTrack);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F294A] text-sky-300 shadow-xs">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F294A]">
              Certifications &amp; Executive Training
            </h3>
            <p className="mt-0.5 text-sm text-slate-600">
              Formal international executive marketing education paired with
              enterprise SAP ERP certification.
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0F294A]">
          <Sparkles className="h-3.5 w-3.5 text-sky-500" />
          Dual-Certified: Brand + Enterprise ERP
        </span>
      </div>

      {/* 2-Column Structured Cards */}
      <motion.div layout className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {orderedCerts.map((cert) => {
          const isUnsw = cert.id === 'unsw-unilever';
          const isFeaturedForTrack =
            activeTrack !== 'all' && cert.primaryTrack === activeTrack;

          return (
            <motion.article
              layout
              key={cert.id}
              transition={{ duration: 0.3 }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-200 ${
                isFeaturedForTrack
                  ? 'border-[#1D4ED8]/60 bg-gradient-to-b from-sky-50/55 via-white to-white shadow-md ring-2 ring-sky-200/70'
                  : isUnsw
                    ? 'border-sky-200/90 bg-gradient-to-b from-sky-50/35 via-white to-white shadow-xs hover:border-sky-300 hover:shadow-md'
                    : 'border-slate-200/90 bg-[#F8FAFC]/70 shadow-xs hover:border-sky-200 hover:bg-white hover:shadow-md'
              }`}
            >
              {/* Subtle top ambient accent */}
              <div
                className={`pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full blur-2xl ${
                  isUnsw ? 'bg-sky-200/45' : 'bg-blue-200/35'
                }`}
              />

              <div className="relative z-10">
                {/* Top Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                        isUnsw
                          ? 'bg-[#0F294A] text-white'
                          : 'border border-blue-200 bg-blue-50 text-[#0F294A]'
                      }`}
                    >
                      {isUnsw ? (
                        <Globe className="h-3.5 w-3.5 text-sky-300" />
                      ) : (
                        <Database className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      )}
                      {cert.trackTag}
                    </span>

                    {isFeaturedForTrack && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-100/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F294A]">
                        Featured Credential
                      </span>
                    )}
                  </div>

                  {/* Distinction Pill */}
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                    {cert.distinctionBadge}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h4 className="mt-4 font-display text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
                  {cert.title}
                </h4>
                <p className="mt-1 text-sm font-bold text-[#1D4ED8]">
                  {cert.issuer}
                </p>

                {/* Metadata Row */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                    <Calendar className="h-3.5 w-3.5 text-sky-600" />
                    {cert.date}
                  </span>
                  {cert.distinctionSubtext && (
                    <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      {cert.distinctionBadge} ({cert.distinctionSubtext})
                    </span>
                  )}
                </div>

                {cert.facilitator && (
                  <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600">
                    <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                    <span>
                      <strong className="font-semibold text-slate-800">
                        Facilitator:
                      </strong>{' '}
                      {cert.facilitator}
                    </span>
                  </p>
                )}

                {/* Summary */}
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {cert.summary}
                </p>

                {/* Extra Data Relevance Callout when in Data track */}
                {activeTrack === 'data' && cert.dataRelevanceNote && (
                  <div className="mt-3 rounded-xl border border-sky-200/80 bg-sky-50/75 px-3.5 py-2.5 text-xs leading-relaxed text-[#0F294A]">
                    <strong className="font-bold text-[#1D4ED8]">
                      Data &amp; Governance Relevance:
                    </strong>{' '}
                    {cert.dataRelevanceNote}
                  </div>
                )}

                {/* Expandable Core Competencies Accordion (UNSW Card) */}
                {cert.competencyModules && cert.competencyModules.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                      <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                      Core Competencies Covered
                    </p>
                    <div className="space-y-2">
                      {cert.competencyModules.map((mod, idx) => {
                        const isOpen = expandedByCard[cert.id] === idx;
                        return (
                          <div
                            key={mod.title}
                            className="overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-colors hover:border-sky-200"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedByCard((prev) => ({
                                  ...prev,
                                  [cert.id]: isOpen ? null : idx,
                                }))
                              }
                              aria-expanded={isOpen}
                              className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-100 font-mono text-[10px] font-bold text-[#0F294A]">
                                  0{idx + 1}
                                </span>
                                <span className="truncate text-xs font-bold text-slate-900">
                                  {mod.title}
                                </span>
                              </div>
                              <ChevronDown
                                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                                }`}
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-slate-100 bg-slate-50/70 px-3.5 pb-3 pt-2.5">
                                    <p className="text-xs leading-relaxed text-slate-600">
                                      {mod.details}
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                                      {mod.tags.map((tag) => (
                                        <span
                                          key={tag}
                                          className="rounded-md border border-sky-200/80 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0F294A]"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Competency Pills (SAP Card) */}
                {cert.skillPills && cert.skillPills.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                      Key Capabilities Verified
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skillPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F294A]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Action */}
              <div className="relative z-10 mt-6 border-t border-slate-100 pt-4">
                {cert.certificateUrl ? (
                  <button
                    type="button"
                    onClick={() => onVerifyCertificate(cert)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md sm:w-auto"
                  >
                    <BadgeCheck className="h-4 w-4 text-sky-300" />
                    <span>Verify Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600">
                    <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" />
                    <span>SAP University Alliances Verified Credential</span>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
