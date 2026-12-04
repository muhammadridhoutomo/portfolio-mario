import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  UserCheck,
  X,
} from 'lucide-react';
import { ExecutiveCertification, personalInfo } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: ExecutiveCertification | null;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export function CertificateModal({
  certificate,
  onClose,
  onShowToast,
}: CertificateModalProps) {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (!certificate?.certificateUrl) {
      setPdfAvailable(false);
      return;
    }

    let cancelled = false;
    setPdfAvailable(null);

    fetch(certificate.certificateUrl, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!cancelled) {
          setPdfAvailable(res.ok && !contentType.includes('text/html'));
        }
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  const handleDownloadPdf = () => {
    if (!certificate?.certificateUrl || !certificate.certificateFilename) return;
    if (pdfAvailable) {
      const link = document.createElement('a');
      link.href = certificate.certificateUrl;
      link.download = certificate.certificateFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onShowToast('Downloading official certificate PDF...');
    } else {
      onShowToast(
        `Place your certificate PDF at public${certificate.certificateUrl} to enable instant viewing and download.`
      );
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-[#0F294A] px-6 py-5 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/30">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {certificate.distinctionBadge}
                  </span>
                  <span className="text-xs font-medium text-sky-200/90">
                    {certificate.trackTag}
                  </span>
                </div>
                <h2
                  id="certificate-modal-title"
                  className="mt-2 font-display text-lg font-extrabold leading-snug sm:text-xl"
                >
                  {certificate.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-sky-300">
                  {certificate.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate verification modal"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-sky-100 transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-6">
              {/* Credential Details Box */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Recipient
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F294A]">
                    {personalInfo.fullName}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Completion Date
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                    <Calendar className="h-4 w-4 text-sky-600" />
                    {certificate.date}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Final Assessment Result
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                    <Award className="h-4 w-4" />
                    {certificate.distinctionBadge}
                  </p>
                </div>
                {certificate.facilitator && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Program Facilitator
                    </p>
                    <p className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-slate-700">
                      <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                      <span>{certificate.facilitator}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* PDF Preview or Graceful File Slot */}
              {certificate.certificateUrl && (
                <div className="mt-5">
                  {pdfAvailable ? (
                    <>
                      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:block">
                        <iframe
                          src={certificate.certificateUrl}
                          title={certificate.title}
                          className="h-72 w-full"
                        />
                      </div>
                      <a
                        href={certificate.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-left transition-colors hover:bg-sky-100/70 sm:hidden"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs ring-1 ring-sky-100">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#0F294A]">
                              Official Certificate Ready
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-600">
                              Tap to open full PDF document
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      </a>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-sky-300 bg-sky-50/50 p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs ring-1 ring-sky-100">
                        <FileText className="h-6 w-6" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-[#0F294A]">
                        Official Certificate PDF Slot Ready
                      </p>
                      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600">
                        Drop your renamed UNSW certificate PDF into the path
                        below to enable embedded preview and one-click download:
                      </p>
                      <code className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F294A]">
                        public{certificate.certificateUrl}
                      </code>
                    </div>
                  )}
                </div>
              )}

              {/* Modules Covered Summary */}
              {certificate.competencyModules && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                    Verified Curriculum Modules
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {certificate.competencyModules.map((mod) => (
                      <li
                        key={mod.title}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        <span>
                          <strong className="font-semibold text-slate-900">
                            {mod.title}:
                          </strong>{' '}
                          {mod.details}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                {pdfAvailable && certificate.certificateUrl && (
                  <a
                    href={certificate.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold text-[#0F294A] transition-colors hover:bg-sky-100"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Official PDF</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
