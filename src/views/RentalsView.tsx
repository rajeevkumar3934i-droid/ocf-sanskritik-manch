import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  Speaker,
  Trash2,
} from 'lucide-react';
import {
  EquipmentCategory,
  TECHNICAL_EQUIPMENT,
  VENUE_PACKAGES,
} from '../data/operationsData';
import { INSTITUTION_INFO, MANCH_ASSETS } from '../data/heritageData';
import { RevolvingStageExplorer } from '../components/RevolvingStageExplorer';
import { SeatingPlanExplorer } from '../components/SeatingPlanExplorer';
import { CuratedMediaImage } from '../components/CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';

interface RentalsViewProps {
  initialTab: 'venue' | 'equipment';
  curatedMedia: CuratedMediaMap;
}

const EQUIPMENT_CATEGORIES: Array<'All' | EquipmentCategory> = [
  'All',
  'Lighting Fixtures',
  'Dimmers & Power',
  'Lighting Consoles',
  'Sound & Line Array',
  'Microphones & Monitors',
  'Projectors & Stagecraft',
];

interface VenueSubmission {
  refId: string;
  orgName: string;
  contactName: string;
  phone: string;
  eventDate: string;
  eventType: string;
  guests: string;
  packageName: string;
  packageRate: number;
  notes: string;
}

interface QuoteSubmission {
  refId: string;
  clientName: string;
  organization: string;
  phone: string;
  eventDate: string;
  venueAddress: string;
  days: number;
  includeTechCrew: boolean;
  items: Array<{ name: string; sku: string; qty: number; rate: number }>;
  totalInr: number;
}

