import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Project } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  currentIndex: number;
  totalCount: number;
}

type ModalTab = 'overview' | 'specs' | 'outcomes';

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onNavigate,
  currentIndex,
  totalCount,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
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
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-zinc-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums min-w-0">
            <span className="text-[#0A0A0B] font-medium">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span>0{totalCount}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-sans">{project.client}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous initiative"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 text-zinc-700 hover:text-[#0A0A0B] hover:border-zinc-400 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next initiative"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 text-zinc-700 hover:text-[#0A0A0B] hover:border-zinc-400 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0A0A0B] text-white hover:bg-[#4338CA] transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <MediaFrame
            src={project.imagePath}
            alt={project.imageAlt}
            title={project.title}
            specimenType={project.specimenType}
            aspectClassName="aspect-[16/9]"
            className="rounded-xl border border-zinc-200/70"
            priority
          />

          <div className="mt-8 pb-6 border-b border-zinc-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.duration}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>

            <h2
              id="case-study-title"
              className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B]"
            >
              {project.title}
            </h2>

            <p className="mt-3 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
            <div
              role="tablist"
              aria-label="Initiative details"
              className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg"
            >
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'specs', label: 'Ecosystem & Channels' },
                  { id: 'outcomes', label: 'Impact' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0A0A0B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#0A0A0B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs font-mono text-zinc-500 tabular-nums">
              Initiative {currentIndex + 1} of {totalCount}
            </span>
          </div>

          {activeTab === 'overview' && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-4">
                <h3 className="text-xs font-medium text-zinc-500">Context</h3>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">{project.challenge}</p>
              </div>
              <div className="md:col-span-5">
                <h3 className="text-xs font-medium text-zinc-500">Strategic Approach</h3>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">{project.approach}</p>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-xs font-medium text-zinc-500">Deliverables</h3>
                <ul className="mt-2 space-y-2 text-sm text-[#0A0A0B]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="pb-2 border-b border-zinc-100 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="py-4 border-t border-zinc-200">
                <div className="text-xs text-zinc-500">Technology Ecosystems</div>
                <div className="mt-1.5 text-sm font-medium text-[#0A0A0B]">{project.specs.ecosystem}</div>
              </div>
              <div className="py-4 border-t border-zinc-200">
                <div className="text-xs text-zinc-500">Target Audience</div>
                <div className="mt-1.5 text-sm font-medium text-[#0A0A0B]">{project.specs.audience}</div>
              </div>
              <div className="py-4 border-t border-zinc-200">
                <div className="text-xs text-zinc-500">Channels &amp; Formats</div>
                <div className="mt-1.5 text-sm font-medium text-[#0A0A0B]">{project.specs.channels}</div>
              </div>
              <div className="py-4 border-t border-zinc-200">
                <div className="text-xs text-zinc-500">Primary Strategic Focus</div>
                <div className="mt-1.5 text-sm font-medium text-[#0A0A0B]">{project.specs.focus}</div>
              </div>
            </div>
          )}

          {activeTab === 'outcomes' && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="pt-4 border-t border-zinc-200">
                  <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0B] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-[#0A0A0B]">{metric.label}</div>
                  <div className="mt-1 text-xs text-zinc-500 leading-relaxed">{metric.context}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
