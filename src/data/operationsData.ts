import { MANCH_ASSETS } from './heritageData';

export interface StageRoomSpec {
  id: number;
  code: string;
  name: string;
  type: 'Scenic Quadrant' | 'Central Hub' | 'Technical & Support';
  dimensions: string;
  description: string;
  typicalSet: string;
  angleDeg?: number;
}

export const STAGE_ROOMS: StageRoomSpec[] = [
  {
    id: 1,
    code: 'BAY 01',
    name: 'Quadrant 1 — Royal Palace / Darbar Bay',
    type: 'Scenic Quadrant',
    dimensions: '25 ft arc × 10 ft depth (32 ft Ø Turntable)',
    description:
      'Primary proscenium-facing bay dressed for grand architectural interiors—Ayodhya Rajdarbar, Janak Sabha, or Lanka Palace—complete with carved pillars and royal seating.',
    typicalSet: 'Royal Darbar / Throne Hall / Classical Stage Backdrop',
    angleDeg: 0,
  },
  {
    id: 2,
    code: 'BAY 02',
    name: 'Quadrant 2 — Forest / Ashram Bay',
    type: 'Scenic Quadrant',
    dimensions: '25 ft arc × 10 ft depth (32 ft Ø Turntable)',
    description:
      'Pre-dressed behind the curtain wall while Quadrant 1 is live, allowing immediate rotation into Panchvati Forest, Rishi Ashram, or Ashok Vatika without audience delay.',
    typicalSet: 'Panchvati Woods / Sage Hermitage / Garden Pavilion',
    angleDeg: 90,
  },
  {
    id: 3,
    code: 'BAY 03',
    name: 'Quadrant 3 — Mountain / Battlefield Bay',
    type: 'Scenic Quadrant',
    dimensions: '25 ft arc × 10 ft depth (32 ft Ø Turntable)',
    description:
      'Engineered for rugged terrain, Chitrakoot Parvat, Kishkindha cliffs, or dramatic Lanka combat sequences with elevated platforms and focused profile spotlights.',
    typicalSet: 'Kailash & Chitrakoot Peaks / Lanka Ramparts',
    angleDeg: 180,
  },
  {
    id: 4,
    code: 'BAY 04',
    name: 'Quadrant 4 — Versatile Chamber / Riverfront Bay',
    type: 'Scenic Quadrant',
    dimensions: '25 ft arc × 10 ft depth (32 ft Ø Turntable)',
    description:
      'Neutral blue-and-ivory curtained scenic bay rapidly re-dressed during performance for Saryu River crossings, Kaikeyi Kopbhavan, or contemporary drama interiors.',
    typicalSet: 'Intimate Chamber / Riverbank / Contemporary Play Set',
    angleDeg: 270,
  },
  {
    id: 5,
    code: 'RM 05',
    name: 'Room 5 — Central Pivot & Sutradhar Hub',
    type: 'Central Hub',
    dimensions: '10 ft × 10 ft Enclosed Core',
    description:
      'Enclosed square chamber at the geometric heart of the four quadrants housing the central pivot assembly, stage manager cue station, and quick-handoff props.',
    typicalSet: 'Stage Manager Cue Desk (Vikram Malhotra) & Turntable Core',
  },
  {
    id: 6,
    code: 'RM 06',
    name: 'Room 6 — Technical Control Room',
    type: 'Technical & Support',
    dimensions: '16 ft × 12 ft (Stage-Right Flank + Steps)',
    description:
      'Dedicated control room flanking the front-right stage stairs, housing Avolites Pearl Mini & Tiger Touch lighting desks, 48 kW / 24 kW dimmer racks, and audio patch routing.',
    typicalSet: 'Lighting Consoles, Dimmers & Sound Control (Kapil Verma)',
  },
  {
    id: 7,
    code: 'RM 07',
    name: 'Room 7 — Scenic & Props Store Room',
    type: 'Technical & Support',
    dimensions: '18 ft × 14 ft (Rear-Right Stagehouse)',
    description:
      'Secure backstage repository for period furniture, bows, chariots, painted flats, cables, spare fixtures, and heritage archival scenery.',
    typicalSet: 'Props Vault, Rigging Hardware & Set Carpentry Storage',
  },
  {
    id: 8,
    code: 'RM 08',
    name: 'Room 8 — Artist Makeup & Green Room',
    type: 'Technical & Support',
    dimensions: '18 ft × 14 ft (Rear-Left Stagehouse)',
    description:
      'Well-lit dressing and makeup suite with mirrors, ventilation, and direct rear-stage access for principal casts, classical musicians, and visiting troupes.',
    typicalSet: 'Traditional Shringar Makeup & Performer Preparation',
  },
  {
    id: 9,
    code: 'RM 09',
    name: 'Room 9 — Costume & Crown Room',
    type: 'Technical & Support',
    dimensions: '16 ft × 12 ft (Stage-Left Flank + Steps)',
    description:
      'Flanking the front-left stage steps for rapid costume changes between turntable rotations; houses five decades of handcrafted robes, drapes, and ornate crowns.',
    typicalSet: 'Heritage Wardrobe, Mukuts & Quick-Change Wing',
  },
];

