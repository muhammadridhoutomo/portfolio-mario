import { useCallback, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { Toast } from './components/Toast';
import { CaseStudy, caseStudies } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIdx = caseStudies.findIndex(
        (item) => item.id === selectedProject.id
      );
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % caseStudies.length
          : (currentIdx - 1 + caseStudies.length) % caseStudies.length;
      setSelectedProject(caseStudies[nextIdx]);
    },
    [selectedProject]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onShowToast={handleShowToast} />

      <main>
        <HeroSection />
        <AboutSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ContactSection onShowToast={handleShowToast} />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
