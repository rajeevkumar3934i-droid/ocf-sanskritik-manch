import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { INSTITUTION_INFO, MANAGEMENT_COMMITTEE } from '../data/heritageData';

export function ContactView() {
  const [topic, setTopic] = useState('Tickets & Show Schedule');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [message, setMessage] = useState('');
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const composedText = encodeURIComponent(
      `Namaste O.C.F. Sanskritik Manch Desk,\n\nTopic: ${topic}\nName: ${senderName.trim()}\nPhone: ${senderPhone.trim()}\n\nMessage:\n${message.trim()}`
    );
    setPreparedLink(`https://wa.me/${INSTITUTION_INFO.whatsappNumber}?text=${composedText}`);
  };

  return (
    <div className="py-10 lg:py-14 space-y-14">
      {/* Header */}
      <header className="border-b border-[#D6CEBE] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
          Visit &amp; Enquiries · Sector 29, Chandigarh
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#1C1917] font-medium">
              Location, Directions &amp; Official Desk
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a
              href={INSTITUTION_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#9A3412] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.14em] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Split: Location & Directions + WhatsApp Enquiry Composer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#D6CEBE] bg-[#FBF9F5]">
        {/* Left: Sector 29 Address, Landmarks & Hours */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:border-r border-b lg:border-b-0 border-[#D6CEBE] space-y-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
              Performance Ground &amp; Stagehouse
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium">
              {INSTITUTION_INFO.name}
            </h2>
            <p className="text-sm text-[#44403C] leading-relaxed mt-3 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
              <span>{INSTITUTION_INFO.address}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#E5DFD3] text-sm">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>Booking &amp; WhatsApp Desk</span>
              </p>
              <p className="font-mono text-sm text-[#1C1917] mt-1.5 tabular-nums">
                {INSTITUTION_INFO.phoneDisplay}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>Official Correspondence</span>
              </p>
              <p className="font-mono text-xs text-[#1C1917] mt-1.5 break-all">
                {INSTITUTION_INFO.email}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>Desk &amp; Rehearsal Hours</span>
              </p>
              <p className="text-xs text-[#44403C] mt-1">{INSTITUTION_INFO.visitingHours}</p>
              <p className="text-xs text-[#44403C] mt-0.5">{INSTITUTION_INFO.rehearsalHours}</p>
            </div>
          </div>

          {/* Chandigarh Approach Landmarks */}
          <div className="pt-6 border-t border-[#E5DFD3] space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78350F]">
              Reaching Sector 29 O.C.F. Colony
            </p>
            <dl className="divide-y divide-[#E5DFD3] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#44403C]">From Tribune Chowk (NH-5)</dt>
                <dd className="font-mono text-xs text-[#1C1917] tabular-nums">1.8 km · ~5 mins</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#44403C]">From Sector 17 Plaza / ISBT-17</dt>
                <dd className="font-mono text-xs text-[#1C1917] tabular-nums">4.2 km · ~10 mins</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#44403C]">From Chandigarh Railway Station</dt>
                <dd className="font-mono text-xs text-[#1C1917] tabular-nums">5.1 km · ~12 mins</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#44403C]">From Elante Mall / Industrial Area Ph. 1</dt>
                <dd className="font-mono text-xs text-[#1C1917] tabular-nums">2.2 km · ~6 mins</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: WhatsApp Enquiry Composer */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F7F4EE]">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
            Direct Committee Response
          </p>
          <h2 className="font-serif text-3xl text-[#1C1917] font-medium">
            WhatsApp &amp; Desk Enquiry
          </h2>
          <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
            Compose your enquiry below to prepare a structured message for our Sector 29 booking,
            technical equipment, or archival committee desk.
          </p>

          {preparedLink ? (
            <div className="mt-6 border border-[#1C1917] bg-[#FBF9F5] p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#9A3412]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">
                  Enquiry Prepared for WhatsApp Desk
                </span>
              </div>
              <p className="text-sm text-[#44403C]">
                Your structured enquiry for <strong>{topic}</strong> is ready. Click below to open
                WhatsApp and transmit directly to the O.C.F. Sanskritik Manch desk.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={preparedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.14em] flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp &amp; Send</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreparedLink(null)}
                  className="px-5 py-3 border border-[#D6CEBE] text-xs font-mono uppercase tracking-[0.14em] text-[#1C1917] cursor-pointer"
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCompose} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="ct-topic"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                >
                  Enquiry Department
                </label>
                <select
                  id="ct-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917]"
                >
                  <option>Tickets &amp; Show Schedule</option>
                  <option>Venue &amp; Revolving Stage Rental</option>
                  <option>Technical Equipment Rental (Sound &amp; Lighting)</option>
                  <option>Press Clippings &amp; Archival Contribution</option>
                  <option>Artist Participation, Auditions &amp; Workshops</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ct-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ct-phone"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                  >
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ct-msg"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
                >
                  Message / Dates / Requirement *
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your preferred dates, programme details, or questions..."
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F7F4EE] text-xs font-mono uppercase tracking-[0.15em] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Prepare WhatsApp Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Committee Directory Ledger */}
      <section className="border-t border-[#D6CEBE] pt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-4">
          Key Institutional Contacts
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D6CEBE]">
          {MANAGEMENT_COMMITTEE.map((member) => (
            <div
              key={member.name}
              className="p-5 border-r border-b border-[#D6CEBE] bg-[#FBF9F5]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                {member.role}
              </p>
              <p className="font-serif text-xl text-[#1C1917] font-medium mt-1">{member.name}</p>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed">{member.portfolio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