export interface SeatingZone {
  id: 'VIP' | 'LOUNGE_1' | 'LOUNGE_2' | 'GOLD' | 'SILVER' | 'BRONZE';
  name: string;
  shortLabel: string;
  capacity: number;
  positionDesc: string;
  sightlineNote: string;
  basePriceInr: number;
  amenities: string[];
}

export const SEATING_ZONES: SeatingZone[] = [
  {
    id: 'VIP',
    name: 'VIP Enclosure',
    shortLabel: 'VIP',
    capacity: 120,
    positionDesc: 'Central front enclosure directly facing the 32-ft circular revolving proscenium.',
    sightlineNote: 'Direct head-on theatrical axis with closest acoustic clarity and live orchestra proximity.',
    basePriceInr: 750,
    amenities: ['Cushioned ceremonial seating', 'Dedicated priority entry gate', 'Complimentary souvenir booklet'],
  },
  {
    id: 'LOUNGE_1',
    name: 'Lounge 1 (Left Pavilion)',
    shortLabel: 'Lounge 1',
    capacity: 110,
    positionDesc: 'Curved front-left hospitality pavilion flanking the VIP enclosure.',
    sightlineNote: 'Angled close-up view of the circular turntable and Stage-Left Costume Wing entrances.',
    basePriceInr: 600,
    amenities: ['Reserved family lounge rows', 'Dedicated refreshment & drinking water counter', 'Clear view of stage turntable rotation'],
  },
  {
    id: 'LOUNGE_2',
    name: 'Lounge 2 (Right Pavilion)',
    shortLabel: 'Lounge 2',
    capacity: 110,
    positionDesc: 'Curved front-right hospitality pavilion flanking the VIP enclosure.',
    sightlineNote: 'Angled close-up view with full sightline of the live tabla-harmonium pit and Stage-Right Technical Wing.',
    basePriceInr: 600,
    amenities: ['Reserved family lounge rows', 'Dedicated priority lane', 'Prime acoustic sweet spot'],
  },
  {
    id: 'GOLD',
    name: 'Gold Stand',
    shortLabel: 'Gold',
    capacity: 850,
    positionDesc: 'First full-width elevated curved stand rising behind the VIP and Lounge pavilions.',
    sightlineNote: 'Elevated panoramic perspective capturing the entire proscenium arch and revolving stage geometry.',
    basePriceInr: 350,
    amenities: ['Tiered unobstructed sightlines', 'Numbered family bays', 'Wide central and side aisles'],
  },
  {
    id: 'SILVER',
    name: 'Silver Stand',
    shortLabel: 'Silver',
    capacity: 1200,
    positionDesc: 'Mid-level grand curved amphitheatre stand with sweeping view of Sector 29 grounds.',
    sightlineNote: 'Balanced sightline and full-field 6-module line-array audio coverage.',
    basePriceInr: 200,
    amenities: ['Spacious tiered seating', 'Balanced line-array sound clarity', 'Easy access to Park 12 exits'],
  },
  {
    id: 'BRONZE',
    name: 'Bronze Stand',
    shortLabel: 'Bronze',
    capacity: 1600,
    positionDesc: 'Upper panoramic gallery stand welcoming Chandigarh’s wider community every evening.',
    sightlineNote: 'Commanding overhead vista of the circular stage, lighting beams, and festive amphitheatre.',
    basePriceInr: 100,
    amenities: ['Accessible community seating', 'Full amphitheatre lighting panorama', 'Dedicated volunteer ushers'],
  },
];