export function RentalsView({ initialTab, curatedMedia }: RentalsViewProps) {
  const [activeTab, setActiveTab] = useState<'venue' | 'equipment'>(initialTab);

  // Venue booking form state
  const [selectedPackageId, setSelectedPackageId] = useState<string>(VENUE_PACKAGES[1].id);
  const [venueOrg, setVenueOrg] = useState('');
  const [venueContact, setVenueContact] = useState('');
  const [venuePhone, setVenuePhone] = useState('');
  const [venueDate, setVenueDate] = useState('');
  const [venueEventType, setVenueEventType] = useState('Theatre / Cultural Performance');
  const [venueGuests, setVenueGuests] = useState('800–1,500');
  const [venueNotes, setVenueNotes] = useState('');
  const [venueReceipt, setVenueReceipt] = useState<VenueSubmission | null>(null);

  // Equipment quotation builder state
  const [equipCategory, setEquipCategory] = useState<'All' | EquipmentCategory>('All');
  const [cart, setCart] = useState<Record<string, number>>({
    'eq-pearl-mini': 1,
    'eq-dimmer-48kw': 1,
    'eq-mixer-32ch': 1,
    'eq-linears-6': 4,
  });
  const [rentalDays, setRentalDays] = useState<number>(1);
  const [includeTechCrew, setIncludeTechCrew] = useState<boolean>(true);
  const [quoteName, setQuoteName] = useState('');
  const [quoteOrg, setQuoteOrg] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteDate, setQuoteDate] = useState('');
  const [quoteVenue, setQuoteVenue] = useState('O.C.F. Sector 29 / Chandigarh Tricity');
  const [quoteReceipt, setQuoteReceipt] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredEquipment = useMemo(() => {
    if (equipCategory === 'All') return TECHNICAL_EQUIPMENT;
    return TECHNICAL_EQUIPMENT.filter((item) => item.category === equipCategory);
  }, [equipCategory]);

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = TECHNICAL_EQUIPMENT.find((eq) => eq.id === id);
        return item ? { item, qty } : null;
      })
      .filter((x): x is { item: (typeof TECHNICAL_EQUIPMENT)[number]; qty: number } => x !== null);
  }, [cart]);

  const equipmentDailySubtotal = cartLines.reduce(
    (sum, line) => sum + line.item.dailyRateInr * line.qty,
    0
  );
  const techCrewDailyRate = includeTechCrew ? 3500 : 0;
  const quoteGrandTotal = (equipmentDailySubtotal + techCrewDailyRate) * rentalDays;

  const updateCartQty = (id: string, delta: number, maxQty: number) => {
    setCart((prev) => {
      const nextVal = Math.max(0, Math.min(maxQty, (prev[id] || 0) + delta));
      const updated = { ...prev };
      if (nextVal === 0) {
        delete updated[id];
      } else {
        updated[id] = nextVal;
      }
      return updated;
    });
  };

  const applyPreset = (preset: 'lighting' | 'sound' | 'full') => {
    if (preset === 'lighting') {
      setCart({
        'eq-par': 12,
        'eq-fresnel': 8,
        'eq-pc': 6,
        'eq-profile': 4,
        'eq-led': 8,
        'eq-dimmer-48kw': 2,
        'eq-dimmer-24kw': 1,
        'eq-tiger-touch': 1,
        'eq-cables-power': 2,
      });
    } else if (preset === 'sound') {
      setCart({
        'eq-mixer-32ch': 1,
        'eq-amplifiers': 5,
        'eq-speakers-10': 6,
        'eq-bass-2': 2,
        'eq-linears-6': 6,
        'eq-mics-wireless': 4,
        'eq-cables-power': 1,
      });
    } else {
      setCart({
        'eq-par': 16,
        'eq-fresnel': 10,
        'eq-pc': 8,
        'eq-profile': 6,
        'eq-led': 12,
        'eq-dimmer-48kw': 3,
        'eq-dimmer-24kw': 2,
        'eq-pearl-mini': 1,
        'eq-tiger-touch': 1,
        'eq-mixer-32ch': 1,
        'eq-amplifiers': 5,
        'eq-speakers-10': 10,
        'eq-bass-2': 2,
        'eq-linears-6': 6,
        'eq-cables-power': 3,
      });
    }
  };

  const handleVenueSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pkg = VENUE_PACKAGES.find((p) => p.id === selectedPackageId) || VENUE_PACKAGES[0];
    const ref = `OCF-VEN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setVenueReceipt({
      refId: ref,
      orgName: venueOrg.trim() || 'Independent Production',
      contactName: venueContact.trim(),
      phone: venuePhone.trim(),
      eventDate: venueDate || 'Dates to be finalized',
      eventType: venueEventType,
      guests: venueGuests,
      packageName: pkg.name,
      packageRate: pkg.rateInr,
      notes: venueNotes.trim(),
    });
  };

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cartLines.length === 0) return;
    const ref = `OCF-EQP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setQuoteReceipt({
      refId: ref,
      clientName: quoteName.trim(),
      organization: quoteOrg.trim() || 'Production Team',
      phone: quotePhone.trim(),
      eventDate: quoteDate || 'Schedule TBA',
      venueAddress: quoteVenue.trim(),
      days: rentalDays,
      includeTechCrew,
      items: cartLines.map((l) => ({
        name: l.item.name,
        sku: l.item.sku,
        qty: l.qty,
        rate: l.item.dailyRateInr,
      })),
      totalInr: quoteGrandTotal,
    });
  };

  const buildVenueWhatsAppUrl = (r: VenueSubmission) => {
    const text = encodeURIComponent(
      `Namaste O.C.F. Sanskritik Manch,\n\nVenue Availability & Booking Enquiry (${r.refId}):\nPackage: ${r.packageName} (Est. ₹${r.packageRate.toLocaleString('en-IN')})\nOrganization: ${r.orgName}\nContact: ${r.contactName} (${r.phone})\nPreferred Date: ${r.eventDate}\nEvent Type: ${r.eventType}\nExpected Audience: ${r.guests}\nNotes: ${r.notes || 'None'}`
    );
    return `https://wa.me/${INSTITUTION_INFO.whatsappNumber}?text=${text}`;
  };

  const buildQuoteWhatsAppUrl = (q: QuoteSubmission) => {
    const lineSummary = q.items
      .map((i) => `- ${i.qty}x ${i.name} (₹${i.rate}/day)`)
      .join('\n');
    const text = encodeURIComponent(
      `Namaste Kapil Verma / O.C.F. Technical Desk,\n\nEquipment Rental Quotation Request (${q.refId}):\nClient: ${q.clientName} (${q.organization})\nPhone: ${q.phone}\nEvent Date: ${q.eventDate} · Duration: ${q.days} day(s)\nLocation: ${q.venueAddress}\nOCF Technical Crew: ${q.includeTechCrew ? 'Included' : 'Not requested'}\n\nSelected Gear:\n${lineSummary}\n\nEstimated Total: ₹${q.totalInr.toLocaleString('en-IN')}`
    );
    return `https://wa.me/${INSTITUTION_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="py-10 lg:py-14 space-y-12">
      {/* Unified Rentals Header + Sub-Tab Switcher */}
      <header className="border-b border-[#D6CEBE] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
          Production Facilities &amp; Technical Services · Sector 29, Chandigarh
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#1C1917] font-medium">
              {activeTab === 'venue'
                ? 'Venue & Revolving Stage Rental'
                : 'Technical Equipment Rental & Quotation'}
            </h1>
            <p className="text-[15px] text-[#57534E] mt-3 max-w-2xl">
              {activeTab === 'venue'
                ? 'Hire Sector 29’s iconic 32-foot four-quadrant revolving stagehouse, Rooms 5–9 backstage wings, and six-tier open-air amphitheatre.'
                : 'In-house theatrical lighting fixtures, 48 kW / 24 kW dimmer racks, Avolites Pearl Mini & Tiger Touch desks, and our 32-channel line-array audio system—maintained by Technical Head Kapil Verma.'}
            </p>
          </div>

          <div className="flex items-center border border-[#1C1917] bg-[#FBF9F5] shrink-0 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setActiveTab('venue')}
              className={`px-5 py-3 text-xs font-mono uppercase tracking-[0.13em] flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === 'venue'
                  ? 'bg-[#1C1917] text-[#F7F4EE]'
                  : 'text-[#1C1917] hover:bg-[#EBE6DF]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Venue Rental</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('equipment')}
              className={`px-5 py-3 text-xs font-mono uppercase tracking-[0.13em] flex items-center gap-2 border-l border-[#1C1917] transition-colors cursor-pointer ${
                activeTab === 'equipment'
                  ? 'bg-[#1C1917] text-[#F7F4EE]'
                  : 'text-[#1C1917] hover:bg-[#EBE6DF]'
              }`}
            >
              <Speaker className="w-3.5 h-3.5" />
              <span>Technical Equipment</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== TAB 1: VENUE RENTAL ==================== */}
      {activeTab === 'venue' && (
        <div className="space-y-14">
          {/* Interactive Revolving Stage Blueprint & Rooms 1–9 */}
          <RevolvingStageExplorer curatedMedia={curatedMedia} compact />

          {/* Interactive Audience Seating Plan */}
          <SeatingPlanExplorer
            curatedMedia={curatedMedia}
            heading="Amphitheatre Capacity & Stand Specifications (~3,990 Seats)"
          />

          {/* Auditorium & Facilities Ledger */}
          <section className="grid grid-cols-1 md:grid-cols-3 border border-[#D6CEBE] bg-[#FBF9F5]">
            <div className="p-6 md:border-r border-b md:border-b-0 border-[#D6CEBE]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                Stagehouse &amp; Wings
              </p>
              <h3 className="font-serif text-2xl text-[#1C1917] mt-1.5">Rooms 1–9 Included</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#44403C]">
                <li>— 32 ft Ø permanent 4-quadrant turntable (3 ft elevation)</li>
                <li>— Room 5: 10×10 ft central Sutradhar &amp; pivot hub</li>
                <li>— Room 6: Front-right technical control booth + steps</li>
                <li>— Room 7 Store, Room 8 Makeup &amp; Room 9 Costume wing</li>
              </ul>
            </div>
            <div className="p-6 md:border-r border-b md:border-b-0 border-[#D6CEBE]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                Power &amp; Rigging
              </p>
              <h3 className="font-serif text-2xl text-[#1C1917] mt-1.5">Production Infrastructure</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#44403C]">
                <li>— Heavy 3-phase stage electrical distribution</li>
                <li>— Overhead proscenium bars for PAR, Fresnel, PC &amp; Profile</li>
                <li>— Direct DMX &amp; multicore snake conduits to Room 6</li>
                <li>— Optional full in-house sound &amp; lighting bundle</li>
              </ul>
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                Audience &amp; Campus
              </p>
              <h3 className="font-serif text-2xl text-[#1C1917] mt-1.5">Sector 29 Hospitality</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#44403C]">
                <li>— VIP, Lounge 1, Lounge 2, Gold, Silver &amp; Bronze tiers</li>
                <li>— Wide Park 12 Sector 29 approach &amp; bus/car parking</li>
                <li>— Drinking water stations &amp; dedicated entry gates</li>
                <li>— Stage Manager (Vikram Malhotra) coordination desk</li>
              </ul>
            </div>
          </section>

          {/* Transparent Rental Packages */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
                  Institutional Tariff · Subsidized Rates for Community &amp; Schools
                </p>
                <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-1">
                  Venue Rental Packages
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('equipment')}
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] cursor-pointer"
              >
                Need Sound &amp; Lighting Equipment Too? →
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#D6CEBE] bg-[#FBF9F5]">
              {VENUE_PACKAGES.map((pkg, idx) => {
                const isSelected = pkg.id === selectedPackageId;
                return (
                  <div
                    key={pkg.id}
                    className={`p-6 sm:p-7 flex flex-col justify-between ${
                      idx < 2 ? 'border-b lg:border-b-0 lg:border-r border-[#D6CEBE]' : ''
                    } ${isSelected ? 'bg-[#F3EAE3]' : 'bg-[#FBF9F5]'}`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                          {pkg.duration}
                        </span>
                        <span className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                          ₹{pkg.rateInr.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-4">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-[#57534E] mt-2 leading-relaxed">{pkg.idealFor}</p>
                      <ul className="mt-5 space-y-2 text-sm text-[#292524]">
                        {pkg.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <span className="font-mono text-[#9A3412]">—</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`mt-6 w-full py-3 text-xs font-mono uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                          : 'bg-[#F7F4EE] text-[#1C1917] border-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EE]'
                      }`}
                    >
                      {isSelected ? 'Selected in Enquiry Form' : 'Select This Package'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Availability Enquiry & Venue Booking Request Form */}
          <section className="border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-8">
            {venueReceipt ? (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D6CEBE]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#9A3412]" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                        Venue Enquiry Logged · Ref {venueReceipt.refId}
                      </p>
                      <h3 className="font-serif text-2xl text-[#1C1917]">
                        Availability Request Ready for Dispatch
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildVenueWhatsAppUrl(venueReceipt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp Desk</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setVenueReceipt(null)}
                      className="px-4 py-2.5 border border-[#D6CEBE] text-xs font-mono uppercase tracking-[0.12em] text-[#1C1917] cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#78716C]">Package</dt>
                    <dd className="text-[#1C1917] font-medium mt-0.5">
                      {venueReceipt.packageName} (₹{venueReceipt.packageRate.toLocaleString('en-IN')})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#78716C]">
                      Preferred Date &amp; Guests
                    </dt>
                    <dd className="text-[#1C1917] mt-0.5">
                      {venueReceipt.eventDate} · {venueReceipt.guests}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#78716C]">Contact</dt>
                    <dd className="text-[#1C1917] mt-0.5">
                      {venueReceipt.contactName} ({venueReceipt.phone})
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <form onSubmit={handleVenueSubmit} className="space-y-6">
                <div className="pb-4 border-b border-[#E5DFD3]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
                    Availability Enquiry &amp; Booking Request
                  </p>
                  <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-1">
                    Check Sector 29 Dates &amp; Reserve the Stage
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="ven-pkg"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Selected Rental Package
                    </label>
                    <select
                      id="ven-pkg"
                      value={selectedPackageId}
                      onChange={(e) => setSelectedPackageId(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    >
                      {VENUE_PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — ₹{p.rateInr.toLocaleString('en-IN')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ven-date"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Preferred Event Date *
                    </label>
                    <input
                      id="ven-date"
                      type="date"
                      required
                      value={venueDate}
                      onChange={(e) => setVenueDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ven-type"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Programme Category
                    </label>
                    <select
                      id="ven-type"
                      value={venueEventType}
                      onChange={(e) => setVenueEventType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    >
                      <option>Theatre / Cultural Performance</option>
                      <option>Classical Music &amp; Dance Concert</option>
                      <option>School / University Annual Function</option>
                      <option>Devotional / Community Festival</option>
                      <option>Film / Documentary Shoot</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ven-org"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Organization / Troupe Name
                    </label>
                    <input
                      id="ven-org"
                      type="text"
                      value={venueOrg}
                      onChange={(e) => setVenueOrg(e.target.value)}
                      placeholder="e.g. Chandigarh Repertory Theatre"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ven-contact"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="ven-contact"
                      type="text"
                      required
                      value={venueContact}
                      onChange={(e) => setVenueContact(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ven-phone"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="ven-phone"
                      type="tel"
                      required
                      value={venuePhone}
                      onChange={(e) => setVenuePhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="ven-guests"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Estimated Audience Size
                    </label>
                    <select
                      id="ven-guests"
                      value={venueGuests}
                      onChange={(e) => setVenueGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    >
                      <option>Up to 500 (VIP &amp; Lounges)</option>
                      <option>800–1,500 (VIP, Lounges &amp; Gold)</option>
                      <option>1,500–2,800 (Up to Silver Stand)</option>
                      <option>2,800–4,000 (Full Amphitheatre)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label
                      htmlFor="ven-notes"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                    >
                      Stage Rotation &amp; Rehearsal Requirements
                    </label>
                    <input
                      id="ven-notes"
                      type="text"
                      value={venueNotes}
                      onChange={(e) => setVenueNotes(e.target.value)}
                      placeholder="e.g. Require all 4 quadrants dressed 1 day prior + Pearl Mini lighting bundle"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-sm text-[#1C1917]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  Submit Venue Availability Request
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {/* ==================== TAB 2: TECHNICAL EQUIPMENT RENTAL ==================== */}
      {activeTab === 'equipment' && (
        <div className="space-y-12">
          {/* 3 Authentic Studio Equipment Showcase Plates */}
          <section className="grid grid-cols-1 md:grid-cols-3 border border-[#D6CEBE] bg-[#FBF9F5]">
            <figure className="md:border-r border-b md:border-b-0 border-[#D6CEBE]">
              <div className="aspect-[4/3] overflow-hidden bg-[#1C1917]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.lightingFixtures}
                  slotId="tech_plate_fixtures"
                  curatedMedia={curatedMedia}
                  alt="Stage Lighting Fixtures: PAR, Fresnel, PC, Profile, and LED"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-[#D6CEBE]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                  Theatrical Fixtures
                </p>
                <p className="font-serif text-xl text-[#1C1917] mt-0.5">
                  PAR · Fresnels · P.C. · Profile · LED
                </p>
              </figcaption>
            </figure>

            <figure className="md:border-r border-b md:border-b-0 border-[#D6CEBE]">
              <div className="aspect-[4/3] overflow-hidden bg-[#1C1917]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.lightingConsoles}
                  slotId="tech_plate_consoles"
                  curatedMedia={curatedMedia}
                  alt="Avolites Pearl Mini & Tiger Touch Consoles with 48kW and 24kW Dimmer Racks"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-[#D6CEBE]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                  Control &amp; 5 Dimmer Racks
                </p>
                <p className="font-serif text-xl text-[#1C1917] mt-0.5">
                  Pearl Mini · Tiger Touch · 3×48 kW &amp; 2×24 kW
                </p>
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-[#1C1917]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.soundSystem}
                  slotId="tech_plate_sound"
                  curatedMedia={curatedMedia}
                  alt="32-Channel Audio Mixer, 5 Amplifiers, 10 Speakers, 2 Bass Subwoofers, and 6 Line Array Modules"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-[#D6CEBE]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                  Concert Sound &amp; Line Array
                </p>
                <p className="font-serif text-xl text-[#1C1917] mt-0.5">
                  32-Ch Mixer · 5 Amps · 10 Speakers · 2 Bass · 6 Linears
                </p>
              </figcaption>
            </figure>
          </section>

          {/* Interactive Inventory + Live Quotation Builder Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Category Filter & Full Equipment Ledger */}
            <div className="lg:col-span-7 space-y-5">
              {/* Quick Rig Presets + Category Filter */}
              <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DFD3]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Quick Load Presets:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => applyPreset('lighting')}
                      className="px-2.5 py-1 border border-[#D6CEBE] hover:border-[#1C1917] font-mono text-[10px] uppercase tracking-[0.1em] text-[#1C1917] cursor-pointer"
                    >
                      Stage Lighting Rig
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('sound')}
                      className="px-2.5 py-1 border border-[#D6CEBE] hover:border-[#1C1917] font-mono text-[10px] uppercase tracking-[0.1em] text-[#1C1917] cursor-pointer"
                    >
                      32-Ch Sound &amp; Linear Rig
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('full')}
                      className="px-2.5 py-1 border border-[#9A3412] text-[#9A3412] hover:bg-[#9A3412] hover:text-[#F7F4EE] font-mono text-[10px] uppercase tracking-[0.1em] cursor-pointer transition-colors"
                    >
                      Complete Festival Rig
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {EQUIPMENT_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setEquipCategory(cat)}
                      className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                        equipCategory === cat
                          ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                          : 'bg-[#F7F4EE] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Equipment Items List */}
              <div className="border border-[#D6CEBE] divide-y divide-[#D6CEBE] bg-[#FBF9F5]">
                {filteredEquipment.map((item) => {
                  const qtyInCart = cart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                          <span className="text-[#9A3412]">{item.category}</span>
                          <span>·</span>
                          <span className="tabular-nums">{item.sku}</span>
                          <span>·</span>
                          <span className="tabular-nums text-[#1C1917]">
                            Stock: {item.availableQty} {item.unitLabel}
                            {item.availableQty > 1 ? 's' : ''}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-[#1C1917] font-medium">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#57534E] leading-relaxed">{item.specs}</p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <p className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                          ₹{item.dailyRateInr.toLocaleString('en-IN')}
                          <span className="text-[10px] font-normal text-[#78716C]"> / day</span>
                        </p>

                        <div className="flex items-center border border-[#D6CEBE] bg-[#F7F4EE]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1, item.availableQty)}
                            disabled={qtyInCart === 0}
                            className="p-2 hover:bg-[#EBE6DF] disabled:opacity-30 cursor-pointer"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center font-mono text-xs font-semibold tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1, item.availableQty)}
                            disabled={qtyInCart >= item.availableQty}
                            className="p-2 hover:bg-[#EBE6DF] disabled:opacity-30 cursor-pointer"
                            aria-label={`Add one ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Columns: Live Quotation Builder & Dispatch Form */}
            <aside className="lg:col-span-5 border border-[#1C1917] bg-[#FBF9F5] p-5 sm:p-6 lg:sticky lg:top-24 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#D6CEBE]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                    Technical Head: Kapil Verma
                  </p>
                  <h2 className="font-serif text-2xl text-[#1C1917] font-medium mt-0.5">
                    Equipment Quotation Builder
                  </h2>
                </div>
                {cartLines.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart({})}
                    className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#78716C] hover:text-[#9A3412] flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {quoteReceipt ? (
                <div className="space-y-4">
                  <div className="p-4 border border-[#9A3412] bg-[#F3EAE3]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                      Quotation Dossier Ready · {quoteReceipt.refId}
                    </p>
                    <p className="font-serif text-xl text-[#1C1917] mt-1">
                      Est. Total: ₹{quoteReceipt.totalInr.toLocaleString('en-IN')} ({quoteReceipt.days}{' '}
                      day{quoteReceipt.days > 1 ? 's' : ''})
                    </p>
                    <p className="text-xs text-[#57534E] mt-1">
                      {quoteReceipt.clientName} · {quoteReceipt.eventDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildQuoteWhatsAppUrl(quoteReceipt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.12em] flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Quotation</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="py-3 px-4 border border-[#1C1917] text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuoteReceipt(null)}
                    className="w-full py-2 text-xs font-mono uppercase tracking-[0.12em] text-[#57534E] underline underline-offset-4 cursor-pointer"
                  >
                    Modify Equipment List
                  </button>
                </div>
              ) : (
                <>
                  {/* Selected Items List */}
                  {cartLines.length === 0 ? (
                    <p className="text-sm text-[#57534E] py-4 text-center border border-dashed border-[#D6CEBE]">
                      Add fixtures, consoles, dimmers, or sound gear from the inventory ledger to
                      build your quotation.
                    </p>
                  ) : (
                    <div className="max-h-56 overflow-y-auto divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
                      {cartLines.map(({ item, qty }) => (
                        <div
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="text-[#1C1917] font-medium truncate">{item.name}</p>
                            <p className="font-mono text-[10px] text-[#78716C] tabular-nums">
                              {qty} × ₹{item.dailyRateInr.toLocaleString('en-IN')}/day
                            </p>
                          </div>
                          <span className="font-mono text-[#1C1917] font-medium tabular-nums shrink-0">
                            ₹{(qty * item.dailyRateInr).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Duration & Technician Toggle */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="eq-days"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                      >
                        Rental Days
                      </label>
                      <div className="flex items-center border border-[#D6CEBE] bg-[#F7F4EE]">
                        <button
                          type="button"
                          onClick={() => setRentalDays((d) => Math.max(1, d - 1))}
                          className="px-3 py-2 font-mono text-xs cursor-pointer"
                        >
                          −
                        </button>
                        <span className="flex-1 text-center font-mono text-xs tabular-nums">
                          {rentalDays} Day{rentalDays > 1 ? 's' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => setRentalDays((d) => Math.min(15, d + 1))}
                          className="px-3 py-2 font-mono text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-end">
                      <label className="w-full flex items-center gap-2 p-2.5 border border-[#D6CEBE] bg-[#F7F4EE] cursor-pointer text-xs text-[#1C1917]">
                        <input
                          type="checkbox"
                          checked={includeTechCrew}
                          onChange={(e) => setIncludeTechCrew(e.target.checked)}
                          className="accent-[#9A3412]"
                        />
                        <span>OCF Tech Crew (+₹3,500/d)</span>
                      </label>
                    </div>
                  </div>

                  {/* Subtotal Summary */}
                  <div className="bg-[#F7F4EE] border border-[#D6CEBE] p-4 space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#57534E]">
                      <span>Equipment Daily Rate ({cartLines.length} items)</span>
                      <span className="font-mono tabular-nums">
                        ₹{equipmentDailySubtotal.toLocaleString('en-IN')}/day
                      </span>
                    </div>
                    {includeTechCrew && (
                      <div className="flex justify-between text-[#57534E]">
                        <span>Console Operator &amp; Rigging Crew</span>
                        <span className="font-mono tabular-nums">₹3,500/day</span>
                      </div>
                    )}
                    <div className="pt-2 mt-2 border-t border-[#D6CEBE] flex justify-between items-baseline">
                      <span className="font-mono uppercase tracking-[0.12em] text-[#1C1917] font-medium">
                        Est. Total ({rentalDays}d)
                      </span>
                      <span className="font-mono text-xl font-semibold text-[#9A3412] tabular-nums">
                        ₹{quoteGrandTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Quotation Dispatch Form */}
                  <form onSubmit={handleQuoteSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                        placeholder="Your Full Name *"
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917]"
                      />
                      <input
                        type="tel"
                        required
                        value={quotePhone}
                        onChange={(e) => setQuotePhone(e.target.value)}
                        placeholder="Phone / WhatsApp *"
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917] tabular-nums"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={quoteOrg}
                        onChange={(e) => setQuoteOrg(e.target.value)}
                        placeholder="Organization / Event"
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917]"
                      />
                      <input
                        type="date"
                        required
                        value={quoteDate}
                        onChange={(e) => setQuoteDate(e.target.value)}
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917]"
                      />
                    </div>
                    <input
                      type="text"
                      value={quoteVenue}
                      onChange={(e) => setQuoteVenue(e.target.value)}
                      placeholder="Venue / Site Address in Chandigarh Tricity"
                      className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917]"
                    />
                    <button
                      type="submit"
                      disabled={cartLines.length === 0}
                      className="w-full py-3 bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-40 text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] transition-colors cursor-pointer"
                    >
                      Generate Official Quotation
                    </button>
                  </form>
                </>
              )}
            </aside>
          </section>
        </div>
      )}
    </div>
  );
}
