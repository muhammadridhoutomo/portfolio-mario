import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  LayoutGrid,
  Sparkles,
  SquareSplitHorizontal,
} from 'lucide-react';
import {
  CaseStudy,
  getSortedCaseStudies,
  portfolioCategories,
  PortfolioTrack,
  ProjectCategory,
} from '../data/portfolioData';
import { SmartImage } from './SmartImage';

interface PortfolioSectionProps {
  activeTrack: PortfolioTrack;
  onSelectProject: (project: CaseStudy) => void;
}

const categoryBadgeStyles: Record<ProjectCategory, string> = {
  'Professional Works': 'border-blue-200 bg-blue-50 text-[#0F294A]',
  'Data Analytics': 'border-sky-200 bg-sky-50 text-sky-800',
  'Marketing & Strategy': 'border-indigo-200 bg-indigo-50 text-[#1D4ED8]',
  Competition: 'border-amber-200 bg-amber-50 text-amber-900',
};

export function PortfolioSection({
  activeTrack,
  onSelectProject,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');
  const [layoutMode, setLayoutMode] = useState<'carousel' | 'grid'>('carousel');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const sliderRef = useRef<HTMLDivElement | null>(null);

  const orderedProjects = useMemo(
    () => getSortedCaseStudies(activeTrack),
    [activeTrack]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: orderedProjects.length };
    for (const project of orderedProjects) {
      counts[project.category] = (counts[project.category] || 0) + 1;
    }
    return counts;
  }, [orderedProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return orderedProjects;
    return orderedProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, orderedProjects]);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);

    const pageWidth = el.clientWidth || 1;
    const pages = Math.max(1, Math.ceil((el.scrollWidth - 8) / pageWidth));
    setTotalPages(pages);

    if (maxScroll <= 8) {
      setActivePage(0);
    } else {
      const progress = el.scrollLeft / maxScroll;
      setActivePage(Math.min(pages - 1, Math.round(progress * (pages - 1))));
    }
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    const timer = window.setTimeout(updateScrollState, 60);
    return () => window.clearTimeout(timer);
  }, [selectedCategory, layoutMode, filteredProjects.length, updateScrollState]);

  useEffect(() => {
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByPage = (direction: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const step = el.clientWidth + 24;
    const target =
      direction === 'next' ? el.scrollLeft + step : el.scrollLeft - step;
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const scrollToPage = (pageIndex: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (totalPages <= 1) return;
    const target =
      pageIndex === totalPages - 1
        ? maxScroll
        : pageIndex * (el.clientWidth + 24);
    el.scrollTo({ left: Math.min(target, maxScroll), behavior: 'smooth' });
  };

  const renderProjectCard = (project: CaseStudy, isCarousel: boolean) => (
    <article
      key={project.id}
      onClick={() => onSelectProject(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open case study ${project.number}: ${project.title}`}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/90 hover:shadow-xl hover:shadow-slate-900/8 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 ${
        isCarousel
          ? 'w-[86%] shrink-0 snap-start sm:w-[72%] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]'
          : ''
      }`}
    >
      {/* Project Visual Header */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0">
          <SmartImage
            src={project.image}
            alt={project.title}
            label={project.imageLabel}
            variant="project"
            categoryBadge={project.category}
            projectNumber={project.number}
            objectPosition={project.pdfPreview ? 'top' : 'center'}
            className="h-full w-full"
          />
        </div>
        {/* Floating Number & Category Badges */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 flex flex-wrap items-center gap-1.5 pr-3">
          <span className="rounded-lg bg-[#0F294A]/90 px-2.5 py-1 font-mono text-xs font-bold text-white shadow-xs backdrop-blur-sm">
            {project.number}
          </span>
          <span
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold shadow-xs backdrop-blur-sm ${categoryBadgeStyles[project.category]}`}
          >
            {project.category}
          </span>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/95 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
              Live App
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span className="truncate">{project.organization}</span>
          <span className="shrink-0 font-mono text-[11px] text-slate-400">
            {project.year}
          </span>
        </div>

        {/* Special Award / HaKI Badge */}
        {project.specialBadge && (
          <div className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-lg border border-amber-200/90 bg-amber-50/85 px-2.5 py-1 text-[11px] font-bold text-amber-900">
            <Award className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span className="line-clamp-1">{project.specialBadge}</span>
          </div>
        )}

        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#1D4ED8]">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {project.tagline}
        </p>

        {/* Highlight Metric Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.highlightMetrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center gap-1 rounded-full border border-sky-200/80 bg-sky-50/80 px-2.5 py-1 text-[11px] font-semibold text-[#0F294A]"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-sky-500" />
              {metric}
            </span>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {/* Footer CTA */}
        <div className="mt-auto pt-5">
          <span className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 px-4 py-2.5 text-xs font-bold text-[#0F294A] transition-all duration-200 group-hover:border-[#0F294A] group-hover:bg-[#0F294A] group-hover:text-white">
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <section id="portfolio" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <FolderKanban className="h-3.5 w-3.5 text-sky-500" />
              Featured Portfolio
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Selected Case Studies &amp; Quantified Impact
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Click any project card to explore the full breakdown, from
              business context and methodology to quantitative metrics and
              impact.
            </p>
          </motion.div>

          {/* Filter Bar + Carousel Controls */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-100/80 p-1.5 no-scrollbar"
            >
              {portfolioCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#0F294A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{
                          duration: 0.2,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                        className="absolute inset-0 rounded-lg bg-[#0F294A] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{cat.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                          isActive
                            ? 'bg-white/15 text-sky-200'
                            : 'bg-white text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Controls: View Toggle + Prev/Next Arrows */}
            <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
              {filteredProjects.length > 3 && (
                <button
                  type="button"
                  onClick={() =>
                    setLayoutMode((prev) =>
                      prev === 'carousel' ? 'grid' : 'carousel'
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F294A] transition-colors hover:border-sky-300 hover:bg-sky-50"
                >
                  {layoutMode === 'carousel' ? (
                    <>
                      <LayoutGrid className="h-3.5 w-3.5 text-sky-600" />
                      <span>View All ({filteredProjects.length})</span>
                    </>
                  ) : (
                    <>
                      <SquareSplitHorizontal className="h-3.5 w-3.5 text-sky-600" />
                      <span>Slider View</span>
                    </>
                  )}
                </button>
              )}

              {layoutMode === 'carousel' && filteredProjects.length > 3 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollByPage('prev')}
                    disabled={!canScrollLeft}
                    aria-label="Previous projects"
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                      canScrollLeft
                        ? 'cursor-pointer border-slate-200 bg-white text-[#0F294A] hover:border-[#0F294A] hover:bg-[#0F294A] hover:text-white'
                        : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByPage('next')}
                    disabled={!canScrollRight}
                    aria-label="Next projects"
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                      canScrollRight
                        ? 'cursor-pointer border-[#0F294A] bg-[#0F294A] text-white shadow-xs hover:bg-[#1D4ED8] hover:border-[#1D4ED8]'
                        : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300'
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Portfolio Cards (3-Card Horizontal Slider or Expanded Grid) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${layoutMode}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="mt-8"
          >
            {layoutMode === 'carousel' ? (
              <>
                <div
                  ref={sliderRef}
                  onScroll={updateScrollState}
                  className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-1 scroll-smooth"
                >
                  {filteredProjects.map((project) =>
                    renderProjectCard(project, true)
                  )}
                </div>

                {/* Pagination Dots & Hint */}
                {totalPages > 1 && (
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Swipe or use arrows to browse all{' '}
                      <span className="font-semibold text-[#0F294A]">
                        {filteredProjects.length} projects
                      </span>
                    </p>
                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }).map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => scrollToPage(idx)}
                          aria-label={`Go to page ${idx + 1}`}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                            activePage === idx
                              ? 'w-7 bg-[#0F294A]'
                              : 'w-2 bg-slate-300 hover:bg-slate-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) =>
                  renderProjectCard(project, false)
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