export type ActivityCategory =
  | 'Ramleela'
  | 'Cultural Programmes'
  | 'Theatre & Drama'
  | 'Dance & Music'
  | 'Workshops & Community Events';

export interface ActivityProgramme {
  id: string;
  category: ActivityCategory;
  title: string;
  season: string;
  frequency: string;
  description: string;
  highlights: string[];
  imageKey: keyof typeof MANCH_ASSETS;
}

export const ACTIVITIES_PROGRAMMES: ActivityProgramme[] = [
  {
    id: 'act-ramleela',
    category: 'Ramleela',
    title: 'Annual Sharad Navratri Ramleela Mahotsav',
    season: 'October (10 Nights + Vijayadashami)',
    frequency: 'Unbroken since 1967',
    description:
      'Our flagship heritage production staged on the permanent 32-foot four-quadrant revolving turntable, uniting four generations of Sector 29 artists, women leaders, and live classical musicians before 60,000+ seasonal spectators.',
    highlights: [
      '4 simultaneous sets rotating in 30–120 seconds with zero curtain pauses',
      'Live tabla, harmonium, and classical vocal accompaniment',
      'Interfaith and multi-generational repertory cast',
    ],
    imageKey: 'ramleelaHero',
  },
  {
    id: 'act-theatre',
    category: 'Theatre & Drama',
    title: 'Chandigarh Natya Utsav & Repertory Plays',
    season: 'Winter & Spring Seasons',
    frequency: 'Quarterly Stage Series',
    description:
      'Full-length Hindi, Punjabi, and Urdu dramatic productions utilizing our multi-quadrant revolving stage for cinematic scene pacing, alongside visiting Tricity repertory groups.',
    highlights: [
      'Classic and contemporary Indian playwriting',
      'Dedicated technical support from Room 6 lighting & sound desk',
      'Post-show director & playwright conversations',
    ],
    imageKey: 'ramleelaStage',
  },
  {
    id: 'act-dance-music',
    category: 'Dance & Music',
    title: 'Rang-Sangeet: Classical Music, Kathak & Folk Evenings',
    season: 'November – March',
    frequency: 'Bi-Monthly Recitals',
    description:
      'Open-air twilight concerts featuring Hindustani vocalists, sitar and tabla maestros, Kathak ensembles, and traditional Punjabi folk recitals under balanced acoustic reinforcement.',
    highlights: [
      '32-channel acoustic mixing tailored for classical instruments',
      'Intimate VIP & Lounge pavilions right before the stage',
      'Platform for emerging Tricity gharana disciples',
    ],
    imageKey: 'classicalTheatre',
  },
  {
    id: 'act-cultural',
    category: 'Cultural Programmes',
    title: 'Civic Festivals, Patriotic Concerts & Golden Heritage Evenings',
    season: 'Year-Round Civic Calendar',
    frequency: 'Independence Day, Republic Day & Basant',
    description:
      'Community-centered celebrations bringing together Ordnance Cable Factory families, Sector 29 residents, schools, and Chandigarh cultural institutions.',
    highlights: [
      'Inter-school cultural showcases and choral concerts',
      'Senior veteran felicitations and archival exhibitions',
      'Accessible seating across all six amphitheatre zones',
    ],
    imageKey: 'audienceSeating',
  },
  {
    id: 'act-workshops',
    category: 'Workshops & Community Events',
    title: 'Youth Stagecraft, Acting & Technical Lighting Workshops',
    season: 'Summer & Pre-Festival Months',
    frequency: 'Annual Intensive Residencies',
    description:
      'Hands-on mentorship led by Director Jyoti Swaroop Bhardwaj, Technical Head Kapil Verma, and senior women artists covering voice projection, shringar makeup, direction, and console operation.',
    highlights: [
      'Practical training on Avolites Pearl Mini & Tiger Touch desks',
      'Voice modulation, classical diction, and movement labs',
      'Mentorship track for young women entering stage direction',
    ],
    imageKey: 'lightingConsoles',
  },
];

