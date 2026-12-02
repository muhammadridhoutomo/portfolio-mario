import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onShowToast: (message: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact Me' },
];

export function Navbar({ onShowToast }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const activeSectionRef = useRef('home');
  const isScrolledRef = useRef(false);
  const clickLockUntilRef = useRef(0);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let rafId: number | null = null;

    const evaluateScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;

      const nextScrolled = scrollY > 16;
      if (nextScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      if (Date.now() < clickLockUntilRef.current) {
        return;
      }

      let nextSection = navItems[0].id;
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        nextSection = navItems[navItems.length - 1].id;
      } else {
        const scrollPos = scrollY + 160;
        for (let i = navItems.length - 1; i >= 0; i--) {
          const section = document.getElementById(navItems[i].id);
          if (section && section.offsetTop <= scrollPos) {
            nextSection = navItems[i].id;
            break;
          }
        }
      }

      if (nextSection !== activeSectionRef.current) {
        activeSectionRef.current = nextSection;
        setActiveSection(nextSection);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    evaluateScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleNavClick = (id: string) => {
    clickLockUntilRef.current = Date.now() + 750;
    activeSectionRef.current = id;
    setActiveSection(id);
    setMobileOpen(false);
  };

  const handleDownloadPortfolio = async () => {
    try {
      const response = await fetch(personalInfo.portfolioUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a');
        link.href = personalInfo.portfolioUrl;
        link.download = personalInfo.portfolioFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onShowToast('Downloading Portfolio PDF...');
      } else {
        onShowToast(
          `Place your Portfolio PDF at public${personalInfo.portfolioUrl} to activate instant downloads.`
        );
      }
    } catch {
      onShowToast(
        `Place your Portfolio PDF at public${personalInfo.portfolioUrl} to activate instant downloads.`
      );
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Top Scroll Progress Bar (GPU composited, zero main-thread jank) */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#0F294A] via-[#1D4ED8] to-[#0EA5E9] will-change-transform"
      />

      <div
        className={`transition-colors duration-200 ${
          isScrolled
            ? 'border-b border-slate-200/80 bg-white/92 shadow-sm shadow-slate-900/5 backdrop-blur-md'
            : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Mark */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F294A] font-display text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              MR
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold leading-tight text-[#0F294A]">
                Muhammad Ridho
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Mario · IS ITS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0F294A]'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-[#0F294A]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0EA5E9] transition-all duration-200 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={handleDownloadPortfolio}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#0F294A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              <Download className="h-4 w-4" />
              <span>Download Portfolio</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0F294A] transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-sky-50 text-[#1D4ED8]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F294A]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="mt-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      handleDownloadPortfolio();
                    }}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Portfolio</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
