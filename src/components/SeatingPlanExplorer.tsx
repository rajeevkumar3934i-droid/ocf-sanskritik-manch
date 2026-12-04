import { useState } from 'react';
import { Eye, Map } from 'lucide-react';
import { SEATING_ZONES, SeatingZone } from '../data/operationsData';
import { MANCH_ASSETS } from '../data/heritageData';
import { CuratedMediaImage } from './CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';

interface SeatingPlanExplorerProps {
  selectedZoneId?: SeatingZone['id'];
  onSelectZone?: (zoneId: SeatingZone['id']) => void;
  priceMultiplier?: number;
  seatsRemaining?: Record<SeatingZone['id'], number>;
  curatedMedia?: CuratedMediaMap;
  heading?: string;
}

export function SeatingPlanExplorer({
  selectedZoneId,
  onSelectZone,
  priceMultiplier = 1,
  seatsRemaining,
  curatedMedia,
  heading = 'Amphitheatre Seating Architecture',
}: SeatingPlanExplorerProps) {
  const [internalZoneId, setInternalZoneId] = useState<SeatingZone['id']>('VIP');
  const [viewMode, setViewMode] = useState<'diagram' | 'photograph'>('diagram');

  const activeZoneId = selectedZoneId ?? internalZoneId;
  const activeZone =
    SEATING_ZONES.find((z) => z.id === activeZoneId) || SEATING_ZONES[0];

  const handleSelect = (id: SeatingZone['id']) => {
    setInternalZoneId(id);
    if (onSelectZone) onSelectZone(id);
  };

  const getZonePrice = (base: number) => Math.round((base * priceMultiplier) / 10) * 10;

  return (
    <div className="border border-[#D6CEBE] bg-[#FBF9F5]">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#D6CEBE]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78350F]">
            Official Sector 29 Seating Layout · 6 Distinct Tiers
          </p>
          <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-0.5">{heading}</h3>
        </div>
        <div className="flex items-center border border-[#D6CEBE] bg-[#F7F4EE] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('diagram')}
            className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'diagram'
                ? 'bg-[#1C1917] text-[#F7F4EE]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Seating Map</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('photograph')}
            className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.12em] flex items-center gap-1.5 border-l border-[#D6CEBE] cursor-pointer transition-colors ${
              viewMode === 'photograph'
                ? 'bg-[#1C1917] text-[#F7F4EE]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Venue View</span>
          </button>
        </div>
      </div>

      {/* Main Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive SVG Map Matching User's Hand-Drawn Plan */}
        <div className="lg:col-span-7 p-5 sm:p-6 lg:border-r border-[#D6CEBE]">
          {viewMode === 'diagram' ? (
            <div className="w-full max-w-[560px] mx-auto select-none">
              <svg
                viewBox="0 0 600 430"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive seating layout showing the 32-foot circular revolving stage facing VIP, Lounge 1, Lounge 2, Gold, Silver, and Bronze stands"
              >
                {/* Stagehouse & Revolving Stage (Top) */}
                <rect
                  x="110"
                  y="14"
                  width="380"
                  height="112"
                  fill="#EBE6DF"
                  stroke="#8C8275"
                  strokeWidth="1.5"
                />
                <circle
                  cx="300"
                  cy="70"
                  r="42"
                  fill="#FBF9F5"
                  stroke="#1C1917"
                  strokeWidth="1.5"
                />
                <line x1="270" y1="40" x2="330" y2="100" stroke="#B8AD9E" strokeWidth="1" />
                <line x1="330" y1="40" x2="270" y2="100" stroke="#B8AD9E" strokeWidth="1" />
                <rect x="291" y="61" width="18" height="18" fill="#F7F4EE" stroke="#1C1917" strokeWidth="1" />
                <text
                  x="300"
                  y="142"
                  textAnchor="middle"
                  className="fill-[#78350F] font-mono text-[10px] uppercase tracking-[0.18em]"
                >
                  32-ft Revolving Stage Proscenium
                </text>

                {/* Front Tier: Lounge 1 (Curved Left) */}
                <g onClick={() => handleSelect('LOUNGE_1')} className="cursor-pointer">
                  <path
                    d="M 86 184 Q 140 166 202 162 L 208 206 Q 154 210 106 226 Z"
                    fill={activeZoneId === 'LOUNGE_1' ? '#9A3412' : '#F3ECE4'}
                    stroke={activeZoneId === 'LOUNGE_1' ? '#1C1917' : '#8C8275'}
                    strokeWidth="1.5"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="151"
                    y="196"
                    textAnchor="middle"
                    className={`font-mono text-[11px] font-medium uppercase tracking-wider ${
                      activeZoneId === 'LOUNGE_1' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    Lounge 1
                  </text>
                </g>

                {/* Front Tier: VIP Enclosure (Center) */}
                <g onClick={() => handleSelect('VIP')} className="cursor-pointer">
                  <rect
                    x="222"
                    y="160"
                    width="156"
                    height="50"
                    fill={activeZoneId === 'VIP' ? '#9A3412' : '#EBE2D6'}
                    stroke={activeZoneId === 'VIP' ? '#1C1917' : '#78350F'}
                    strokeWidth="1.75"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="300"
                    y="189"
                    textAnchor="middle"
                    className={`font-mono text-[13px] font-semibold uppercase tracking-[0.18em] ${
                      activeZoneId === 'VIP' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    VIP Enclosure
                  </text>
                </g>

                {/* Front Tier: Lounge 2 (Curved Right) */}
                <g onClick={() => handleSelect('LOUNGE_2')} className="cursor-pointer">
                  <path
                    d="M 398 162 Q 460 166 514 184 L 494 226 Q 446 210 392 206 Z"
                    fill={activeZoneId === 'LOUNGE_2' ? '#9A3412' : '#F3ECE4'}
                    stroke={activeZoneId === 'LOUNGE_2' ? '#1C1917' : '#8C8275'}
                    strokeWidth="1.5"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="449"
                    y="196"
                    textAnchor="middle"
                    className={`font-mono text-[11px] font-medium uppercase tracking-wider ${
                      activeZoneId === 'LOUNGE_2' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    Lounge 2
                  </text>
                </g>

                {/* Gold Curved Tier */}
                <g onClick={() => handleSelect('GOLD')} className="cursor-pointer">
                  <path
                    d="M 76 244 Q 300 220 524 244 L 516 286 Q 300 264 84 286 Z"
                    fill={activeZoneId === 'GOLD' ? '#9A3412' : '#F5EFE6'}
                    stroke={activeZoneId === 'GOLD' ? '#1C1917' : '#8C8275'}
                    strokeWidth="1.5"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="300"
                    y="264"
                    textAnchor="middle"
                    className={`font-mono text-[12px] font-medium uppercase tracking-[0.2em] ${
                      activeZoneId === 'GOLD' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    Gold Stand · Tiered Lower Gallery
                  </text>
                </g>

                {/* Silver Curved Tier */}
                <g onClick={() => handleSelect('SILVER')} className="cursor-pointer">
                  <path
                    d="M 56 300 Q 300 274 544 300 L 536 344 Q 300 320 64 344 Z"
                    fill={activeZoneId === 'SILVER' ? '#9A3412' : '#EFEAE2'}
                    stroke={activeZoneId === 'SILVER' ? '#1C1917' : '#8C8275'}
                    strokeWidth="1.5"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="300"
                    y="321"
                    textAnchor="middle"
                    className={`font-mono text-[12px] font-medium uppercase tracking-[0.2em] ${
                      activeZoneId === 'SILVER' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    Silver Stand · Mid Amphitheatre
                  </text>
                </g>

                {/* Bronze Curved Tier */}
                <g onClick={() => handleSelect('BRONZE')} className="cursor-pointer">
                  <path
                    d="M 40 358 Q 300 330 560 358 L 552 402 Q 300 376 48 402 Z"
                    fill={activeZoneId === 'BRONZE' ? '#9A3412' : '#EAE4DA'}
                    stroke={activeZoneId === 'BRONZE' ? '#1C1917' : '#8C8275'}
                    strokeWidth="1.5"
                    className="transition-colors hover:opacity-90"
                  />
                  <text
                    x="300"
                    y="379"
                    textAnchor="middle"
                    className={`font-mono text-[12px] font-medium uppercase tracking-[0.2em] ${
                      activeZoneId === 'BRONZE' ? 'fill-[#F7F4EE]' : 'fill-[#1C1917]'
                    }`}
                  >
                    Bronze Stand · Upper Panoramic Gallery
                  </text>
                </g>
              </svg>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mt-2">
                Click any seating stand above to inspect capacity, sightlines & tariff
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="aspect-[16/10] w-full overflow-hidden border border-[#D6CEBE]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.audienceSeating}
                  slotId="arch_audience_seating"
                  curatedMedia={curatedMedia}
                  alt="O.C.F. Sanskritik Manch Amphitheatre Seating Stands Facing the Revolving Stage at Twilight"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-[11px] text-[#57534E]">
                Sector 29 open-air amphitheatre configuration accommodating ~3,990 spectators per
                evening across VIP, Lounge 1, Lounge 2, Gold, Silver, and Bronze tiers.
              </p>
            </div>
          )}
        </div>

        {/* Right: Selected Seating Tier Dossier */}
        <div className="lg:col-span-5 p-5 sm:p-6 bg-[#F7F4EE] flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#D6CEBE] pb-3 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412]">
                Selected Zone
              </span>
              <span className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                ₹{getZonePrice(activeZone.basePriceInr)}
                <span className="text-xs font-normal text-[#57534E]"> / seat</span>
              </span>
            </div>

            <h4 className="font-serif text-2xl text-[#1C1917] font-medium">
              {activeZone.name}
            </h4>
            <p className="text-sm text-[#44403C] leading-relaxed mt-2">
              {activeZone.positionDesc}
            </p>

            <div className="mt-4 pt-4 border-t border-[#E5DFD3] grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                  Stand Capacity
                </p>
                <p className="font-mono text-sm text-[#1C1917] mt-0.5 tabular-nums">
                  {activeZone.capacity.toLocaleString('en-IN')} Seats
                </p>
              </div>
              {seatsRemaining && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Available Now
                  </p>
                  <p className="font-mono text-sm text-[#9A3412] font-medium mt-0.5 tabular-nums">
                    {seatsRemaining[activeZone.id]} Open
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-[#E5DFD3]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mb-1">
                Sightline & Acoustics
              </p>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {activeZone.sightlineNote}
              </p>
            </div>

            <ul className="mt-4 pt-4 border-t border-[#E5DFD3] space-y-1.5">
              {activeZone.amenities.map((item) => (
                <li key={item} className="text-xs text-[#1C1917] flex items-start gap-2">
                  <span className="text-[#9A3412] font-mono">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick 6-Tier Selector Row */}
          <div className="mt-6 pt-4 border-t border-[#D6CEBE]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mb-2">
              All 6 Amphitheatre Tiers
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {SEATING_ZONES.map((zone) => {
                const isSelected = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelect(zone.id)}
                    className={`px-2 py-2 border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                        : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.1em] truncate">
                      {zone.shortLabel}
                    </div>
                    <div
                      className={`font-mono text-xs mt-0.5 tabular-nums ${
                        isSelected ? 'text-[#E7D8C9]' : 'text-[#78350F]'
                      }`}
                    >
                      ₹{getZonePrice(zone.basePriceInr)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