export interface UpcomingShow {
  id: string;
  code: string;
  title: string;
  category: ActivityCategory;
  dateDisplay: string;
  timeDisplay: string;
  duration: string;
  director: string;
  synopsis: string;
  imageKey: keyof typeof MANCH_ASSETS;
  priceMultiplier: number; // scales base tier price cleanly
  seatsRemaining: Record<SeatingZone['id'], number>;
}

export const UPCOMING_SHOWS: UpcomingShow[] = [
  {
    id: 'show-natya-utsav',
    code: 'OCF-2026-01',
    title: 'Chandigarh Winter Natya Utsav: “Surya Ki Antim Kiran”',
    category: 'Theatre & Drama',
    dateDisplay: 'Saturday, 19 December 2026',
    timeDisplay: '18:30 IST (Gates open 17:45)',
    duration: '2 hrs 15 mins · 4-Quadrant Revolving Staging',
    director: 'Directed by Jyoti Swaroop Bhardwaj',
    synopsis:
      'A landmark Hindi stage drama reimagined for O.C.F. Sanskritik Manch’s 32-foot revolving turntable, seamlessly shifting between four luminous palace interiors under tungsten Fresnel and profile cues.',
    imageKey: 'ramleelaStage',
    priceMultiplier: 1,
    seatsRemaining: {
      VIP: 28,
      LOUNGE_1: 34,
      LOUNGE_2: 31,
      GOLD: 210,
      SILVER: 340,
      BRONZE: 490,
    },
  },
  {
    id: 'show-rang-sangeet',
    code: 'OCF-2026-02',
    title: 'Rang-Sangeet Sandhya: Hindustani Vocal & Kathak Recital',
    category: 'Dance & Music',
    dateDisplay: 'Sunday, 10 January 2027',
    timeDisplay: '18:00 IST (Gates open 17:15)',
    duration: '2 hrs 30 mins · Live Acoustic Ensemble',
    director: 'Curated by O.C.F. Cultural Committee',
    synopsis:
      'An intimate twilight baithak celebrating North Indian classical ragas, tabla solo accompaniment, and Lucknow-Jaipur gharana Kathak choreography on the heritage proscenium.',
    imageKey: 'classicalTheatre',
    priceMultiplier: 0.8,
    seatsRemaining: {
      VIP: 42,
      LOUNGE_1: 45,
      LOUNGE_2: 40,
      GOLD: 315,
      SILVER: 480,
      BRONZE: 620,
    },
  },
  {
    id: 'show-stagecraft-workshop',
    code: 'OCF-2026-03',
    title: 'Revolving Theatre & Lighting Console Open Workshop',
    category: 'Workshops & Community Events',
    dateDisplay: 'Saturday, 23 January 2027',
    timeDisplay: '10:30 – 16:30 IST',
    duration: 'Full-Day Practical Studio · Rooms 1–6',
    director: 'Led by Chirayu Bhardwaj, Kapil Verma & Vikram Malhotra',
    synopsis:
      'Hands-on backstage session exploring the 1981 circular turntable mechanics, Room 5 cue calling, and live programming on Avolites Pearl Mini, Tiger Touch, and our 32-channel audio console.',
    imageKey: 'lightingConsoles',
    priceMultiplier: 0.5,
    seatsRemaining: {
      VIP: 20,
      LOUNGE_1: 25,
      LOUNGE_2: 25,
      GOLD: 80,
      SILVER: 90,
      BRONZE: 100,
    },
  },
  {
    id: 'show-ramleela-season',
    code: 'OCF-2027-RL',
    title: '60th Diamond Season Ramleela Mahotsav — Early Donor Pass',
    category: 'Ramleela',
    dateDisplay: 'October 2027 (10-Night Heritage Season)',
    timeDisplay: '19:30 – 22:45 IST Nightly',
    duration: '10-Night Reserved Seating Pass',
    director: 'Directed by Jyoti Swaroop Bhardwaj · Chief Patron: S. S. Sharma',
    synopsis:
      'Advance patronage pass for O.C.F. Sanskritik Manch’s milestone 60th anniversary Ramleela season (1967–2027) on Northern India’s iconic four-quadrant revolving stage in Sector 29.',
    imageKey: 'ramleelaHero',
    priceMultiplier: 1.5,
    seatsRemaining: {
      VIP: 16,
      LOUNGE_1: 22,
      LOUNGE_2: 19,
      GOLD: 150,
      SILVER: 290,
      BRONZE: 420,
    },
  },
];

