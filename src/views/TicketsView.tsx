import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Printer, Ticket } from 'lucide-react';
import {
  SEATING_ZONES,
  SeatingZone,
  UPCOMING_SHOWS,
} from '../data/operationsData';
import { INSTITUTION_INFO } from '../data/heritageData';
import { SeatingPlanExplorer } from '../components/SeatingPlanExplorer';
import { CuratedMediaMap } from '../utils/mediaStore';

interface TicketBookingRecord {
  refId: string;
  showId: string;
  showTitle: string;
  showDate: string;
  showTime: string;
  zoneId: SeatingZone['id'];
  zoneName: string;
  quantity: number;
  unitPriceInr: number;
  totalInr: number;
  attendeeName: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
}

const BOOKINGS_STORAGE_KEY = 'ocf_manch_ticket_bookings_v1';

interface TicketsViewProps {
  initialShowId?: string;
  curatedMedia: CuratedMediaMap;
}

export function TicketsView({ initialShowId, curatedMedia }: TicketsViewProps) {
  const [selectedShowId, setSelectedShowId] = useState<string>(
    initialShowId || UPCOMING_SHOWS[0].id
  );
  const [selectedZoneId, setSelectedZoneId] = useState<SeatingZone['id']>('VIP');
  const [quantity, setQuantity] = useState<number>(2);
  const [attendeeName, setAttendeeName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [bookings, setBookings] = useState<TicketBookingRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [latestBooking, setLatestBooking] = useState<TicketBookingRecord | null>(null);

  useEffect(() => {
    if (initialShowId && UPCOMING_SHOWS.some((s) => s.id === initialShowId)) {
      setSelectedShowId(initialShowId);
    }
  }, [initialShowId]);

  const activeShow =
    UPCOMING_SHOWS.find((s) => s.id === selectedShowId) || UPCOMING_SHOWS[0];
  const activeZone =
    SEATING_ZONES.find((z) => z.id === selectedZoneId) || SEATING_ZONES[0];

  const remainingMap = useMemo(() => {
    const base = { ...activeShow.seatsRemaining };
    bookings.forEach((b) => {
      if (b.showId === activeShow.id) {
        base[b.zoneId] = Math.max(0, base[b.zoneId] - b.quantity);
      }
    });
    return base;
  }, [activeShow, bookings]);

  const unitPriceInr =
    Math.round((activeZone.basePriceInr * activeShow.priceMultiplier) / 10) * 10;
  const totalInr = unitPriceInr * quantity;
  const availableInZone = remainingMap[activeZone.id];

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!attendeeName.trim()) {
      setFormError('Please enter the primary attendee’s full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (quantity > availableInZone) {
      setFormError(`Only ${availableInZone} seats remain in ${activeZone.name}.`);
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newRecord: TicketBookingRecord = {
      refId: `OCF-TKT-${new Date().getFullYear()}-${randomCode}`,
      showId: activeShow.id,
      showTitle: activeShow.title,
      showDate: activeShow.dateDisplay,
      showTime: activeShow.timeDisplay,
      zoneId: activeZone.id,
      zoneName: activeZone.name,
      quantity,
      unitPriceInr,
      totalInr,
      attendeeName: attendeeName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const nextBookings = [newRecord, ...bookings];
    setBookings(nextBookings);
    setLatestBooking(newRecord);
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextBookings));
    } catch {
      // Ignore storage quota errors
    }

    setAttendeeName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const buildWhatsAppLink = (record: TicketBookingRecord) => {
    const msg = encodeURIComponent(
      `Namaste O.C.F. Sanskritik Manch Desk,\n\nI have reserved seats online:\nRef ID: ${record.refId}\nEvent: ${record.showTitle}\nDate: ${record.showDate}\nSeating Stand: ${record.zoneName}\nSeats: ${record.quantity} (Total: ₹${record.totalInr.toLocaleString('en-IN')})\nName: ${record.attendeeName}\nPhone: ${record.phone}\n\nPlease confirm entry desk pickup details.`
    );
    return `https://wa.me/${INSTITUTION_INFO.whatsappNumber}?text=${msg}`;
  };

  return (
    <div className="py-10 lg:py-14 space-y-12">
      {/* Page Header */}
      <header className="border-b border-[#D6CEBE] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
          Official Box Office · Sector 29 Amphitheatre
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#1C1917] font-medium">
              Tickets &amp; Event Bookings
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right text-xs font-mono uppercase tracking-[0.12em] text-[#57534E]">
            6 Amphitheatre Stands · Instant Pass &amp; Desk Confirmation
          </div>
        </div>
      </header>

      {/* Printable Booking Confirmation Pass (appears immediately upon reservation) */}
      {latestBooking && (
        <section className="border-2 border-[#1C1917] bg-[#FBF9F5] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6CEBE]">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#9A3412] shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                  Reservation Confirmed · Heritage Entry Pass
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-medium">
                  Reference {latestBooking.refId}
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Pass</span>
              </button>
              <a
                href={buildWhatsAppLink(latestBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send to WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6">
            <div className="md:col-span-8 space-y-3">
              <p className="font-serif text-2xl text-[#1C1917]">{latestBooking.showTitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Attendee
                  </p>
                  <p className="text-[#1C1917] font-medium mt-0.5">{latestBooking.attendeeName}</p>
                  <p className="font-mono text-xs text-[#57534E] mt-0.5">{latestBooking.phone}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Schedule &amp; Venue
                  </p>
                  <p className="text-[#1C1917] mt-0.5">{latestBooking.showDate}</p>
                  <p className="font-mono text-xs text-[#57534E] mt-0.5">
                    {latestBooking.showTime} · Sector 29, Chandigarh
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 md:border-l border-[#D6CEBE] md:pl-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                  Seating Stand &amp; Tariff
                </p>
                <p className="font-serif text-xl text-[#9A3412] font-medium mt-1">
                  {latestBooking.zoneName}
                </p>
                <p className="font-mono text-xs text-[#57534E] mt-1 tabular-nums">
                  {latestBooking.quantity} Seat(s) × ₹{latestBooking.unitPriceInr}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D6CEBE] flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                  Payable / Contribution
                </span>
                <span className="font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
                  ₹{latestBooking.totalInr.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-[#57534E] mt-5 pt-4 border-t border-[#E5DFD3]">
            Present this Reference ID at the Sector 29 O.C.F. Sanskritik Manch Entry Desk 30 minutes
            prior to curtain. Seating contribution may be settled at the venue counter or confirmed
            via our official WhatsApp desk.
          </p>
        </section>
      )}

      {/* Step 1: Select Upcoming Performance */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
            Step 01 · Choose an Upcoming Show or Workshop
          </p>
          <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
            {UPCOMING_SHOWS.length} Active Listings
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#D6CEBE] bg-[#FBF9F5]">
          {UPCOMING_SHOWS.map((show, idx) => {
            const isSelected = show.id === activeShow.id;
            return (
              <button
                key={show.id}
                type="button"
                onClick={() => setSelectedShowId(show.id)}
                className={`text-left p-5 transition-colors cursor-pointer flex flex-col justify-between ${
                  idx < UPCOMING_SHOWS.length - 1
                    ? 'border-b lg:border-b-0 lg:border-r border-[#D6CEBE]'
                    : ''
                } ${
                  isSelected
                    ? 'bg-[#1C1917] text-[#F7F4EE]'
                    : 'bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EBE6DF]'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      isSelected ? 'text-[#E7D8C9]' : 'text-[#9A3412]'
                    }`}
                  >
                    {show.category}
                  </p>
                  <h3 className="font-serif text-xl leading-snug font-medium mt-1.5">
                    {show.title}
                  </h3>
                </div>
                <div
                  className={`mt-4 pt-3 border-t text-xs font-mono ${
                    isSelected
                      ? 'border-[#3F3A36] text-[#D6CEBE]'
                      : 'border-[#E5DFD3] text-[#57534E]'
                  }`}
                >
                  <p>{show.dateDisplay}</p>
                  <p className="mt-0.5 text-[11px]">{show.timeDisplay}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Show Brief Bar */}
        <div className="border border-[#D6CEBE] bg-[#F7F4EE] px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl text-[#1C1917] font-medium">{activeShow.title}</p>
            <p className="text-sm text-[#44403C] mt-1 max-w-3xl">{activeShow.synopsis}</p>
          </div>
          <div className="font-mono text-xs text-[#57534E] shrink-0 space-y-1">
            <p className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>{activeShow.dateDisplay}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>{activeShow.duration}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Step 2: Interactive Seating Plan Selector */}
      <section className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
          Step 02 · Select Seating Stand (VIP · Lounge 1 · Lounge 2 · Gold · Silver · Bronze)
        </p>
        <SeatingPlanExplorer
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
          priceMultiplier={activeShow.priceMultiplier}
          seatsRemaining={remainingMap}
          curatedMedia={curatedMedia}
          heading="Interactive Seating Stand Selection"
        />
      </section>

      {/* Step 3: Reservation Form & Order Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#D6CEBE] bg-[#FBF9F5]">
        <form
          onSubmit={handleConfirmBooking}
          className="lg:col-span-7 p-6 sm:p-8 lg:border-r border-b lg:border-b-0 border-[#D6CEBE] space-y-5"
        >
          <div className="pb-4 border-b border-[#E5DFD3]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
              Step 03 · Attendee Details &amp; Seat Count
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-1">
              Complete Ticket Reservation
            </h2>
          </div>

          {formError && (
            <div className="p-3.5 border border-[#9A3412] bg-[#F3EAE3] text-xs font-mono text-[#9A3412]">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="tkt-name"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="tkt-name"
                type="text"
                required
                value={attendeeName}
                onChange={(e) => setAttendeeName(e.target.value)}
                placeholder="e.g. Rajeshwar Sharma"
                className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] focus:border-[#1C1917] focus:outline-none text-sm text-[#1C1917]"
              />
            </div>

            <div>
              <label
                htmlFor="tkt-phone"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Mobile / WhatsApp Number *
              </label>
              <input
                id="tkt-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] focus:border-[#1C1917] focus:outline-none text-sm text-[#1C1917] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="tkt-email"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Email Address (Optional)
              </label>
              <input
                id="tkt-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] focus:border-[#1C1917] focus:outline-none text-sm text-[#1C1917]"
              />
            </div>

            <div>
              <label
                htmlFor="tkt-qty"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Number of Seats (Max 10)
              </label>
              <div className="flex items-center border border-[#D6CEBE] bg-[#F7F4EE]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 font-mono text-sm hover:bg-[#EBE6DF] cursor-pointer"
                  aria-label="Decrease seats"
                >
                  −
                </button>
                <span className="flex-1 text-center font-mono text-sm text-[#1C1917] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, availableInZone, q + 1))}
                  className="px-4 py-2.5 font-mono text-sm hover:bg-[#EBE6DF] cursor-pointer"
                  aria-label="Increase seats"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="tkt-notes"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
            >
              Accessibility or Seating Notes (Optional)
            </label>
            <input
              id="tkt-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Senior citizen aisle preference or family group seating"
              className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] focus:border-[#1C1917] focus:outline-none text-sm text-[#1C1917]"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Ticket className="w-4 h-4" />
            <span>Confirm &amp; Generate Heritage Pass</span>
          </button>
        </form>

        {/* Right Live Tariff Summary */}
        <aside className="lg:col-span-5 p-6 sm:p-8 bg-[#F7F4EE] flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C] pb-3 border-b border-[#D6CEBE]">
              Booking Summary
            </p>
            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Performance</dt>
                <dd className="text-[#1C1917] font-medium text-right">{activeShow.code}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Date</dt>
                <dd className="text-[#1C1917] text-right">{activeShow.dateDisplay}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Seating Stand</dt>
                <dd className="text-[#9A3412] font-medium text-right">{activeZone.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Tariff × Quantity</dt>
                <dd className="font-mono text-[#1C1917] tabular-nums text-right">
                  ₹{unitPriceInr} × {quantity}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D6CEBE]">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#57534E]">
                Total Contribution
              </span>
              <span className="font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
                ₹{totalInr.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-xs text-[#57534E] mt-3 leading-relaxed">
              Proceeds directly support artist stipends, turntable maintenance, and youth stagecraft
              workshops under Finance Head Vishal Saxena’s transparent institutional ledger.
            </p>
          </div>
        </aside>
      </section>

      {/* Session Bookings History Ledger */}
      {bookings.length > 0 && (
        <section className="border-t border-[#D6CEBE] pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-4">
            Your Confirmed Passes ({bookings.length})
          </p>
          <div className="border border-[#D6CEBE] divide-y divide-[#D6CEBE] bg-[#FBF9F5]">
            {bookings.map((rec) => (
              <div
                key={rec.refId}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#9A3412] font-medium tabular-nums">
                    {rec.refId} · {rec.zoneName} ({rec.quantity} Seat{rec.quantity > 1 ? 's' : ''})
                  </p>
                  <p className="font-serif text-xl text-[#1C1917] mt-0.5">{rec.showTitle}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    {rec.attendeeName} · {rec.showDate}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                    ₹{rec.totalInr.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLatestBooking(rec)}
                    className="px-3.5 py-2 border border-[#D6CEBE] hover:border-[#1C1917] text-[11px] font-mono uppercase tracking-[0.12em] text-[#1C1917] cursor-pointer"
                  >
                    View Pass
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
