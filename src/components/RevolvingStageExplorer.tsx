import { useState } from 'react';
import { RotateCw, RotateCcw, Compass, Layers } from 'lucide-react';
import { STAGE_ROOMS, StageRoomSpec } from '../data/operationsData';
import { MANCH_ASSETS } from '../data/heritageData';
import { CuratedMediaImage } from './CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';

interface RevolvingStageExplorerProps {
  curatedMedia?: CuratedMediaMap;
  compact?: boolean;
  onNavigateRentals?: () => void;
}

export function RevolvingStageExplorer({
  curatedMedia,
  compact = false,
  onNavigateRentals,
}: RevolvingStageExplorerProps) {
  // Active quadrant facing the audience (1, 2, 3, or 4)
  const [activeQuadrant, setActiveQuadrant] = useState<number>(1);
  // Cumulative rotation angle so the turntable spins smoothly without jumping backwards
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [selectedRoomId, setSelectedRoomId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'blueprint' | 'visual'>('blueprint');

  const selectedRoom: StageRoomSpec =
    STAGE_ROOMS.find((room) => room.id === selectedRoomId) || STAGE_ROOMS[0];

  const handleRotateStep = (direction: 1 | -1) => {
    setRotationDeg((prev) => prev + direction * 90);
    setActiveQuadrant((prev) => {
      // Clockwise (+90deg) brings Bay 4 -> Bay 1 -> Bay 2 -> Bay 3 into front spotlight
      const order = [1, 2, 3, 4];
      const idx = order.indexOf(prev);
      const nextIdx = (idx + direction + 4) % 4;
      const nextQuad = order[nextIdx];
      setSelectedRoomId(nextQuad);
      return nextQuad;
    });
  };

  const handleSelectQuadrant = (quadId: number) => {
    setSelectedRoomId(quadId);
    if (quadId >= 1 && quadId <= 4) {
      const targetIndex = quadId - 1; // 0, 1, 2, 3
      const currentNormalized = ((rotationDeg % 360) + 360) % 360;
      const desiredNormalized = (targetIndex * 90) % 360;
      let delta = desiredNormalized - currentNormalized;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      setRotationDeg((prev) => prev + delta);
      setActiveQuadrant(quadId);
    }
  };

  return (
    <section className="border-t border-[#D6CEBE] pt-10 lg:pt-14">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D6CEBE]">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-2">
            Architectural Plate 01 · Est. 1981 · 32 ft Diameter Turntable
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] text-[#1C1917] font-medium">
            Northern India’s Pioneering Permanent Revolving Stage
          </h2>
          {!compact && (
            <p className="text-[15px] text-[#57534E] leading-relaxed mt-3">
              Engineered in 1981 by twenty OCF technicians led by Shri Kulwant Singh, K. M. Nigam,
              and Nand Kishore Sood. Four pre-dressed scenic quadrants revolve manually around
              central Room 5 in 30 to 120 seconds, eliminating curtain blackouts completely.
            </p>
          )}
        </div>

        {/* Clean Hairline View Switcher */}
        <div className="flex items-center border border-[#D6CEBE] bg-[#FBF9F5] self-start lg:self-end shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('blueprint')}
            className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-2 transition-colors cursor-pointer ${
              viewMode === 'blueprint'
                ? 'bg-[#1C1917] text-[#F7F4EE]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Plan</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('visual')}
            className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] flex items-center gap-2 border-l border-[#D6CEBE] transition-colors cursor-pointer ${
              viewMode === 'visual'
                ? 'bg-[#1C1917] text-[#F7F4EE]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3D Cutaway</span>
          </button>
        </div>
      </div>

      {/* Main Split Canvas: Left Interactive Floorplan / 3D Plate, Right Technical Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D6CEBE]">
        {/* Architectural Canvas */}
        <div className="lg:col-span-7 bg-[#FBF9F5] lg:border-r border-[#D6CEBE] p-5 sm:p-8 flex flex-col justify-between">
          {viewMode === 'blueprint' ? (
            <div>
              {/* Top Operational Readout */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E5DFD3]">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E] tabular-nums">
                  Active Facing Audience:{' '}
                  <span className="text-[#9A3412] font-medium">
                    Quadrant {activeQuadrant}
                  </span>{' '}
                  · Rotation: {((rotationDeg % 360) + 360) % 360}°
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRotateStep(-1)}
                    className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F7F4EE] hover:border-[#1C1917] text-xs font-mono uppercase tracking-[0.1em] text-[#1C1917] flex items-center gap-1.5 transition-colors cursor-pointer"
                    aria-label="Rotate stage counter-clockwise 90 degrees"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>-90°</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRotateStep(1)}
                    className="px-3 py-1.5 bg-[#9A3412] hover:bg-[#7C2D12] text-xs font-mono uppercase tracking-[0.1em] text-[#F7F4EE] flex items-center gap-1.5 transition-colors cursor-pointer"
                    aria-label="Rotate stage clockwise 90 degrees"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Rotate 90°</span>
                  </button>
                </div>
              </div>

              {/* Architectural SVG Faithfully Modeling the Official Floor Plan (Rooms 1-9) */}
              <div className="relative w-full aspect-[4/3] max-w-[600px] mx-auto select-none">
                <svg
                  viewBox="0 0 600 460"
                  className="w-full h-full"
                  role="img"
                  aria-label="Interactive architectural floor plan of O.C.F. Sanskritik Manch 32-foot revolving stage and Rooms 1 through 9"
                >
                  {/* Subtle Drafting Paper Grid */}
                  <defs>
                    <pattern id="archGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#EAE3D7"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>
                  <rect x="0" y="0" width="600" height="460" fill="url(#archGrid)" />

                  {/* Backstage Enclosure Walls */}
                  <rect
                    x="54"
                    y="24"
                    width="492"
                    height="356"
                    fill="#F7F4EE"
                    fillOpacity="0.65"
                    stroke="#8C8275"
                    strokeWidth="1.75"
                  />

                  {/* Rear-Left: Room 8 — Makeup Room */}
                  <g
                    onClick={() => setSelectedRoomId(8)}
                    className="cursor-pointer group"
                  >
                    <rect
                      x="54"
                      y="24"
                      width="118"
                      height="82"
                      fill={selectedRoomId === 8 ? '#EBE6DF' : '#FBF9F5'}
                      stroke={selectedRoomId === 8 ? '#9A3412' : '#8C8275'}
                      strokeWidth={selectedRoomId === 8 ? '2.2' : '1.4'}
                    />
                    <text
                      x="113"
                      y="58"
                      textAnchor="middle"
                      className="fill-[#9A3412] font-mono text-[13px] font-semibold"
                    >
                      8
                    </text>
                    <text
                      x="113"
                      y="76"
                      textAnchor="middle"
                      className="fill-[#1C1917] font-sans text-[10px] font-medium uppercase tracking-wider"
                    >
                      Makeup Room
                    </text>
                  </g>

                  {/* Rear-Right: Room 7 — Store Room */}
                  <g
                    onClick={() => setSelectedRoomId(7)}
                    className="cursor-pointer group"
                  >
                    <rect
                      x="428"
                      y="24"
                      width="118"
                      height="82"
                      fill={selectedRoomId === 7 ? '#EBE6DF' : '#FBF9F5'}
                      stroke={selectedRoomId === 7 ? '#9A3412' : '#8C8275'}
                      strokeWidth={selectedRoomId === 7 ? '2.2' : '1.4'}
                    />
                    <text
                      x="487"
                      y="58"
                      textAnchor="middle"
                      className="fill-[#9A3412] font-mono text-[13px] font-semibold"
                    >
                      7
                    </text>
                    <text
                      x="487"
                      y="76"
                      textAnchor="middle"
                      className="fill-[#1C1917] font-sans text-[10px] font-medium uppercase tracking-wider"
                    >
                      Store Room
                    </text>
                  </g>

                  {/* Rear Stagehouse Label */}
                  <text
                    x="300"
                    y="48"
                    textAnchor="middle"
                    className="fill-[#78716C] font-mono text-[9px] uppercase tracking-[0.18em]"
                  >
                    Backstage Corridor & Rigging Wall
                  </text>

                  {/* Front-Left Flank: Room 9 — Costume Room + Steps */}
                  <g onClick={() => setSelectedRoomId(9)} className="cursor-pointer">
                    <rect
                      x="54"
                      y="286"
                      width="104"
                      height="94"
                      fill={selectedRoomId === 9 ? '#EBE6DF' : '#FBF9F5'}
                      stroke={selectedRoomId === 9 ? '#9A3412' : '#8C8275'}
                      strokeWidth={selectedRoomId === 9 ? '2.2' : '1.4'}
                    />
                    {/* Steps leading onto stage deck */}
                    <line x1="158" y1="304" x2="176" y2="304" stroke="#8C8275" strokeWidth="1.2" />
                    <line x1="158" y1="316" x2="176" y2="316" stroke="#8C8275" strokeWidth="1.2" />
                    <line x1="158" y1="328" x2="176" y2="328" stroke="#8C8275" strokeWidth="1.2" />
                    <text
                      x="106"
                      y="326"
                      textAnchor="middle"
                      className="fill-[#9A3412] font-mono text-[13px] font-semibold"
                    >
                      9
                    </text>
                    <text
                      x="106"
                      y="344"
                      textAnchor="middle"
                      className="fill-[#1C1917] font-sans text-[10px] font-medium uppercase tracking-wider"
                    >
                      Costume Room
                    </text>
                  </g>

                  {/* Front-Right Flank: Room 6 — Technical Room + Steps */}
                  <g onClick={() => setSelectedRoomId(6)} className="cursor-pointer">
                    <rect
                      x="442"
                      y="286"
                      width="104"
                      height="94"
                      fill={selectedRoomId === 6 ? '#EBE6DF' : '#FBF9F5'}
                      stroke={selectedRoomId === 6 ? '#9A3412' : '#8C8275'}
                      strokeWidth={selectedRoomId === 6 ? '2.2' : '1.4'}
                    />
                    {/* Steps leading onto stage deck */}
                    <line x1="424" y1="304" x2="442" y2="304" stroke="#8C8275" strokeWidth="1.2" />
                    <line x1="424" y1="316" x2="442" y2="316" stroke="#8C8275" strokeWidth="1.2" />
                    <line x1="424" y1="328" x2="442" y2="328" stroke="#8C8275" strokeWidth="1.2" />
                    <text
                      x="494"
                      y="326"
                      textAnchor="middle"
                      className="fill-[#9A3412] font-mono text-[13px] font-semibold"
                    >
                      6
                    </text>
                    <text
                      x="494"
                      y="344"
                      textAnchor="middle"
                      className="fill-[#1C1917] font-sans text-[10px] font-medium uppercase tracking-wider"
                    >
                      Technical Room
                    </text>
                  </g>

                  {/* Proscenium Arch Masking Line (Separates Live Front Bay from 3 Hidden Prep Bays) */}
                  <line
                    x1="28"
                    y1="380"
                    x2="572"
                    y2="380"
                    stroke="#1C1917"
                    strokeWidth="2.4"
                  />
                  {/* Subtle Highlight Arc Indicating Proscenium Spotlight Opening */}
                  <path
                    d="M 196 380 L 404 380"
                    stroke="#9A3412"
                    strokeWidth="4"
                    strokeLinecap="square"
                  />

                  {/* Outer Mechanical Turntable Bearing Ring (32 ft Diameter) */}
                  <circle
                    cx="300"
                    cy="242"
                    r="142"
                    fill="none"
                    stroke="#B8AD9E"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />

                  {/* Rotating 4-Quadrant Turntable Group */}
                  <g
                    style={{
                      transform: `rotate(${-rotationDeg}deg)`,
                      transformOrigin: '300px 242px',
                      transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {/* Base Turntable Disc */}
                    <circle
                      cx="300"
                      cy="242"
                      r="134"
                      fill="#FBF9F5"
                      stroke="#1C1917"
                      strokeWidth="2"
                    />

                    {/* Quadrant 1 (Bottom / Proscenium Facing at 0 deg): 45° to 135° */}
                    <path
                      d="M 300 242 L 394.75 336.75 A 134 134 0 0 1 205.25 336.75 Z"
                      fill={
                        selectedRoomId === 1
                          ? '#EBDCD2'
                          : activeQuadrant === 1
                          ? '#F3EAE3'
                          : '#FBF9F5'
                      }
                      stroke="#57534E"
                      strokeWidth="1.35"
                      onClick={() => handleSelectQuadrant(1)}
                      className="cursor-pointer transition-colors hover:fill-[#EBDCD2]"
                    />

                    {/* Quadrant 2 (Left at 0 deg): 135° to 225° */}
                    <path
                      d="M 300 242 L 205.25 336.75 A 134 134 0 0 1 205.25 147.25 Z"
                      fill={
                        selectedRoomId === 2
                          ? '#EBDCD2'
                          : activeQuadrant === 2
                          ? '#F3EAE3'
                          : '#FBF9F5'
                      }
                      stroke="#57534E"
                      strokeWidth="1.35"
                      onClick={() => handleSelectQuadrant(2)}
                      className="cursor-pointer transition-colors hover:fill-[#EBDCD2]"
                    />

                    {/* Quadrant 3 (Top / Rear at 0 deg): 225° to 315° */}
                    <path
                      d="M 300 242 L 205.25 147.25 A 134 134 0 0 1 394.75 147.25 Z"
                      fill={
                        selectedRoomId === 3
                          ? '#EBDCD2'
                          : activeQuadrant === 3
                          ? '#F3EAE3'
                          : '#FBF9F5'
                      }
                      stroke="#57534E"
                      strokeWidth="1.35"
                      onClick={() => handleSelectQuadrant(3)}
                      className="cursor-pointer transition-colors hover:fill-[#EBDCD2]"
                    />

                    {/* Quadrant 4 (Right at 0 deg): 315° to 45° */}
                    <path
                      d="M 300 242 L 394.75 147.25 A 134 134 0 0 1 394.75 336.75 Z"
                      fill={
                        selectedRoomId === 4
                          ? '#EBDCD2'
                          : activeQuadrant === 4
                          ? '#F3EAE3'
                          : '#FBF9F5'
                      }
                      stroke="#57534E"
                      strokeWidth="1.35"
                      onClick={() => handleSelectQuadrant(4)}
                      className="cursor-pointer transition-colors hover:fill-[#EBDCD2]"
                    />

                    {/* Counter-rotated Quadrant Labels so text remains readable at every angle */}
                    {[
                      { id: 1, x: 300, y: 325, label: 'DARBAR' },
                      { id: 2, x: 215, y: 242, label: 'FOREST' },
                      { id: 3, x: 300, y: 159, label: 'PARVAT' },
                      { id: 4, x: 385, y: 242, label: 'CHAMBER' },
                    ].map((q) => (
                      <g
                        key={q.id}
                        onClick={() => handleSelectQuadrant(q.id)}
                        className="cursor-pointer"
                        style={{
                          transform: `rotate(${rotationDeg}deg)`,
                          transformOrigin: `${q.x}px ${q.y}px`,
                          transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        <text
                          x={q.x}
                          y={q.y - 4}
                          textAnchor="middle"
                          className={`font-serif text-[20px] font-semibold ${
                            selectedRoomId === q.id || activeQuadrant === q.id
                              ? 'fill-[#9A3412]'
                              : 'fill-[#1C1917]'
                          }`}
                        >
                          {q.id}
                        </text>
                        <text
                          x={q.x}
                          y={q.y + 12}
                          textAnchor="middle"
                          className="fill-[#57534E] font-mono text-[8.5px] uppercase tracking-[0.14em]"
                        >
                          {q.label}
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* Room 5 — Stationary Central Hub Square (10 ft x 10 ft) */}
                  <g onClick={() => setSelectedRoomId(5)} className="cursor-pointer">
                    <rect
                      x="269"
                      y="211"
                      width="62"
                      height="62"
                      fill={selectedRoomId === 5 ? '#1C1917' : '#F7F4EE'}
                      stroke={selectedRoomId === 5 ? '#9A3412' : '#1C1917'}
                      strokeWidth="2"
                    />
                    <text
                      x="300"
                      y="240"
                      textAnchor="middle"
                      className={`font-mono text-[15px] font-semibold ${
                        selectedRoomId === 5 ? 'fill-[#F7F4EE]' : 'fill-[#9A3412]'
                      }`}
                    >
                      5
                    </text>
                    <text
                      x="300"
                      y="255"
                      textAnchor="middle"
                      className={`font-mono text-[7.5px] uppercase tracking-wider ${
                        selectedRoomId === 5 ? 'fill-[#D6CEBE]' : 'fill-[#57534E]'
                      }`}
                    >
                      HUB 10 FT
                    </text>
                  </g>

                  {/* Audience Direction Indicator Below Proscenium */}
                  <text
                    x="300"
                    y="404"
                    textAnchor="middle"
                    className="fill-[#9A3412] font-mono text-[10px] font-medium uppercase tracking-[0.2em]"
                  >
                    ▲ Proscenium Opening — Live Active Scene Facing Audience ▲
                  </text>
                  <text
                    x="300"
                    y="424"
                    textAnchor="middle"
                    className="fill-[#57534E] font-serif italic text-[14px]"
                  >
                    VIP Enclosure · Lounge 1 & Lounge 2 · Gold, Silver & Bronze Stands
                  </text>
                </svg>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full justify-between">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                <CuratedMediaImage
                  src={MANCH_ASSETS.revolvingStage3D}
                  slotId="arch_revolving_stage_3d"
                  curatedMedia={curatedMedia}
                  alt="3D Architectural Cutaway of the 32-Foot Revolving Stage and Rooms 1 through 9"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-[11px] text-[#57534E] mt-4 leading-relaxed">
                FIG. 01B · Architectural cutaway translated from the Manch’s original stage drawing:
                4 simultaneous scenic bays surrounding central Room 5, flanked by Costume Room (9),
                Technical Room (6), Makeup Room (8), and Store Room (7).
              </p>
            </div>
          )}

          {/* Quick Room Selector Strip (1 through 9) */}
          <div className="pt-5 mt-5 border-t border-[#E5DFD3]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mb-2.5">
              Inspect Any Stage Quadrant or Backstage Room (1–9)
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5">
              {STAGE_ROOMS.map((room) => {
                const isSelected = selectedRoomId === room.id;
                const isLive = room.id === activeQuadrant;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() =>
                      room.id <= 4 ? handleSelectQuadrant(room.id) : setSelectedRoomId(room.id)
                    }
                    className={`py-2 px-1 text-center border font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                        : isLive
                        ? 'bg-[#F3EAE3] text-[#9A3412] border-[#9A3412]'
                        : 'bg-[#F7F4EE] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                    }`}
                  >
                    {room.id <= 4 ? `Q${room.id}` : `R${room.id}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Selected Room Dossier & Engineering Specs */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#F7F4EE]">
          <div>
            <div className="flex items-center justify-between border-b border-[#D6CEBE] pb-3 mb-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412]">
                {selectedRoom.code} · {selectedRoom.type}
              </span>
              {selectedRoom.id === activeQuadrant && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1C1917]">
                  Facing Proscenium
                </span>
              )}
            </div>

            <h3 className="font-serif text-2xl sm:text-[28px] leading-[1.2] text-[#1C1917] font-medium">
              {selectedRoom.name}
            </h3>

            <p className="font-mono text-xs text-[#78350F] mt-2 tabular-nums">
              {selectedRoom.dimensions}
            </p>

            <p className="text-[15px] text-[#44403C] leading-relaxed mt-5">
              {selectedRoom.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#D6CEBE]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mb-1.5">
                Standard Theatrical Usage
              </p>
              <p className="text-sm font-medium text-[#1C1917]">{selectedRoom.typicalSet}</p>
            </div>
          </div>

          {/* Core Engineering Ledger */}
          <div className="mt-8 pt-6 border-t border-[#D6CEBE]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C] mb-4">
              Verified Turntable Specifications (Chandigarh Bhaskar, 2001)
            </p>
            <dl className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  Diameter / Height
                </dt>
                <dd className="font-mono text-sm text-[#1C1917] mt-0.5 tabular-nums">
                  32 ft Ø · 3 ft Raised
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  Scene Change Time
                </dt>
                <dd className="font-mono text-sm text-[#1C1917] mt-0.5 tabular-nums">
                  30 sec – 2 min
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  Rotation Crew
                </dt>
                <dd className="font-mono text-sm text-[#1C1917] mt-0.5 tabular-nums">
                  3 Stagehands (Manual)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  Civic Honors
                </dt>
                <dd className="font-mono text-sm text-[#1C1917] mt-0.5 tabular-nums">
                  1st Prize 1983 & 1984
                </dd>
              </div>
            </dl>

            {onNavigateRentals && (
              <div className="mt-6 pt-5 border-t border-[#E5DFD3]">
                <button
                  type="button"
                  onClick={onNavigateRentals}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Enquire to Stage a Production on This Turntable →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
