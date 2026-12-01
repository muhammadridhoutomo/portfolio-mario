import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { Toast } from './components/Toast';
import {
  CaseStudy,
  ExecutiveCertification,
  getSortedCaseStudies,
  PortfolioTrack,
} from './data/portfolioData';

function readTrackFromUrl(): PortfolioTrack {
  if (typeof window === 'undefined') return 'all';
  const param = new URLSearchParams(window.location.search)
    .get('track')
    ?.toLowerCase();
  if (param === 'data') return 'data';
  if (param === 'marketing') return 'marketing';
  return 'all';
}

export function App() {
  const [activeTrack, setActiveTrack] = useState<PortfolioTrack>(() =>
    readTrackFromUrl()
  );
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [selectedCertificate, setSelectedCertificate] =
    useState<ExecutiveCertification | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const orderedCaseStudies = useMemo(
    () => getSortedCaseStudies(activeTrack),
    [activeTrack]
  );

  useEffect(() => {
    const handlePopState = () => {
      setActiveTrack(readTrackFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleCloseCertificateModal = useCallback(() => {
    setSelectedCertificate(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIdx = orderedCaseStudies.findIndex(
        (item) => item.id === selectedProject.id
      );
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % orderedCaseStudies.length
          : (currentIdx - 1 + orderedCaseStudies.length) %
            orderedCaseStudies.length;
      setSelectedProject(orderedCaseStudies[nextIdx]);
    },
    [selectedProject, orderedCaseStudies]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onShowToast={handleShowToast} />

      <main>
        <HeroSection activeTrack={activeTrack} />
        <AboutSection
          activeTrack={activeTrack}
          onVerifyCertificate={setSelectedCertificate}
        />
        <PortfolioSection
          activeTrack={activeTrack}
          onSelectProject={setSelectedProject}
        />
        <ContactSection onShowToast={handleShowToast} />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={handleCloseCertificateModal}
        onShowToast={handleShowToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
