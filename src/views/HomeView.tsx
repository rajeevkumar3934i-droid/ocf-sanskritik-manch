import { ArrowRight, Calendar, Compass, Newspaper, Speaker, Ticket } from 'lucide-react';
import {
  INSTITUTION_INFO,
  MANCH_ASSETS,
  PRESS_ARCHIVE,
} from '../data/heritageData';
import { UPCOMING_SHOWS } from '../data/operationsData';
import { CuratedMediaImage } from '../components/CuratedMediaImage';
import { RevolvingStageExplorer } from '../components/RevolvingStageExplorer';
import { CuratedMediaMap } from '../utils/mediaStore';

export type NavRoute =
  | 'home'
  | 'about'
  | 'events'
  | 'tickets'
  | 'venue'
  | 'equipment'
  | 'archive'
  | 'contact';

interface HomeViewProps {
  onNavigate: (route: NavRoute, options?: { showId?: string; archiveTab?: 'press' | 'photos' | 'videos' }) => void;
  curatedMedia: CuratedMediaMap;
}

export function HomeView({ onNavigate, curatedMedia }: HomeViewProps) {
  const featuredPress = PRESS_ARCHIVE.slice(0, 3);
  const featuredShows = UPCOMING_SHOWS.slice(0, 3);

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* Editorial Hero Section */}
      <section className="pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative & Official Crest */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Official Emblem + Archival Line */}
              <div className="flex items-center gap-4 pb-6 border-b border-[#D6CEBE]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-[#12100E] border border-[#D6CEBE] p-1 overflow-hidden">
                  <CuratedMediaImage
                    src={MANCH_ASSETS.logo}
                    slotId="official_crest_logo"
                    curatedMedia={curatedMedia}
                    alt="Official Crest of O.C.F. Sanskritik Manch, Sector 29 Chandigarh, Est. 1967"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412]">
                    {INSTITUTION_INFO.hindiName} · Est. 1967
                  </p>
                  <p className="text-sm text-[#57534E] mt-1">
                    Ordnance Cable Factory Colony · Sector 29, Chandigarh
                  </p>
                </div>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] text-[#1C1917] font-medium tracking-[-0.015em] mt-7">
                Northern India’s Historic Revolving Stage &amp; Living Performance House.
              </h1>

              <p className="text-[16px] text-[#44403C] leading-[1.7] mt-6 max-w-xl">
                Founded in 1967 by Shri S. S. Sharma and four Ordnance Cable Factory colleagues—including
                Shri Kulwant Singh and Shri I. M. Malhotra—O.C.F. Sanskritik Manch has preserved
                Chandigarh’s finest dramatic craft for nearly six decades, anchored by our iconic
                1981 four-quadrant revolving stage.
              </p>

              {/* Primary & Secondary Action Row */}
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('tickets')}
                  className="px-6 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Book Show Tickets</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('venue')}
                  className="px-6 py-3.5 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span>Venue &amp; Technical Hire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quiet Institutional Note */}
            <div className="mt-10 pt-5 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534E]">
              <span className="font-mono uppercase tracking-[0.12em]">
                Chief Patron: S. S. Sharma · Director: Jyoti Swaroop Bhardwaj
              </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-mono uppercase tracking-[0.12em] text-[#9A3412] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
              >
                Read 1967 Chronicle →
              </button>
            </div>
          </div>

          {/* Right Documentary Plate */}
          <div className="lg:col-span-6">
            <figure className="border border-[#D6CEBE] bg-[#FBF9F5]">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#1C1917]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.ramleelaHero}
                  slotId="home_hero_stage"
                  curatedMedia={curatedMedia}
                  alt="Traditional Ramleela and live classical orchestra on the O.C.F. Sanskritik Manch stage in Sector 29, Chandigarh"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 border-t border-[#D6CEBE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                  Plate I · Sector 29 Proscenium &amp; Live Classical Ensemble
                </span>
                <span className="text-xs text-[#57534E]">
                  Unbroken theatrical stewardship · 1967 – 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Operational Utility & Heritage Metrics Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#D6CEBE] mt-12 lg:mt-16 bg-[#FBF9F5]">
          <div className="p-5 sm:p-6 border-b lg:border-b-0 border-r border-[#D6CEBE]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
              Established
            </p>
            <p className="font-serif text-3xl text-[#1C1917] mt-1 tabular-nums">1967</p>
            <p className="text-xs text-[#57534E] mt-1">
              Founded by Shri S. S. Sharma &amp; 4 OCF colleagues
            </p>
          </div>
          <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#D6CEBE]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
              Revolving Turntable
            </p>
            <p className="font-serif text-3xl text-[#1C1917] mt-1 tabular-nums">32 ft · 4 Bays</p>
            <p className="text-xs text-[#57534E] mt-1">
              Built 1981 · 30-sec zero-blackout scene turns
            </p>
          </div>
          <div className="p-5 sm:p-6 border-r border-[#D6CEBE]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
              Seasonal Gathering
            </p>
            <p className="font-serif text-3xl text-[#1C1917] mt-1 tabular-nums">60,000+</p>
            <p className="text-xs text-[#57534E] mt-1">
              Spectators across 6 tiered amphitheatre zones
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
              Living Lineage
            </p>
            <p className="font-serif text-3xl text-[#1C1917] mt-1 tabular-nums">4 Generations</p>
            <p className="text-xs text-[#57534E] mt-1">
              Interfaith ensemble &amp; women-led stage direction
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Revolving Stage Explorer */}
      <RevolvingStageExplorer
        curatedMedia={curatedMedia}
        onNavigateRentals={() => onNavigate('venue')}
      />

      {/* Upcoming Shows & Ticket Bookings Preview */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D6CEBE]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-2">
              Season Box Office · Sector 29 Amphitheatre
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium">
              Upcoming Performances &amp; Workshops
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tickets')}
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-2 cursor-pointer self-start sm:self-end"
          >
            <span>View Full Schedule &amp; Seating Tiers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#D6CEBE]">
          {featuredShows.map((show, idx) => {
            const minPrice = Math.round((100 * show.priceMultiplier) / 10) * 10;
            return (
              <article
                key={show.id}
                className={`p-6 flex flex-col justify-between bg-[#F7F4EE] ${
                  idx < 2 ? 'md:border-r border-[#D6CEBE]' : ''
                } ${idx > 0 ? 'border-t md:border-t-0 border-[#D6CEBE]' : ''}`}
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#D6CEBE] mb-5 bg-[#EBE6DF]">
                    <CuratedMediaImage
                      src={MANCH_ASSETS[show.imageKey]}
                      slotId={`show_thumb_${show.id}`}
                      curatedMedia={curatedMedia}
                      alt={show.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                    {show.category} · {show.code}
                  </p>
                  <h3 className="font-serif text-2xl leading-[1.2] text-[#1C1917] font-medium mt-2">
                    {show.title}
                  </h3>
                  <p className="font-mono text-xs text-[#57534E] mt-3 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#9A3412]" />
                    <span>{show.dateDisplay}</span>
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-3 line-clamp-3">
                    {show.synopsis}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D6CEBE] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#1C1917] tabular-nums">
                    From ₹{minPrice}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('tickets', { showId: show.id })}
                    className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Reserve Pass</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Venue & Technical Equipment Services Diptych */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border border-[#D6CEBE] bg-[#FBF9F5]">
        <div className="p-7 sm:p-10 lg:border-r border-b lg:border-b-0 border-[#D6CEBE] flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Venue &amp; Amphitheatre Hire</span>
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-3">
              Stage Your Production at Sector 29
            </h2>
            <p className="text-[15px] text-[#44403C] leading-relaxed mt-3">
              Available for theatre festivals, classical recitals, institutional functions, and
              heritage film shoots—complete with the 32-foot revolving stage, Rooms 5–9 backstage
              wing, and tiered seating across VIP, Lounge 1, Lounge 2, Gold, Silver, and Bronze
              stands.
            </p>
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#D6CEBE] mt-6">
              <CuratedMediaImage
                src={MANCH_ASSETS.audienceSeating}
                slotId="home_venue_card"
                curatedMedia={curatedMedia}
                alt="Sector 29 Amphitheatre Stands and Proscenium"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D6CEBE] flex items-center justify-between">
            <span className="font-mono text-xs text-[#57534E] tabular-nums">
              Packages from ₹22,000 · Up to 4,000 Capacity
            </span>
            <button
              type="button"
              onClick={() => onNavigate('venue')}
              className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] cursor-pointer"
            >
              Explore Venue Rental →
            </button>
          </div>
        </div>

        <div className="p-7 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] flex items-center gap-2">
              <Speaker className="w-3.5 h-3.5" />
              <span>In-House Technical Equipment Hire</span>
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-3">
              Theatre Lighting, Consoles &amp; 32-Ch Sound Rig
            </h2>
            <p className="text-[15px] text-[#44403C] leading-relaxed mt-3">
              Maintained by Technical Head Kapil Verma’s team for both on-campus and Tricity events:
              PAR, Fresnel, PC, Profile &amp; LED fixtures, five dimmers (3× 48 kW &amp; 2× 24 kW),
              Avolites Pearl Mini &amp; Tiger Touch desks, 32-channel mixer, 5 amplifiers, 10
              speakers, 2 bass subs, and 6 line-array modules.
            </p>
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#D6CEBE] mt-6">
              <CuratedMediaImage
                src={MANCH_ASSETS.soundSystem}
                slotId="home_tech_card"
                curatedMedia={curatedMedia}
                alt="32-Channel Audio Mixer, Amplifiers, Speakers and 6-Module Line Array Rig"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D6CEBE] flex items-center justify-between">
            <span className="font-mono text-xs text-[#57534E]">
              Instant Quotation Builder &amp; WhatsApp Desk
            </span>
            <button
              type="button"
              onClick={() => onNavigate('equipment')}
              className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] cursor-pointer"
            >
              Build Equipment Quote →
            </button>
          </div>
        </div>
      </section>

      {/* Chandigarh Press Broadsheet Highlights */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D6CEBE]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] flex items-center gap-2 mb-2">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Chandigarh Press Broadsheet Archive · 1999 – 2024</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium">
              As Chronicled by Chandigarh’s Leading Dailies
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('archive', { archiveTab: 'press' })}
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-2 cursor-pointer self-start sm:self-end"
          >
            <span>Open Complete Press Archive ({PRESS_ARCHIVE.length} Articles)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#D6CEBE]">
          {featuredPress.map((article, idx) => (
            <article
              key={article.id}
              className={`p-6 sm:p-7 flex flex-col justify-between bg-[#FBF9F5] ${
                idx < 2 ? 'md:border-r border-[#D6CEBE]' : ''
              } ${idx > 0 ? 'border-t md:border-t-0 border-[#D6CEBE]' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] pb-3 border-b border-[#E5DFD3]">
                  <span className="text-[#9A3412] font-medium">{article.publication}</span>
                  <span className="tabular-nums">{article.date}</span>
                </div>
                <h3 className="font-serif text-2xl leading-[1.25] text-[#1C1917] font-medium mt-4">
                  {article.headline}
                </h3>
                <p className="text-xs font-medium text-[#78350F] mt-1.5">
                  {article.subheadline}
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E5DFD3] flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  By {article.journalist}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('archive', { archiveTab: 'press' })}
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9A3412] hover:text-[#1C1917] cursor-pointer"
                >
                  Read Clipping →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
