import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Trash2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  discipline: string;
  timeline: string;
  brief: string;
  submittedAt: string;
}

const STORAGE_KEY = 'anasua_chakrabarti_inquiries_v1';
const DISCIPLINES = ['Partner Marketing', 'Strategic Comms', 'Thought Leadership', 'Event Campaigns'];
const TIMELINES = ['Immediate', 'Q1 2027', 'Advisory / Contract'];

interface InquirySectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ nameInputRef }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(DISCIPLINES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [brief, setBrief] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedDraft, setSubmittedDraft] = useState<{ mailtoUrl: string; plainText: string } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedInquiries(parsed);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const persistInquiries = (items: SavedInquiry[]) => {
    setSavedInquiries(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@') || trimmedBrief.length < 10) {
      setErrorMessage('Please enter your name, a valid email address, and a brief note (at least 10 characters).');
      return;
    }

    const newEntry: SavedInquiry = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      discipline,
      timeline,
      brief: trimmedBrief,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const subject = `Portfolio Inquiry: ${discipline} — ${trimmedName}`;
    const body = [
      'Hi Anasua,',
      '',
      trimmedBrief,
      '',
      '---',
      `Name: ${trimmedName}`,
      `Reply Email: ${trimmedEmail}`,
      `Focus Area: ${discipline}`,
      `Engagement Type: ${timeline}`,
    ].join('\n');
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    persistInquiries([newEntry, ...savedInquiries].slice(0, 3));
    setName('');
    setEmail('');
    setBrief('');
    setErrorMessage(null);
    setSubmittedDraft({
      mailtoUrl,
      plainText: `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`,
    });
    setCopiedDraft(false);

    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft.plainText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleRemoveInquiry = (id: string) => {
    persistInquiries(savedInquiries.filter((item) => item.id !== id));
  };

  return (
    <section id="inquire" className="py-20 sm:py-28 border-t border-zinc-200 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-zinc-500">Contact · {PROFILE.location}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
              Connect on partner marketing, content &amp; strategy roles.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
              Open to B2B technology marketing, partner alliance communications, and strategic content leadership opportunities across enterprise ecosystems.
            </p>

            <div className="mt-8 pt-6 border-t border-zinc-200 space-y-5">
              <div>
                <div className="text-xs text-zinc-500">Direct Email</div>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-[#0A0A0B] hover:text-[#4338CA] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-[#0A0A0B] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4338CA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-zinc-500">Phone</div>
                  <a
                    href="tel:+919073825547"
                    className="mt-1 inline-block text-sm font-mono text-[#0A0A0B] hover:text-[#4338CA] transition-colors tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">LinkedIn</div>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#0A0A0B] hover:text-[#4338CA] transition-colors"
                  >
                    Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div>
                <a
                  href={PROFILE.resumePdfUrl}
                  download="Anasua_Chakrabarti_Resume_2026.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0A0A0B] bg-[#FAFAFA] border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download 2026 Resume (PDF)
                </a>
              </div>
            </div>
          </div>

          {savedInquiries.length > 0 && (
            <div className="mt-10 pt-6 border-t border-zinc-200">
              <div className="text-xs font-medium text-zinc-500">Saved Notes</div>
              <div className="mt-3 space-y-3">
                {savedInquiries.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#FAFAFA] border border-zinc-200 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-zinc-500 font-mono tabular-nums">
                        {item.discipline} · {item.timeline} · {item.submittedAt}
                      </div>
                      <p className="mt-1 text-sm text-[#0A0A0B] truncate">{item.brief}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveInquiry(item.id)}
                      aria-label="Remove saved note"
                      className="p-1.5 text-zinc-400 hover:text-[#0A0A0B] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-zinc-200 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="inquiry-name" className="block text-xs font-medium text-zinc-700 mb-2">
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya Mehta"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-[#0A0A0B] placeholder:text-zinc-400 focus:outline-none focus:border-[#4338CA] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="block text-xs font-medium text-zinc-700 mb-2">
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@company.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-[#0A0A0B] placeholder:text-zinc-400 focus:outline-none focus:border-[#4338CA] transition-colors"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 mb-2">Focus Area</span>
              <div className="flex flex-wrap gap-2">
                {DISCIPLINES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setDiscipline(item)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      discipline === item
                        ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 mb-2">Engagement Type</span>
              <div className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg">
                {TIMELINES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeline(item)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      timeline === item
                        ? 'bg-white text-[#0A0A0B] shadow-xs'
                        : 'text-zinc-600 hover:text-[#0A0A0B]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-brief" className="block text-xs font-medium text-zinc-700 mb-2">
                Message
              </label>
              <textarea
                id="inquiry-brief"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share details about the role, partner ecosystem initiative, or communication brief."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-[#0A0A0B] placeholder:text-zinc-400 focus:outline-none focus:border-[#4338CA] transition-colors resize-y"
              />
            </div>

            {errorMessage && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {errorMessage}
              </p>
            )}

            {submittedDraft && (
              <div
                role="status"
                className="p-4 rounded-xl bg-white border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <p className="text-xs text-zinc-700 leading-relaxed">
                  Email draft prepared for <span className="font-medium text-[#0A0A0B]">{PROFILE.email}</span>. If your mail app didn&apos;t open automatically, use the options on the right.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={submittedDraft.mailtoUrl}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#4338CA] text-white hover:bg-[#3730A3] transition-colors whitespace-nowrap"
                  >
                    Open Email Draft
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 text-zinc-700 hover:border-zinc-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4338CA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <span className="text-xs text-zinc-500">
                Opens your email app pre-filled to {PROFILE.email}
              </span>
              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium text-white bg-[#0A0A0B] hover:bg-[#4338CA] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
