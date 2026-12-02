import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  X,
  Youtube,
} from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';
import { SmartImage } from './SmartImage';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [project?.id]);

  const gallerySlides = project
    ? project.gallery.length > 0
      ? project.gallery
      : [
          {
            src: project.image,
            label: project.imageLabel,
            caption: project.tagline,
          },
        ]
    : [];

  const goToPrevSlide = () => {
    if (gallerySlides.length <= 1) return;
    setActiveGalleryIdx(
      (prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length
    );
  };

  const goToNextSlide = () => {
    if (gallerySlides.length <= 1) return;
    setActiveGalleryIdx((prev) => (prev + 1) % gallerySlides.length);
  };

  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  const activeSlide = gallerySlides[activeGalleryIdx] ?? null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#0F294A] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    CASE #{project.number}
                  </span>
                  <span className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
                    {project.category}
                  </span>
                  {project.categoryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-xs font-medium text-slate-500">
                    {project.organization} · {project.year}
                  </span>
                </div>

                {project.specialBadge && (
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900">
                    <Award className="h-3.5 w-3.5 text-amber-600" />
                    <span>{project.specialBadge}</span>
                  </div>
                )}

                <h2
                  id="case-study-modal-title"
                  className="mt-2 font-display text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="custom-scrollbar flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Tagline Lead */}
              <p className="text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
                {project.tagline}
              </p>

              {/* Embedded PDF Document Viewer (when pdfPreview is configured) */}
              {project.pdfPreview ? (
                <div className="mt-5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <div className="w-full bg-slate-100">
                      <iframe
                        src={`${project.pdfPreview.url}#view=FitH`}
                        title={project.pdfPreview.label}
                        className="h-[460px] w-full sm:h-[520px]"
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-2.5 border-t border-slate-100 bg-slate-50/90 px-4 py-3 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                        <FileText className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                        <span className="font-semibold text-[#0F294A]">
                          {project.pdfPreview.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <a
                          href={project.pdfPreview.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-[11px] font-bold text-[#0F294A] transition-colors hover:border-[#1D4ED8] hover:bg-sky-100"
                        >
                          <span>Open Fullscreen</span>
                          <ExternalLink className="h-3 w-3 text-[#1D4ED8]" />
                        </a>
                        <a
                          href={project.pdfPreview.url}
                          download={project.pdfPreview.filename}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F294A] px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                          <Download className="h-3 w-3 text-sky-300" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Smooth Continuous Sliding Image Gallery */
                activeSlide && (
                <div className="mt-5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900/5">
                      <motion.div
                        animate={{ x: `-${activeGalleryIdx * 100}%` }}
                        transition={{
                          type: 'spring',
                          stiffness: 240,
                          damping: 30,
                          mass: 0.85,
                        }}
                        drag={gallerySlides.length > 1 ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -50 || info.velocity.x < -400) {
                            goToNextSlide();
                          } else if (
                            info.offset.x > 50 ||
                            info.velocity.x > 400
                          ) {
                            goToPrevSlide();
                          }
                        }}
                        className={`flex h-full w-full will-change-transform ${
                          gallerySlides.length > 1
                            ? 'cursor-grab active:cursor-grabbing'
                            : ''
                        }`}
                      >
                        {gallerySlides.map((slot) => (
                          <div
                            key={slot.src}
                            className="h-full min-w-full shrink-0"
                          >
                            <SmartImage
                              src={slot.src}
                              alt={slot.label}
                              label={slot.label}
                              variant="project"
                              categoryBadge={project.category}
                              projectNumber={project.number}
                              className="h-full w-full"
                              eager
                              disableHoverZoom
                            />
                          </div>
                        ))}
                      </motion.div>

                      {gallerySlides.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={goToPrevSlide}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/60 text-white shadow-md backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#0F294A] active:scale-95"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={goToNextSlide}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/60 text-white shadow-md backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#0F294A] active:scale-95"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                          <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                            {activeGalleryIdx + 1} / {gallerySlides.length}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-col justify-between gap-2.5 border-t border-slate-100 bg-slate-50/90 px-4 py-3 sm:flex-row sm:items-center">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={activeSlide.src}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="text-xs font-medium text-slate-600"
                        >
                          <span className="font-semibold text-[#0F294A]">
                            {activeSlide.label}:
                          </span>{' '}
                          {activeSlide.caption}
                        </motion.p>
                      </AnimatePresence>

                      {gallerySlides.length > 1 && (
                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          {gallerySlides.map((slot, index) => (
                            <button
                              key={slot.src}
                              type="button"
                              onClick={() => setActiveGalleryIdx(index)}
                              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 ${
                                activeGalleryIdx === index
                                  ? 'bg-[#0F294A] text-white shadow-2xs'
                                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {index + 1}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                )
              )}

              {/* Key Metrics Cards Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metricCards.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-sky-100 bg-gradient-to-br from-sky-50/70 to-white p-3.5 shadow-2xs"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-extrabold text-[#0F294A]">
                      {metric.value}
                    </p>
                    {metric.detail && (
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                        {metric.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Background & Objectives */}
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <Briefcase className="h-4 w-4 text-[#1D4ED8]" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Background
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.background}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <Target className="h-4 w-4 text-sky-600" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Objectives
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {project.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Methodology / Workflow Pipeline */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-2 text-[#0F294A]">
                  <Layers className="h-4 w-4 text-[#1D4ED8]" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                    Methodology &amp; End-to-End Workflow
                  </h3>
                </div>
                <ol className="mt-4 space-y-3">
                  {project.methodologySteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/75 px-3.5 py-2.5"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0F294A] font-mono text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Key Features / Proposed Solutions (if present) */}
              {project.highlightsList && project.highlightsList.length > 0 && (
                <div className="mt-6 rounded-2xl border border-sky-200/80 bg-sky-50/45 p-5">
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <Sparkles className="h-4 w-4 text-sky-600" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      {project.highlightsSectionTitle ?? 'Key Solutions'}
                    </h3>
                  </div>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.highlightsList.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-white bg-white/90 p-3 text-sm leading-relaxed text-slate-700 shadow-2xs"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Metrics / Analytical Summary & Impact */}
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <BarChart3 className="h-4 w-4 text-sky-600" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Key Metrics &amp; Results Summary
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.keyMetricsSummary}
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-[#0F294A] p-5 text-white">
                  <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-sky-300">
                      <TrendingUp className="h-4 w-4" />
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                        Measurable Impact
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-sky-50/95">
                      {project.impact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Role & Tech Stack */}
              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <UserCheck className="h-4 w-4 text-[#1D4ED8]" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      My Role
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.role}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[#0F294A]">
                    <Cpu className="h-4 w-4 text-sky-600" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                      Tech Stack &amp; Methods
                    </h3>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0F294A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Reports, Certificates, Video & Live App Link (if attached) */}
              {((project.documents && project.documents.length > 0) ||
                project.liveUrl ||
                project.youtubeUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Links &amp; Documents:
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Globe className="h-3.5 w-3.5 text-sky-300" />
                      <span>Open Live Website</span>
                      <ExternalLink className="h-3 w-3 text-sky-200" />
                    </a>
                  )}
                  {project.youtubeUrl && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/85 px-3.5 py-2 text-xs font-bold text-red-900 transition-colors hover:border-red-400 hover:bg-red-100"
                    >
                      <Youtube className="h-3.5 w-3.5 text-red-600" />
                      <span>Watch on YouTube</span>
                      <ExternalLink className="h-3 w-3 text-red-500" />
                    </a>
                  )}
                  {project.documents?.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2 text-xs font-bold text-[#0F294A] transition-colors hover:border-[#1D4ED8] hover:bg-sky-100"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      <span>{doc.label}</span>
                      <ExternalLink className="h-3 w-3 text-slate-500" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer with Prev/Next Navigation */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/90 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F294A] transition-colors hover:border-sky-300 hover:bg-sky-50"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="hidden text-xs text-slate-500 sm:inline">
                Press{' '}
                <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold">
                  ESC
                </kbd>{' '}
                to close
              </span>

              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Next Case Study</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
