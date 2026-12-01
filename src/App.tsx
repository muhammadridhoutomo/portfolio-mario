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
  executiveCertifications,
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
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [selectedCertId, setSelectedCertId] = useState<
    ExecutiveCertification['id'] | null
  >(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const orderedCaseStudies = useMemo(
    () => getSortedCaseStudies(activeTrack),
    [activeTrack]
  );

  const selectedProject = useMemo(
    () =>
      selectedProjectId
        ? orderedCaseStudies.find((item) => item.id === selectedProjectId) ??
          null
        : null,
    [selectedProjectId, orderedCaseStudies]
  );

  const selectedCertificate = useMemo(
    () =>
      selectedCertId
        ? executiveCertifications.find((cert) => cert.id === selectedCertId) ??
          null
        : null,
    [selectedCertId]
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

  const handleSelectProject = useCallback((project: CaseStudy) => {
    setSelectedProjectId(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleSelectCertificate = useCallback(
    (cert: ExecutiveCertification) => {
      setSelectedCertId(cert.id);
    },
    []
  );

  const handleCloseCertificateModal = useCallback(() => {
    setSelectedCertId(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProjectId) return;
      const currentIdx = orderedCaseStudies.findIndex(
        (item) => item.id === selectedProjectId
      );
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % orderedCaseStudies.length
          : (currentIdx - 1 + orderedCaseStudies.length) %
            orderedCaseStudies.length;
      setSelectedProjectId(orderedCaseStudies[nextIdx].id);
    },
    [selectedProjectId, orderedCaseStudies]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onShowToast={handleShowToast} />

      <main>
        <HeroSection activeTrack={activeTrack} />
        <AboutSection
          activeTrack={activeTrack}
          onVerifyCertificate={handleSelectCertificate}
        />
        <PortfolioSection
          activeTrack={activeTrack}
          onSelectProject={handleSelectProject}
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
