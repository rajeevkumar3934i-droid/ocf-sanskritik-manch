import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { INSTITUTION_INFO, MANCH_ASSETS } from './data/heritageData';
import {
  clearAllCuratedMedia,
  CuratedMediaMap,
  loadCuratedMedia,
  removeCuratedMediaSlot,
  saveCuratedMediaSlot,
} from './utils/mediaStore';
import { CuratedMediaImage } from './components/CuratedMediaImage';
import { HomeView, NavRoute } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { EventsView } from './views/EventsView';
import { TicketsView } from './views/TicketsView';
import { RentalsView } from './views/RentalsView';
import { ArchiveView } from './views/ArchiveView';
import { ContactView } from './views/ContactView';

function parseHashToRoute(): NavRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const valid: NavRoute[] = [
    'home',
    'about',
    'events',
    'tickets',
    'venue',
    'equipment',
    'archive',
    'contact',
  ];
  return valid.includes(hash as NavRoute) ? (hash as NavRoute) : 'home';
}

export default function App() {
  const [route, setRoute] = useState<NavRoute>(() => parseHashToRoute());
  const [selectedShowId, setSelectedShowId] = useState<string | undefined>(undefined);
  const [archiveTab, setArchiveTab] = useState<'press' | 'photos' | 'videos'>('press');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [curatedMedia, setCuratedMedia] = useState<CuratedMediaMap>(() => loadCuratedMedia());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (
    nextRoute: NavRoute,
    options?: { showId?: string; archiveTab?: 'press' | 'photos' | 'videos' }
  ) => {
    if (options?.showId) setSelectedShowId(options.showId);
    if (options?.archiveTab) setArchiveTab(options.archiveTab);
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    const targetHash = `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUploadMedia = (slotId: string, dataUrl: string) => {
    setCuratedMedia(saveCuratedMediaSlot(slotId, dataUrl));
  };

  const handleRemoveMedia = (slotId: string) => {
    setCuratedMedia(removeCuratedMediaSlot(slotId));
  };

  const handleClearAllMedia = () => {
    setCuratedMedia(clearAllCuratedMedia());
  };

  const isRentalsActive = route === 'venue' || route === 'equipment';

  const navItems: Array<{ label: string; target: NavRoute; isActive: boolean }> = [
    { label: 'About', target: 'about', isActive: route === 'about' },
    { label: 'Events', target: 'events', isActive: route === 'events' },
    { label: 'Rentals', target: 'venue', isActive: isRentalsActive },
    { label: 'Archive', target: 'archive', isActive: route === 'archive' },
    { label: 'Contact', target: 'contact', isActive: route === 'contact' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917] flex flex-col selection:bg-[#9A3412] selection:text-[#F7F4EE]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-sm border-b border-[#D6CEBE] print:hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Crest & Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 shrink-0 whitespace-nowrap cursor-pointer text-left group"
          >
            <div className="w-9 h-9 bg-[#12100E] border border-[#D6CEBE] p-0.5 shrink-0 overflow-hidden">
              <CuratedMediaImage
                src={MANCH_ASSETS.logo}
                slotId="official_crest_logo"
                curatedMedia={curatedMedia}
                alt="O.C.F. Sanskritik Manch Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif text-xl sm:text-[22px] font-semibold tracking-tight text-[#1C1917] group-hover:text-[#9A3412] transition-colors">
              O.C.F. Sanskritik Manch
            </span>
          </button>

          {/* Zone 2: Center Single-Line Navigation (5 links) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 whitespace-nowrap shrink-0"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.target)}
                className={`py-1 text-xs font-mono uppercase tracking-[0.14em] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  item.isActive
                    ? 'border-[#9A3412] text-[#9A3412]'
                    : 'border-transparent text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('tickets')}
              className="hidden sm:inline-flex items-center px-4 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Book Tickets
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 border border-[#D6CEBE] text-[#1C1917] cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#D6CEBE] bg-[#FBF9F5] px-5 py-4 space-y-1">
            {[
              { label: 'Home', target: 'home' as NavRoute },
              { label: 'About Us & 1967 Heritage', target: 'about' as NavRoute },
              { label: 'Activities & Events', target: 'events' as NavRoute },
              { label: 'Tickets & Bookings', target: 'tickets' as NavRoute },
              { label: 'Venue & Stage Rental', target: 'venue' as NavRoute },
              { label: 'Technical Equipment Rental', target: 'equipment' as NavRoute },
              { label: 'Press, Photo & Video Archive', target: 'archive' as NavRoute },
              { label: 'Location & Contact', target: 'contact' as NavRoute },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => navigate(item.target)}
                className={`block w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-[0.14em] border-b border-[#E5DFD3] last:border-b-0 cursor-pointer ${
                  route === item.target ? 'text-[#9A3412] font-semibold' : 'text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8">
        {route === 'home' && <HomeView onNavigate={navigate} curatedMedia={curatedMedia} />}
        {route === 'about' && (
          <AboutView
            curatedMedia={curatedMedia}
            onOpenArchive={() => navigate('archive', { archiveTab: 'press' })}
          />
        )}
        {route === 'events' && <EventsView curatedMedia={curatedMedia} onNavigate={navigate} />}
        {route === 'tickets' && (
          <TicketsView initialShowId={selectedShowId} curatedMedia={curatedMedia} />
        )}
        {(route === 'venue' || route === 'equipment') && (
          <RentalsView
            initialTab={route === 'equipment' ? 'equipment' : 'venue'}
            curatedMedia={curatedMedia}
          />
        )}
        {route === 'archive' && (
          <ArchiveView
            initialTab={archiveTab}
            curatedMedia={curatedMedia}
            onUploadMedia={handleUploadMedia}
            onRemoveMedia={handleRemoveMedia}
            onClearAllMedia={handleClearAllMedia}
          />
        )}
        {route === 'contact' && <ContactView />}
      </main>

      {/* Dignified Editorial Institutional Footer */}
      <footer className="border-t border-[#D6CEBE] bg-[#EBE6DF] mt-16 print:hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Institution Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#12100E] border border-[#B8AD9E] p-1 shrink-0 overflow-hidden">
                  <CuratedMediaImage
                    src={MANCH_ASSETS.logo}
                    slotId="official_crest_logo"
                    curatedMedia={curatedMedia}
                    alt="Official Crest of O.C.F. Sanskritik Manch"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#1C1917]">
                    {INSTITUTION_INFO.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                    Est. 1967 · Sector 29, Chandigarh
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#44403C] leading-relaxed">
                Founded by Shri S. S. Sharma and four Ordnance Cable Factory colleagues including
                Shri Kulwant Singh and Shri I. M. Malhotra. Custodians of Northern India’s iconic
                1981 permanent four-quadrant revolving stage.
              </p>
            </div>

            {/* Cultural & Archive Links */}
            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78350F]">
                Heritage &amp; Programmes
              </p>
              <ul className="space-y-2 text-xs text-[#292524]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('about')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    History, Milestones &amp; Committee
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('events')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Ramleela, Theatre, Dance &amp; Workshops
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('archive', { archiveTab: 'press' })}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Chandigarh Press Broadsheet Archive
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('archive', { archiveTab: 'photos' })}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Photo &amp; Video Galleries
                  </button>
                </li>
              </ul>
            </div>

            {/* Bookings & Technical Services */}
            <div className="lg:col-span-2 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78350F]">
                Bookings &amp; Hire
              </p>
              <ul className="space-y-2 text-xs text-[#292524]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('tickets')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Tickets &amp; Seating Tiers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('venue')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Venue &amp; Stage Rental
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('equipment')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Technical Equipment Hire
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="hover:text-[#9A3412] cursor-pointer"
                  >
                    Directions &amp; Official Desk
                  </button>
                </li>
              </ul>
            </div>

            {/* Address & WhatsApp */}
            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78350F]">
                Sector 29 Ground
              </p>
              <p className="text-xs text-[#44403C] leading-relaxed">{INSTITUTION_INFO.address}</p>
              <p className="font-mono text-xs text-[#1C1917] tabular-nums">
                {INSTITUTION_INFO.phoneDisplay}
              </p>
              <a
                href={`https://wa.me/${INSTITUTION_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#9A3412] hover:text-[#1C1917] pt-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#D6CEBE] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono text-[#57534E]">
            <span>© {new Date().getFullYear()} O.C.F. Sanskritik Manch, Sector 29, Chandigarh.</span>
            <span>Chief Patron: S. S. Sharma · Chairperson: Anoop Verma · Director: Jyoti Swaroop Bhardwaj</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
