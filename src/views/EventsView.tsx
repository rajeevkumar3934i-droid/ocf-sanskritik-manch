import { useState } from 'react';
import { ArrowRight, Calendar, Film, Image as ImageIcon, Ticket } from 'lucide-react';
import {
  ACTIVITIES_PROGRAMMES,
  ActivityCategory,
  UPCOMING_SHOWS,
} from '../data/operationsData';
import { MANCH_ASSETS } from '../data/heritageData';
import { CuratedMediaImage } from '../components/CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';
import { NavRoute } from './HomeView';

interface EventsViewProps {
  curatedMedia: CuratedMediaMap;
  onNavigate: (
    route: NavRoute,
    options?: { showId?: string; archiveTab?: 'press' | 'photos' | 'videos' }
  ) => void;
}

const CATEGORIES: Array<'All' | ActivityCategory> = [
  'All',
  'Ramleela',
  'Cultural Programmes',
  'Theatre & Drama',
  'Dance & Music',
  'Workshops & Community Events',
];

export function EventsView({ curatedMedia, onNavigate }: EventsViewProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ActivityCategory>('All');

  const filteredProgrammes =
    activeCategory === 'All'
      ? ACTIVITIES_PROGRAMMES
      : ACTIVITIES_PROGRAMMES.filter((item) => item.category === activeCategory);

  return (
    <div className="py-10 lg:py-14 space-y-14">
      {/* Page Header */}
      <header className="border-b border-[#D6CEBE] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
          Cultural Calendar &amp; Repertory Programmes
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#1C1917] font-medium">
              Activities, Performances &amp; Community Stagecraft
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('archive', { archiveTab: 'photos' })}
              className="px-4 py-2.5 border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] text-xs font-mono uppercase tracking-[0.12em] text-[#1C1917] flex items-center gap-2 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>Event Photos</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('archive', { archiveTab: 'videos' })}
              className="px-4 py-2.5 border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] text-xs font-mono uppercase tracking-[0.12em] text-[#1C1917] flex items-center gap-2 cursor-pointer"
            >
              <Film className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>Video Archive</span>
            </button>
          </div>
        </div>

        {/* Hairline Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-[#E5DFD3]">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917] hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </header>

      {/* Cultural Verticals Editorial Plates */}
      <section className="space-y-8">
        {filteredProgrammes.map((prog, index) => (
          <article
            key={prog.id}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#D6CEBE] bg-[#FBF9F5]"
          >
            <div
              className={`lg:col-span-5 ${
                index % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
              } border-b lg:border-b-0 border-[#D6CEBE]`}
            >
              <div className="aspect-[16/11] lg:aspect-auto lg:h-full min-h-[240px] w-full overflow-hidden bg-[#EBE6DF]">
                <CuratedMediaImage
                  src={MANCH_ASSETS[prog.imageKey]}
                  slotId={`activity_${prog.id}`}
                  curatedMedia={curatedMedia}
                  alt={prog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DFD3] font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-[#9A3412] font-medium">{prog.category}</span>
                  <span className="text-[#78716C]">{prog.frequency}</span>
                </div>

                <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-4 leading-[1.15]">
                  {prog.title}
                </h2>
                <p className="font-mono text-xs text-[#78350F] mt-2">{prog.season}</p>
                <p className="text-[15px] text-[#44403C] leading-relaxed mt-4">
                  {prog.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-[#E5DFD3] space-y-2">
                  {prog.highlights.map((hl) => (
                    <li key={hl} className="text-sm text-[#1C1917] flex items-start gap-2.5">
                      <span className="font-mono text-[#9A3412]">—</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('tickets')}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-1.5 cursor-pointer"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Book Upcoming Show Passes</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('archive', { archiveTab: 'photos' })}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  View Event Gallery →
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Season Schedule Ledger */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D6CEBE]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
              Scheduled Dates · Sector 29 Proscenium
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-1">
              Upcoming Show Schedule
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tickets')}
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-1.5 cursor-pointer"
          >
            <span>Open Online Box Office</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#D6CEBE] border-b border-[#D6CEBE]">
          {UPCOMING_SHOWS.map((show) => (
            <div
              key={show.id}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#9A3412] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{show.dateDisplay}</span>
                </p>
                <p className="font-mono text-[11px] text-[#78716C] mt-1">{show.timeDisplay}</p>
              </div>
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                  {show.category} · {show.duration}
                </p>
                <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-0.5">
                  {show.title}
                </h3>
                <p className="text-xs text-[#57534E] mt-1">{show.director}</p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('tickets', { showId: show.id })}
                  className="px-5 py-2.5 bg-[#1C1917] hover:bg-[#9A3412] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Select Seats
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
