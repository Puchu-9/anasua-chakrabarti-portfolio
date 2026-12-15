import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-zinc-200">
          <span className="text-xs font-mono text-zinc-500">CURRICULUM VITAE · 2026</span>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download="Anasua_Chakrabarti_Resume_2026.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 text-[#0A0A0B] hover:border-zinc-400 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 text-[#0A0A0B] hover:border-zinc-400 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0A0A0B] text-white hover:bg-[#4338CA] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="pb-6 border-b border-zinc-200">
            <h2 id="cv-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0B]">
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              {PROFILE.title} · {PROFILE.location}
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              {PROFILE.email} · {PROFILE.phone} ·{' '}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#4338CA] hover:underline"
              >
                {PROFILE.linkedinLabel}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-4 text-xs font-medium text-zinc-500">Professional Experience</div>
            <div className="sm:col-span-8 space-y-6">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <div key={item.id} className={idx > 0 ? 'pt-5 border-t border-zinc-100' : ''}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0A0A0B]">
                      {item.role} · {item.company}
                    </h3>
                    <span className="text-xs font-mono text-zinc-500 tabular-nums">{item.period}</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-600 leading-relaxed list-disc pl-4">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-4 text-xs font-medium text-zinc-500">
              Editorial &amp; Thought Leadership
            </div>
            <div className="sm:col-span-8 text-sm text-zinc-700 leading-relaxed">
              Article contributions for <span className="font-medium text-[#0A0A0B]">The Times of India</span>; ghostwriting and thought leadership content for <span className="font-medium text-[#0A0A0B]">PwC</span>.
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-4 text-xs font-medium text-zinc-500">Education &amp; Certification</div>
            <div className="sm:col-span-8 space-y-2 text-sm text-zinc-700">
              <div className="flex justify-between gap-4">
                <span>
                  {PROFILE.education.degree} — {PROFILE.education.institution}
                </span>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {PROFILE.education.year}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span>{PROFILE.certification.name}</span>
                <span className="font-mono text-xs text-zinc-500">{PROFILE.certification.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
