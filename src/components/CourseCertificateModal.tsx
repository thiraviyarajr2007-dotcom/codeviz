import React, { useEffect } from 'react';

export interface CourseCertificateModalProps {
  open: boolean;
  onClose: () => void;
  learnerName: string;
  trackTitle: string;
  completedLessons: number;
  totalLessons: number;
  progressPct: number;
  quizCorrect: number;
  quizAttempted: number;
  isFirebaseConfigured: boolean;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const CourseCertificateModal: React.FC<CourseCertificateModalProps> = ({
  open,
  onClose,
  learnerName,
  trackTitle,
  completedLessons,
  totalLessons,
  progressPct,
  quizCorrect,
  quizAttempted,
  isFirebaseConfigured,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isCompleted = progressPct === 100;
  const heading = isCompleted ? 'Certificate of Completion' : 'Track Progress Certificate';
  const recordLabel = isFirebaseConfigured ? 'Verified Account Session' : 'Local Demo Record';
  const issuedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const quizSummary =
    quizAttempted > 0
      ? `${quizCorrect}/${quizAttempted} (${Math.round((quizCorrect / quizAttempted) * 100)}%)`
      : 'No quizzes attempted';

  const handleDownloadSvg = () => {
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
  <rect width="960" height="600" fill="#F9FAFB" rx="20"/>
  <rect x="24" y="24" width="912" height="552" fill="#FFFFFF" stroke="#2563EB" stroke-width="3" rx="16"/>
  <rect x="38" y="38" width="884" height="524" fill="none" stroke="#8B5CF6" stroke-width="1" stroke-dasharray="6 4" rx="12"/>
  <text x="480" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#2563EB" letter-spacing="3">CODEVIZ LEARNING PLATFORM</text>
  <text x="480" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="34" font-weight="800" fill="#111827">${escapeXml(heading)}</text>
  <text x="480" y="205" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" fill="#4B5563">Awarded to</text>
  <text x="480" y="256" text-anchor="middle" font-family="Inter, sans-serif" font-size="38" font-weight="700" fill="#2563EB">${escapeXml(learnerName)}</text>
  <text x="480" y="308" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" fill="#4B5563">for progress in</text>
  <text x="480" y="352" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="700" fill="#111827">${escapeXml(trackTitle)}</text>
  <text x="480" y="420" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" fill="#374151">Lessons: ${completedLessons} / ${totalLessons} (${progressPct}%)  •  Quiz Accuracy: ${escapeXml(quizSummary)}</text>
  <text x="480" y="492" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#6B7280">Issued ${escapeXml(issuedDate)}  •  ${escapeXml(recordLabel)}</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codeviz-certificate-${trackTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="cv-scrim-enter fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        className="cv-sheet-enter w-full max-w-2xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xl space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold">
            {recordLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="px-2.5 py-1 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Close
          </button>
        </div>

        <div className="rounded-xl border-2 border-primary bg-surface-container-low p-6 sm:p-8 text-center space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-primary-ink">
            CodeViz Learning Platform
          </div>
          <h2 id="certificate-modal-title" className="text-2xl sm:text-3xl font-bold text-on-surface">
            {heading}
          </h2>
          <p className="text-xs text-on-surface-variant">Presented to</p>
          <div className="text-2xl sm:text-3xl font-bold text-primary-ink">{learnerName}</div>
          <p className="text-xs text-on-surface-variant">for track progress in</p>
          <div className="text-lg font-semibold text-on-surface">{trackTitle}</div>

          <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-2.5">
              <div className="text-on-surface-variant">Lessons</div>
              <div className="font-mono font-bold text-on-surface mt-0.5">
                {completedLessons} / {totalLessons} ({progressPct}%)
              </div>
            </div>
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-2.5">
              <div className="text-on-surface-variant">Quiz Accuracy</div>
              <div className="font-mono font-bold text-on-surface mt-0.5">{quizSummary}</div>
            </div>
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-2.5">
              <div className="text-on-surface-variant">Issued</div>
              <div className="font-mono font-bold text-on-surface mt-0.5">{issuedDate}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold hover:bg-surface-container-low"
          >
            Print Certificate
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
          >
            Download SVG
          </button>
        </div>
      </div>
    </div>
  );
};