export interface VenuePackage {
  id: string;
  name: string;
  duration: string;
  rateInr: number;
  idealFor: string;
  includes: string[];
}

export const VENUE_PACKAGES: VenuePackage[] = [
  {
    id: 'pkg-cultural-half',
    name: 'Cultural Recital & Community Slot',
    duration: 'Half Day (Up to 6 Hours)',
    rateInr: 22000,
    idealFor: 'Classical music evenings, school annual functions, dance recitals & literary meets',
    includes: [
      'Full 32-ft Circular Proscenium Stage access (static or single rotation)',
      'VIP, Lounge 1 & 2, and Gold seating zones (up to 1,200 guests)',
      'Room 8 Makeup Room & Room 9 Costume Room access',
      'House ambient lighting & basic podium sound support',
    ],
  },
  {
    id: 'pkg-full-production',
    name: 'Full-Day Revolving Theatre Production',
    duration: 'Full Day (14 Hours incl. Tech Rehearsal)',
    rateInr: 45000,
    idealFor: 'Multi-scene dramatic plays, Ramleela / folk ensembles, institutional galas & television shoots',
    includes: [
      'Complete 4-Quadrant Revolving Stage (Bays 1–4) + Room 5 Sutradhar Hub',
      'Full Amphitheatre Seating (VIP, Lounge 1–2, Gold, Silver & Bronze — up to 4,000 capacity)',
      'All Backstage Rooms (Room 6 Technical Booth, Room 7 Store, Room 8 Makeup, Room 9 Costume)',
      '3-stagehand revolving operation crew & dedicated stage manager coordination',
    ],
  },
  {
    id: 'pkg-festival-residency',
    name: 'Multi-Day Festival & Repertory Residency',
    duration: '3-Day Complete Campus Hire',
    rateInr: 115000,
    idealFor: 'Theatre festivals, cultural expos, heritage film shoots & multi-night devotional programmes',
    includes: [
      'Exclusive 72-hour Stagehouse & Ground Lock-in with overnight set security',
      '4-Quadrant simultaneous set dressing & pre-rigging window',
      'Priority discounted bundling on full in-house Lighting & 32-Ch Sound Rig',
      'Dedicated Sector 29 parking coordination & volunteer usher guidance',
    ],
  },
];

export type EquipmentCategory =
  | 'Lighting Fixtures'
  | 'Dimmers & Power'
  | 'Lighting Consoles'
  | 'Sound & Line Array'
  | 'Microphones & Monitors'
  | 'Projectors & Stagecraft';

export interface EquipmentItem {
  id: string;
  sku: string;
  name: string;
  category: EquipmentCategory;
  availableQty: number;
  unitLabel: string;
  specs: string;
  dailyRateInr: number;
  imageKey: keyof typeof MANCH_ASSETS;
  featured?: boolean;
}

