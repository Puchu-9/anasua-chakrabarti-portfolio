import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { ARCHIVE_ENTRIES, ProjectCategory } from '../data/portfolio';

const ARCHIVE_FILTERS: ProjectCategory[] = [
  'All',
  'Partner & Alliance',
  'Content & Editorial',
  'Events & Comms',
];

export const ArchiveSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<ProjectCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(ARCHIVE_ENTRIES[0].id);

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ARCHIVE_ENTRIES.filter((entry) => {
      const matchesDiscipline = discipline === 'All' || entry.discipline === discipline;
      const matchesQuery =
        !normalizedQuery ||
        entry.organization.toLowerCase().includes(normalizedQuery) ||
        entry.initiative.toLowerCase().includes(normalizedQuery) ||
        entry.ecosystem.toLowerCase().includes(normalizedQuery);
      return matchesDiscipline && matchesQuery;
    });
  }, [query, discipline]);

  return (
    <section id="archive" className="py-20 sm:py-28 border-t border-zinc-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-zinc-500">Campaign &amp; Editorial Index · 2021–2026</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
              Ecosystems, assets &amp; publications
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by organization or cloud"
                aria-label="Filter campaign archive"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-white border border-zinc-200 rounded-lg text-[#0A0A0B] placeholder:text-zinc-400 focus:outline-none focus:border-[#4338CA] transition-colors"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg overflow-x-auto">
              {ARCHIVE_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDiscipline(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    discipline === cat
                      ? 'bg-white text-[#0A0A0B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#0A0A0B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200">
          <div className="hidden md:grid grid-cols-12 gap-4 py-3 text-xs font-medium text-zinc-500 border-b border-zinc-200">
            <div className="col-span-1">Period</div>
            <div className="col-span-3">Organization</div>
            <div className="col-span-3">Initiative</div>
            <div className="col-span-2">Discipline</div>
            <div className="col-span-3 text-right">Highlight</div>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500 border-b border-zinc-200">
              No archived initiatives match “{query}”.
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDiscipline('All');
                }}
                className="ml-2 text-[#4338CA] hover:underline font-medium cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredEntries.map((entry) => {
              const isExpanded = expandedId === entry.id;
              return (
                <div key={entry.id} className="border-b border-zinc-200">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    className="w-full text-left py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-white transition-colors duration-150 px-2 -mx-2 rounded-lg cursor-pointer"
                  >
                    <div className="md:col-span-1 font-mono text-xs text-zinc-500 tabular-nums">
                      {entry.year}
                    </div>
                    <div className="md:col-span-3 text-sm font-medium text-[#0A0A0B]">
                      {entry.organization}
                    </div>
                    <div className="md:col-span-3 text-sm text-zinc-600">{entry.initiative}</div>
                    <div className="md:col-span-2 text-xs text-zinc-500">{entry.discipline}</div>
                    <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
                      <span className="font-mono text-xs text-[#0A0A0B] tabular-nums">
                        {entry.impact}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ${
                          isExpanded ? 'rotate-180 text-[#4338CA]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="pb-5 pt-1 px-2 text-sm text-zinc-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="max-w-2xl leading-relaxed">{entry.notes}</p>
                      <span className="text-xs text-zinc-500 shrink-0">Ecosystem · {entry.ecosystem}</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
