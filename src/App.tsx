import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ArchiveSection } from './components/ArchiveSection';
import { InquirySection } from './components/InquirySection';
import { ResumeModal } from './components/ResumeModal';
import {
  CAPABILITIES,
  EXPERIENCE_TIMELINE,
  HERO_PROOF_METRICS,
  PROFILE,
  PROJECTS,
  Project,
  ProjectCategory,
} from './data/portfolio';

const WORK_FILTERS: ProjectCategory[] = [
  'All',
  'Partner & Alliance',
  'Content & Editorial',
  'Events & Comms',
];

const MARQUEE_ITEMS = [
  'b2b technology marketing',
  'microsoft · google cloud · aws',
  'partner & alliance strategy',
  'strategic communications',
  'thought leadership & editorial',
  'google cloud next · aws re:invent',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const activeProjectIndex = useMemo(() => {
    if (!activeProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === activeProjectId);
  }, [activeProjectId, filteredProjects]);

  const activeProject: Project | null =
    activeProjectIndex >= 0 ? filteredProjects[activeProjectIndex] : null;

  const handleNavigateCaseStudy = (direction: 'prev' | 'next') => {
    if (filteredProjects.length === 0 || activeProjectIndex < 0) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIndex = (activeProjectIndex + offset + filteredProjects.length) % filteredProjects.length;
    setActiveProjectId(filteredProjects[nextIndex].id);
  };

  const handleStartProject = () => {
    const inquireEl = document.getElementById('inquire');
    if (inquireEl) {
      inquireEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 450);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#0A0A0B]">
      <Header onStartProject={handleStartProject} />

      <main>
        {/* Split-Screen Hero Section */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  {PROFILE.location} · B2B Technology Marketing · Strategic Communications
                </p>

                <h1
                  className="mt-5 font-display font-semibold tracking-tight text-[#0A0A0B] leading-[1.05] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)' }}
                >
                  {PROFILE.headline}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
                  {PROFILE.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0A0A0B] hover:bg-[#4338CA] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Explore Selected Work
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="text-sm font-medium text-zinc-700 hover:text-[#0A0A0B] underline underline-offset-4 decoration-zinc-300 hover:decoration-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Full Resume
                  </button>
                  <a
                    href={PROFILE.resumePdfUrl}
                    download="Anasua_Chakrabarti_Resume_2026.pdf"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-[#4338CA] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    PDF Resume
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 hover:text-[#4338CA] transition-colors whitespace-nowrap shrink-0"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
                <span>Ecosystems · {PROFILE.ecosystems.join(' · ')}</span>
                <span className="font-mono text-[#0A0A0B]">5+ Years Experience</span>
              </div>
            </div>

            {/* Right Visual Column — User's Attached Portfolio Photo */}
            <div className="lg:col-span-5">
              <div className="h-full flex flex-col rounded-2xl overflow-hidden border border-zinc-200 bg-white">
                <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px]">
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.photoAlt}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500 bg-white">
                  <span className="font-medium text-[#0A0A0B]">{PROFILE.name}</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip directly from CV */}
          <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {HERO_PROOF_METRICS.map((item) => (
              <div key={item.value}>
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0B] tabular-nums">
                  {item.value}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Animated Marquee Ribbon */}
        <div
          aria-hidden="true"
          className="marquee-container border-y border-zinc-200 bg-white py-3.5 overflow-hidden select-none"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 text-xs font-mono text-zinc-500">
                {MARQUEE_ITEMS.map((phrase, idx) => (
                  <React.Fragment key={`${dup}-${idx}`}>
                    <span>{phrase}</span>
                    <span className="text-zinc-300">·</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Campaigns & Initiatives Bento Grid */}
        <section id="work" className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-zinc-500">Selected Initiatives · 2021–2026</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                Partner narratives &amp; campaign execution
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter initiatives by category"
              className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg overflow-x-auto self-start md:self-auto"
            >
              {WORK_FILTERS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-white text-[#0A0A0B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#0A0A0B]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project, idx) => {
              const isFeatured = selectedCategory === 'All' && idx === 0;
              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl bg-white border border-zinc-200 overflow-hidden transition-colors duration-200 hover:border-zinc-400 ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProjectId(project.id)}
                    className="w-full text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338CA]"
                  >
                    <MediaFrame
                      src={project.imagePath}
                      alt={project.imageAlt}
                      title={project.title}
                      specimenType={project.specimenType}
                      aspectClassName={isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      className="w-full"
                    />

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="font-mono tabular-nums text-[#0A0A0B]">{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <div className="mt-2.5 flex items-start justify-between gap-4">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0B] group-hover:text-[#4338CA] transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#4338CA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1.5" />
                        </div>

                        <p className="mt-2 text-sm text-zinc-600 leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                        <span>{project.client}</span>
                        <span className="font-mono tabular-nums text-[#0A0A0B]">
                          {project.metrics[0]?.value}
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="capabilities" className="py-20 sm:py-28 border-t border-zinc-200 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-zinc-500">Core Capabilities</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                Translating complex enterprise technology into clear business narratives.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
                Combining enterprise hyperscaler exposure, editorial precision, and cross-functional stakeholder alignment across global teams.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {CAPABILITIES.map((cap) => (
                <div key={cap.number} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-lg font-semibold text-[#0A0A0B]">
                      <span className="font-mono text-xs text-zinc-500 mr-2 tabular-nums">
                        {cap.number}.
                      </span>
                      {cap.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm text-zinc-600 leading-relaxed">{cap.description}</p>
                    <p className="mt-2.5 text-xs text-zinc-500">{cap.deliverables}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Campaign & Editorial Archive */}
        <ArchiveSection />

        {/* Experience, Editorial Bylines, Skills & Education */}
        <section id="experience" className="py-20 sm:py-28 border-t border-zinc-200">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Summary: Education, Certification, Ecosystems & Core Skills */}
              <div className="lg:col-span-5 space-y-10">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Background &amp; Credentials</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                    Professional trajectory &amp; core skills
                  </h2>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="px-5 py-2.5 text-xs font-medium text-[#0A0A0B] bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors cursor-pointer"
                    >
                      Open Structured CV
                    </button>
                    <a
                      href={PROFILE.resumePdfUrl}
                      download="Anasua_Chakrabarti_Resume_2026.pdf"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4338CA] hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-200 space-y-5">
                  <div>
                    <div className="text-xs text-zinc-500">Education</div>
                    <div className="mt-1 text-sm font-medium text-[#0A0A0B]">
                      {PROFILE.education.degree}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5">
                      {PROFILE.education.institution} · {PROFILE.education.year}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-zinc-500">Certification</div>
                    <div className="mt-1 text-sm font-medium text-[#0A0A0B]">
                      {PROFILE.certification.name}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5">{PROFILE.certification.status}</div>
                  </div>

                  <div>
                    <div className="text-xs text-zinc-500">Technology Ecosystems</div>
                    <div className="mt-1.5 text-sm text-[#0A0A0B]">
                      {PROFILE.ecosystems.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-200">
                  <div className="text-xs font-medium text-zinc-500 mb-3">Core Skills</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-zinc-700">
                    {PROFILE.coreSkills.map((skill) => (
                      <div key={skill} className="py-1.5 border-b border-zinc-200/70">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Professional Experience & Editorial Contributions */}
              <div className="lg:col-span-7 space-y-8">
                <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div key={exp.id} className="py-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-[#0A0A0B]">
                          {exp.role}
                        </h3>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#4338CA]">{exp.company}</div>
                      <ul className="mt-4 space-y-2 text-sm text-zinc-600 leading-relaxed list-disc pl-4">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="p-6 rounded-2xl bg-white border border-zinc-200">
                  <div className="text-xs font-medium text-zinc-500">
                    Additional Experience &amp; Contributions
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#0A0A0B]">
                    Editorial &amp; Thought Leadership
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    Article contributions for <span className="font-medium text-[#0A0A0B]">The Times of India</span> alongside executive ghostwriting and thought leadership content developed for <span className="font-medium text-[#0A0A0B]">PwC</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact & Inquiry Section */}
        <InquirySection nameInputRef={nameInputRef} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#0A0A0B]">{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#work" className="hover:text-[#0A0A0B] transition-colors">
              Selected Work
            </a>
            <a href="#archive" className="hover:text-[#0A0A0B] transition-colors">
              Archive
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#0A0A0B] transition-colors cursor-pointer"
            >
              Resume
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0A0A0B] transition-colors"
            >
              LinkedIn
            </a>
            <a href="#top" className="hover:text-[#0A0A0B] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onNavigate={handleNavigateCaseStudy}
        currentIndex={activeProjectIndex}
        totalCount={filteredProjects.length}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