export const TECHNICAL_EQUIPMENT: EquipmentItem[] = [
  // Lighting Fixtures (exact user list: PAR, Fresnels, PC, Profile, LED)
  {
    id: 'eq-par',
    sku: 'LT-PAR-01',
    name: 'PAR Stage Lights (PAR 64 / Warm Wash Cans)',
    category: 'Lighting Fixtures',
    availableQty: 24,
    unitLabel: 'Fixture',
    specs: '1000W tungsten PAR cans with color gel frames, safety bonds, and heavy truss clamps.',
    dailyRateInr: 350,
    imageKey: 'lightingFixtures',
    featured: true,
  },
  {
    id: 'eq-fresnel',
    sku: 'LT-FRS-02',
    name: 'Theatrical Fresnel Spotlights (with Barn Doors)',
    category: 'Lighting Fixtures',
    availableQty: 16,
    unitLabel: 'Fixture',
    specs: '1 kW / 2 kW soft-edge theatrical Fresnels with 4-leaf rotatable barn doors for warm dramatic washes.',
    dailyRateInr: 450,
    imageKey: 'lightingFixtures',
    featured: true,
  },
  {
    id: 'eq-pc',
    sku: 'LT-PC-03',
    name: 'P.C. (Plano-Convex) Pebble-Beam Spotlights',
    category: 'Lighting Fixtures',
    availableQty: 12,
    unitLabel: 'Fixture',
    specs: '1000W Plano-Convex theatrical spots offering crisp, controlled beam fall-off for acting zones.',
    dailyRateInr: 450,
    imageKey: 'lightingFixtures',
  },
  {
    id: 'eq-profile',
    sku: 'LT-PRF-04',
    name: 'Profile (Ellipsoidal) Framing Spotlights',
    category: 'Lighting Fixtures',
    availableQty: 10,
    unitLabel: 'Fixture',
    specs: 'Precision zoom profile spots with 4-blade shutters and gobo holders for sharp actor specials & proscenium framing.',
    dailyRateInr: 600,
    imageKey: 'lightingFixtures',
    featured: true,
  },
  {
    id: 'eq-led',
    sku: 'LT-LED-05',
    name: 'LED Theatrical Wash & RGBW Stage Fixtures',
    category: 'Lighting Fixtures',
    availableQty: 20,
    unitLabel: 'Fixture',
    specs: 'DMX-addressable high-CRI RGBW LED stage fixtures for cyclorama backdrops and atmospheric color cues.',
    dailyRateInr: 500,
    imageKey: 'lightingFixtures',
  },

  // Dimmers & Power (exact user list: 5 dimmers = 3 x 12-ch 48kW, 2 x 6-ch 24kW + connecting wires & power cords)
  {
    id: 'eq-dimmer-48kw',
    sku: 'DM-48K-01',
    name: '12-Channel 48 kW Heavy-Duty Theatrical Dimmer',
    category: 'Dimmers & Power',
    availableQty: 3,
    unitLabel: 'Rack Unit',
    specs: '3-phase DMX512 digital rack dimmer (4 kW per channel, 48 kW total capacity) with MCB protection.',
    dailyRateInr: 3200,
    imageKey: 'lightingConsoles',
    featured: true,
  },
  {
    id: 'eq-dimmer-24kw',
    sku: 'DM-24K-02',
    name: '6-Channel 24 kW Theatrical Dimmer Pack',
    category: 'Dimmers & Power',
    availableQty: 2,
    unitLabel: 'Rack Unit',
    specs: 'Compact 6-channel DMX512 dimmer pack (4 kW per channel, 24 kW total) ideal for side booms and auxiliary trusses.',
    dailyRateInr: 1800,
    imageKey: 'lightingConsoles',
  },
  {
    id: 'eq-cables-power',
    sku: 'PW-CBL-03',
    name: 'Connecting Wires, DMX Looms & Heavy Power Cords Bundle',
    category: 'Dimmers & Power',
    availableQty: 6,
    unitLabel: 'Complete Set',
    specs: 'Industrial 3-phase feeder cables, multi-socket stage power cords, shielded DMX512 lines, and XLR patch snakes.',
    dailyRateInr: 1200,
    imageKey: 'lightingConsoles',
  },

  // Lighting Consoles (exact user list: Pearl Mini & Tiger Touch)
  {
    id: 'eq-pearl-mini',
    sku: 'LC-PRL-01',
    name: 'Avolites Pearl Mini Lighting Control Console',
    category: 'Lighting Consoles',
    availableQty: 1,
    unitLabel: 'Console',
    specs: 'Industry-standard compact live lighting desk for cue stacks, theatrical chases, and multi-dimmer/LED control.',
    dailyRateInr: 4500,
    imageKey: 'lightingConsoles',
    featured: true,
  },
  {
    id: 'eq-tiger-touch',
    sku: 'LC-TGR-02',
    name: 'Avolites Tiger Touch Lighting Control Console',
    category: 'Lighting Consoles',
    availableQty: 1,
    unitLabel: 'Console',
    specs: 'Flagship Titan-OS touchscreen lighting desk with 10 precision playback faders for large-scale dramatic productions.',
    dailyRateInr: 6500,
    imageKey: 'lightingConsoles',
    featured: true,
  },

  // Sound & Line Array (exact user list: 32-ch mixer, 5 amplifiers, 10 speakers, 2 bass, 6 linears)
  {
    id: 'eq-mixer-32ch',
    sku: 'SD-MIX-01',
    name: '32-Channel Professional Live Sound Mixer',
    category: 'Sound & Line Array',
    availableQty: 1,
    unitLabel: 'Console',
    specs: '32-channel FOH mixing desk with parametric EQ, aux monitor sends, and onboard vocal reverb/effects.',
    dailyRateInr: 4000,
    imageKey: 'soundSystem',
    featured: true,
  },
  {
    id: 'eq-amplifiers',
    sku: 'SD-AMP-02',
    name: 'High-Headroom Stage Power Amplifiers',
    category: 'Sound & Line Array',
    availableQty: 5,
    unitLabel: 'Amplifier',
    specs: 'Tour-grade dual-channel Class-H rack amplifiers driving main PA cabinets, line arrays, and subwoofers.',
    dailyRateInr: 1400,
    imageKey: 'soundSystem',
  },
  {
    id: 'eq-speakers-10',
    sku: 'SD-SPK-03',
    name: 'Full-Range Professional PA Speakers',
    category: 'Sound & Line Array',
    availableQty: 10,
    unitLabel: 'Speaker Cabinet',
    specs: 'Dual/single 15-inch high-clarity vocal and musical cabinets suitable for stage front-fill, side zones, and halls.',
    dailyRateInr: 900,
    imageKey: 'soundSystem',
  },
  {
    id: 'eq-bass-2',
    sku: 'SD-SUB-04',
    name: 'Heavy Bass Dual-18" Subwoofers',
    category: 'Sound & Line Array',
    availableQty: 2,
    unitLabel: 'Subwoofer',
    specs: 'Deep-throw concert bass cabinets delivering warm low-end presence for classical tabla, dramatic soundscapes, and music.',
    dailyRateInr: 1600,
    imageKey: 'soundSystem',
  },
  {
    id: 'eq-linears-6',
    sku: 'SD-LIN-05',
    name: 'Line Array (Linear) Speaker Modules',
    category: 'Sound & Line Array',
    availableQty: 6,
    unitLabel: 'Linear Module',
    specs: 'Long-throw acoustic line-array elements engineered for crystal-clear speech and music reach across open-air stands.',
    dailyRateInr: 1500,
    imageKey: 'soundSystem',
    featured: true,
  },

  // Microphones & Monitors (complementary essentials requested in original brief)
  {
    id: 'eq-mics-wireless',
    sku: 'MC-UHF-01',
    name: 'UHF Wireless Handheld & Lapel / Headset Microphones',
    category: 'Microphones & Monitors',
    availableQty: 8,
    unitLabel: 'Channel Kit',
    specs: 'True-diversity UHF wireless vocal & theatrical lapel/earset kits for actors, anchors, and classical performers.',
    dailyRateInr: 650,
    imageKey: 'soundSystem',
  },
  {
    id: 'eq-mics-condenser',
    sku: 'MC-CND-02',
    name: 'Stage Floor Boundary & Orchestra Condenser Mics',
    category: 'Microphones & Monitors',
    availableQty: 6,
    unitLabel: 'Microphone',
    specs: 'Low-profile dramatic footlight condensers and instrument mics for harmonium, tabla, sitar, and chorus pickup.',
    dailyRateInr: 500,
    imageKey: 'soundSystem',
  },

  // Projectors, Screens & Stage Equipment
  {
    id: 'eq-projector-screen',
    sku: 'AV-PRJ-01',
    name: 'High-Lumen Stage Projector & 12×9 ft Folding Screen',
    category: 'Projectors & Stagecraft',
    availableQty: 2,
    unitLabel: 'AV Kit',
    specs: '6000-lumen laser/LCD theatre projector with fast-fold front/rear projection screen and HDMI signal run.',
    dailyRateInr: 4200,
    imageKey: 'revolvingStage3D',
  },
  {
    id: 'eq-stage-fx-risers',
    sku: 'ST-FXR-02',
    name: 'Follow Spot, Theatrical Haze Machine & Stage Risers',
    category: 'Projectors & Stagecraft',
    availableQty: 4,
    unitLabel: 'Module / Unit',
    specs: 'Manual theatrical follow spotlight, DMX haze generator for light beams, and heavy-duty modular orchestra risers.',
    dailyRateInr: 1800,
    imageKey: 'lightingFixtures',
  },
];
