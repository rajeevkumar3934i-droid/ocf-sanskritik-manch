export const MANCH_ASSETS = {
  logo: '/src/assets/images/official_manch_logo_1796395143952.jpg',
  revolvingStage3D: '/src/assets/images/revolving_stage_layout_1796395155781.jpg',
  audienceSeating: '/src/assets/images/audience_seating_venue_1796395167547.jpg',
  ramleelaHero: '/src/assets/images/ramleela_kailash_stage_1796395703939.jpg',
  ramleelaStage: '/src/assets/images/ramleela_heritage_stage_1796395148815.jpg',
  classicalTheatre: '/src/assets/images/classical_music_theatre_1796395150824.jpg',
  pressArchiveFlatlay: '/src/assets/images/chandigarh_press_archive_1796395153069.jpg',
  lightingFixtures: '/src/assets/images/lighting_fixtures_rig_1796395695579.jpg',
  lightingConsoles: '/src/assets/images/lighting_consoles_dimmers_1796395698689.jpg',
  soundSystem: '/src/assets/images/sound_mixer_linearray_1796395699354.jpg',
} as const;

export const INSTITUTION_INFO = {
  name: 'O.C.F. Sanskritik Manch',
  hindiName: 'ओ.सी.एफ. सांस्कृतिक मंच',
  foundedYear: 1967,
  revolvingStageYear: 1981,
  locationShort: 'Sector 29, Chandigarh',
  address: 'Ordnance Cable Factory (O.C.F.) Colony, Park No. 12, Sector 29-A & 29-B, Chandigarh – 160030',
  phoneDisplay: '+91 78890 75050',
  whatsappNumber: '917889075050',
  email: 'sanskritikmanch29@gmail.com',
  visitingHours: 'Daily Archival & Booking Desk: 10:00 – 19:00 IST',
  rehearsalHours: 'Evening Stage Rehearsals: 19:30 – 22:30 IST (Seasonal)',
  mapsUrl: 'https://maps.google.com/?q=OCF+Sector+29+Chandigarh+160030',
};

export interface Milestone {
  year: string;
  era: string;
  title: string;
  summary: string;
  citation: string;
}

export const HERITAGE_MILESTONES: Milestone[] = [
  {
    year: '1967',
    era: 'Foundation',
    title: 'Founding of O.C.F. Sanskritik Manch',
    summary:
      'Established in Sector 29 by Shri S. S. Sharma alongside four dedicated Ordnance Cable Factory colleagues—including Shri Kulwant Singh and Shri I. M. Malhotra—to cultivate disciplined theatre, classical Ramleela, and community arts in Chandigarh.',
    citation: 'OCF-ARCH-1967-01 · Golden Jubilee Souvenir & Founding Register',
  },
  {
    year: '1981–1984',
    era: 'Engineering Landmark',
    title: 'Northern India’s Pioneering Permanent Revolving Stage',
    summary:
      'Inspired by the Director of the Song & Drama Division, twenty OCF engineers and craftsmen—led by Kulwant Singh, K. M. Nigam, and Nand Kishore Sood—spent four months building a 32-foot circular turntable with four simultaneous scenic bays. The stage won consecutive Chandigarh First Prizes in 1983 and 1984.',
    citation: 'OCF-PR-2001-04 · Chandigarh Bhaskar, 22 October 2001',
  },
  {
    year: '1990–2001',
    era: 'Civic & Interfaith Harmony',
    title: 'A Secular Stage Across Communities & Celebrated Guests',
    summary:
      'Artists across faiths took central roles—Sanwar Khan portraying Mata Sita for over thirteen years and Harvinder Singh joining in 1990—earning citywide acclaim. Renowned Punjabi stage and screen actress Asha Sharma visited Sector 29 specifically to witness the four-quadrant revolving turntable.',
    citation: 'OCF-PR-2018-02 · Hindustan Times & Chandigarh Bhaskar',
  },
  {
    year: '2005–Present',
    era: 'Women in Theatre',
    title: 'From Performance to Stage Management & Direction',
    summary:
      'Breaking decades-old conventions of all-male mythological casts, O.C.F. Sanskritik Manch welcomed women artists into principal roles, makeup, stage management, and direction—mentoring performers including Jaspreet Kaur, Swati, Vidushi, Aditi, Meenakshi, Shubhra Singh, and Ritu Sharma.',
    citation: 'OCF-PR-2023-09 · Chandigarh Daily Feature by Neeraj Kumar',
  },
  {
    year: '2017',
    era: 'Golden Jubilee',
    title: 'Fifty Years of Unbroken Cultural Stewardship',
    summary:
      'Marked fifty continuous years in Sector 29 with four generations of OCF families performing together on the same circular stage, attracting over 60,000 spectators across the annual ten-day autumn festival.',
    citation: 'OCF-PR-2018-01 · Hindustan Times SectorScan, 5 November 2018',
  },
  {
    year: '2020',
    era: 'Digital Continuity',
    title: 'Pandemic Broadcast & Multi-Camera Archival Telecast',
    summary:
      'When public gatherings paused during the 2020 pandemic, the Manch preserved its unbroken 53-year streak by producing live multi-angle DSLR broadcasts of the revolving stage for households across India and the diaspora.',
    citation: 'OCF-PR-2020-05 · Hindustan Times, October 2020',
  },
  {
    year: '2026',
    era: 'Living Heritage',
    title: 'Official Digital Archive, Open Stage & Production Hub',
    summary:
      'Opening the heritage space year-round for classical concerts, contemporary theatre, cultural workshops, venue bookings, and professional sound-and-lighting technical hire across the Tricity.',
    citation: 'OCF-ARCH-2026-01 · Official Digital Portal Launch',
  },
];

export interface CommitteeMember {
  name: string;
  role: string;
  portfolio: string;
  tenureNote: string;
}

export const MANAGEMENT_COMMITTEE: CommitteeMember[] = [
  {
    name: 'S. S. Sharma',
    role: 'Chief Patron',
    portfolio: 'Founding Vision, Institutional Stewardship & Heritage Preservation',
    tenureNote: 'Founded O.C.F. Sanskritik Manch in 1967 with four colleagues; Chandigarh First Prize winner in Direction who portrayed Maharaja Dashrath for over 38 years alongside Ravana, Meghnad, and Bali.',
  },
  {
    name: 'Anoop Verma',
    role: 'Chairperson',
    portfolio: 'Civic Governance, Institutional Partnerships & Committee Oversight',
    tenureNote: 'Guides long-term cultural programming, civic coordination in Sector 29, and year-round community access to the Manch.',
  },
  {
    name: 'Jyoti Swaroop Bhardwaj',
    role: 'Director',
    portfolio: 'Artistic Direction, Repertory Training & Dramatic Standards',
    tenureNote: 'Associated since 1992; acclaimed across Chandigarh for portraying Lord Ram for 23 consecutive seasons before stepping into the role of Ravana in 2018.',
  },
  {
    name: 'Kapil Verma',
    role: 'Technical Head',
    portfolio: 'Lighting Architecture, Sound Reinforcement & Turntable Engineering',
    tenureNote: 'Leads the 48 kW / 24 kW dimmer racks, Avolites Pearl Mini & Tiger Touch lighting consoles, 32-channel audio rig, and revolving mechanism maintenance.',
  },
  {
    name: 'Chirayu Bhardwaj',
    role: 'Production Head',
    portfolio: 'Scenic Design, Quadrant Transitions, Wardrobe Logistics & Digital Expansion',
    tenureNote: 'Third-generation theatre practitioner trained at the University of Hyderabad; debuted on the Sector 29 stage in 1999 at eight months of age and coordinates all four simultaneous stage bays and festival production schedules.',
  },
  {
    name: 'Vishal Saxena',
    role: 'Finance Head',
    portfolio: 'Treasury, Transparent Patronage, Ticketing & Rental Accounts',
    tenureNote: 'Oversees institutional budgeting, venue and equipment rental invoicing, and community scholarship allocations.',
  },
  {
    name: 'Vikram Malhotra',
    role: 'Stage Manager',
    portfolio: 'Cue Calling, Backstage Flow & 360° Revolving Synchronization',
    tenureNote: 'Directs the central Room 5 Sutradhar hub, synchronizing three-stagehand turntable rotations and live actor entrances within 30-second transitions.',
  },
];

export interface FounderRecord {
  name: string;
  title: string;
  contribution: string;
}

export const FOUNDERS_TRIBUTE: FounderRecord[] = [
  {
    name: 'Shri S. S. Sharma (Shyam Sundar Sharma)',
    title: 'Founder (1967) · Director & Patriarch',
    contribution:
      'Ordnance Cable Factory officer who founded the Manch in 1967 with four colleagues; won Chandigarh First Prize in Direction and portrayed Maharaja Dashrath for over 38 years alongside Ravana, Meghnad, and Bali.',
  },
  {
    name: 'Shri Kulwant Singh',
    title: 'Co-Founder (1967) · Chief Revolving Stage Architect',
    contribution:
      'Founding member who spearheaded the 1981 four-month engineering fabrication of Northern India’s permanent 32-foot four-quadrant revolving stage alongside K. M. Nigam and Nand Kishore Sood.',
  },
  {
    name: 'Shri I. M. Malhotra',
    title: 'Co-Founder (1967) · Institutional Pillar',
    contribution:
      'Among the five founding OCF colleagues who established the Manch’s artistic discipline, community ethos, and Sector 29 cultural grounds.',
  },
  {
    name: 'Shri Om Prakash Vij & Founding Ensemble',
    title: 'Senior Veterans & Craftsmen',
    contribution:
      'Remembered alongside K. M. Nigam, Nand Kishore Sood, and K. C. Jain—veterans celebrated by Dainik Tribune as the “Yug-Purush” of Chandigarh Ramleela.',
  },
];

export interface GenerationEntry {
  generation: string;
  name: string;
  since: string;
  roles: string;
}

export const FOUR_GENERATIONS: GenerationEntry[] = [
  {
    generation: 'First Generation',
    name: 'Shri S. S. Sharma',
    since: '1967',
    roles: 'Founder, Chief Patron, Director, Maharaja Dashrath (38+ years), Ravana & Meghnad',
  },
  {
    generation: 'Second Generation',
    name: 'Jyoti Swaroop Bhardwaj',
    since: '1992',
    roles: 'Director, Lord Ram (23 years), Lord Vishnu & Ravana (from 2018)',
  },
  {
    generation: 'Third Generation',
    name: 'Chirayu Bhardwaj',
    since: '1999',
    roles: 'Production Head, Infant Ram (at 8 months), Lakshman, Ram & Digital Director',
  },
  {
    generation: 'Fourth Generation',
    name: 'Yatharth',
    since: '2022',
    roles: 'Bal Shri Ram & Bal Hanuman, continuing the lineage at age seven',
  },
];

export interface PressArticle {
  id: string;
  accessionNo: string;
  publication: string;
  language: 'English' | 'Hindi';
  date: string;
  era: '1990s–2000s' | '2010s' | '2020s';
  headline: string;
  subheadline: string;
  journalist: string;
  category: 'Revolving Stage' | 'Heritage & Lineage' | 'Inclusion & Women' | 'Performance Review' | 'Digital Innovation';
  excerpt: string;
  fullText: string[];
  imageKey: keyof typeof MANCH_ASSETS;
  curatorSlotId: string;
}

export const PRESS_ARCHIVE: PressArticle[] = [
  {
    id: 'bhaskar-2001-revolving-stage',
    accessionNo: 'OCF-PR-2001-04',
    publication: 'Chandigarh Bhaskar',
    language: 'Hindi',
    date: '22 October 2001',
    era: '1990s–2000s',
    headline: 'स्टेज घूमती है, एक के बाद दूसरा सीन',
    subheadline: 'The Stage Revolves, One Scene After Another: Inside Sector 29’s 32-Foot Engineering Marvel',
    journalist: 'Simmi Marwaha',
    category: 'Revolving Stage',
    excerpt:
      'Built in 1981 over four months by twenty OCF employees led by Kulwant Singh, K. M. Nigam, and Nand Kishore Sood, the 32-foot circular turntable eliminates curtain delays by rotating four simultaneous sets in seconds.',
    fullText: [
      'Chandigarh Bhaskar documented how O.C.F. Sanskritik Manch transformed traditional open-air drama in Sector 29. Following a recommendation by the Director of the Song & Drama Division, twenty Ordnance Cable Factory artisans constructed a permanent 32-foot diameter circular platform raised 3 feet above the ground.',
      'Divided into four full scenic bays—a royal darbar, a forest grove, a mountain landscape, and an adaptable fourth scene—around a central 10-foot coordinator chamber, the stage requires just three crew members to manually turn to the next prepared scene within 30 seconds to two minutes.',
      'The report notes that O.C.F. won consecutive Chandigarh First Prizes in 1983 and 1984 and drew renowned Punjabi actress Asha Sharma to Sector 29 solely to admire the revolving turntable.',
    ],
    imageKey: 'revolvingStage3D',
    curatorSlotId: 'press_bhaskar_2001',
  },
  {
    id: 'ht-2018-ram-ravana-interfaith',
    accessionNo: 'OCF-PR-2018-02',
    publication: 'Hindustan Times',
    language: 'English',
    date: 'October 2018',
    era: '2010s',
    headline: 'Ram for 23 years, Ravana this season',
    subheadline: 'Sector 29’s Revolving Stage Celebrates Secular Cast & Decades of Theatrical Craft',
    journalist: 'Rajanbir Singh',
    category: 'Inclusion & Women',
    excerpt:
      'Profiled Jyoti Swaroop Bhardwaj transitioning from 23 years as Lord Ram to Ravana, alongside Sanwar Khan (portraying Mata Sita for over a decade) and Harvinder Singh (performing since 1990) on Chandigarh’s signature revolving stage.',
    fullText: [
      'Hindustan Times spotlighted the remarkable continuity and communal harmony of O.C.F. Sanskritik Manch in Sector 29. After portraying Lord Ram for 23 straight seasons, Director Jyoti Swaroop Bhardwaj took on the complex mantle of Lankapati Ravana.',
      'Equally compelling to Chandigarh’s theatregoers is the troupe’s living secular spirit: Sanwar Khan, a devout Muslim performer, has embodied Mata Sita for over thirteen years, while Sikh artist Harvinder Singh has graced the stage since 1990 in roles spanning Sita, Tara, and Shurpanakha.',
      'The feature also highlighted the Manch’s permanent circular turntable—long celebrated as the only permanent revolving stage in Northern India—keeping audiences riveted without inter-scene blackouts.',
    ],
    imageKey: 'ramleelaHero',
    curatorSlotId: 'press_ht_2018_ram',
  },
  {
    id: 'daily-women-leadership',
    accessionNo: 'OCF-PR-2023-09',
    publication: 'Chandigarh Hindi Daily',
    language: 'Hindi',
    date: 'October 2023',
    era: '2020s',
    headline: 'रामलीला के मंच पर बदली तस्वीर: अब अभिनय से निर्देशन तक महिलाओं की बढ़ी भागीदारी',
    subheadline: 'Changing Canvas on the Ramleela Stage: Women Leading from Performance to Direction at OCF Sector 29',
    journalist: 'Neeraj Kumar',
    category: 'Inclusion & Women',
    excerpt:
      'Chronicles how OCF Sanskritik Manch opened major roles and backstage leadership to women since 2005—featuring Jaspreet Kaur, Vidushi, Swati, Aditi, Meenakshi, Shubhra Singh, Mukta, Ritu Sharma, and Kavita.',
    fullText: [
      'Tracing a quiet cultural revolution in Sector 29, journalist Neeraj Kumar reported that women artists at O.C.F. Sanskritik Manch have moved well beyond supporting roles into stagecraft, makeup, production management, and aspiring direction.',
      'The report highlights landmark milestones from 2005—when Mukta and Vikram Singh Bisht led the direction of key sequences with Bhavna, Manpreet, and Kavita on stage—to today’s generation: Jaspreet Kaur (Kaikeyi, Mandodari, Tara), Vidushi (Shurpanakha), Swati (Sumitra & Trijata, training for direction), and Aditi (Urmila & Sulochna).',
      'Despite early social skepticism, the Manch’s women performers earned unanimous respect from audiences and senior artists alike through rigorous rehearsal and dramatic poise.',
    ],
    imageKey: 'ramleelaStage',
    curatorSlotId: 'press_women_leadership',
  },
  {
    id: 'ht-2018-sectorscan',
    accessionNo: 'OCF-PR-2018-01',
    publication: 'Hindustan Times (HT SectorScan)',
    language: 'English',
    date: '5 November 2018',
    era: '2010s',
    headline: 'Sector 29’s Cultural Heartbeat Draws 60,000 Every Festive Season',
    subheadline: 'Ordnance Cable Factory Colony & Park 12 Anchored by Half a Century of Live Theatre',
    journalist: 'HT Chandigarh Bureau',
    category: 'Heritage & Lineage',
    excerpt:
      'In its civic survey of Sector 29, Hindustan Times recognized O.C.F. Sanskritik Manch as a defining cultural landmark drawing roughly 60,000 visitors across its ten-day autumn performances.',
    fullText: [
      'Examining the civic identity of Sector 29, HT SectorScan noted that the O.C.F. Sanskritik Manch grounds serve as one of Chandigarh’s most visited community performance spaces.',
      'With an estimated 60,000 attendees gathering over ten consecutive autumn nights, the Manch combines disciplined open-air auditorium hospitality with half a century of local volunteer organization.',
    ],
    imageKey: 'audienceSeating',
    curatorSlotId: 'press_ht_sectorscan',
  },
  {
    id: 'dainik-tribune-1999-2000-sharma',
    accessionNo: 'OCF-PR-1999-02',
    publication: 'Dainik Tribune',
    language: 'Hindi',
    date: '11 Oct 1999 & 8 Oct 2000',
    era: '1990s–2000s',
    headline: 'तीन पीढ़ियों का मंच और रामलीला के ‘युग-पुरुष’',
    subheadline: 'Archival Portraits of Founder Shri S. S. Sharma, Veteran Om Prakash Vij, and Multi-Generational Craft',
    journalist: 'Dr. Dharamswarup Gupta',
    category: 'Heritage & Lineage',
    excerpt:
      'A series of archival features in Dainik Tribune honoring Founder Shri S. S. Sharma’s 38-year tenure as Maharaja Dashrath, Om Prakash Vij’s 35+ years on stage, and the debut of eight-month-old Chirayu Bhardwaj in 1999.',
    fullText: [
      'Between October 1999 and October 2000, senior theatre critic Dr. Dharamswarup Gupta penned multiple profiles in Dainik Tribune examining the discipline of Sector 29’s O.C.F. Sanskritik Manch.',
      'The articles celebrated Founder Shri S. S. Sharma’s extraordinary vocal command and direction award, honored veteran actor Om Prakash Vij as a “Yug-Purush” of Chandigarh Ramleela, and documented infant Chirayu Bhardwaj’s 1999 stage debut alongside his father and grandfather.',
    ],
    imageKey: 'pressArchiveFlatlay',
    curatorSlotId: 'press_dainik_tribune_1999',
  },
  {
    id: 'dainik-jagran-four-generations',
    accessionNo: 'OCF-PR-2022-07',
    publication: 'Dainik Jagran',
    language: 'Hindi',
    date: 'October 2022',
    era: '2020s',
    headline: 'रामलीला में चार पीढ़ियां एक साथ करेंगी मंचन',
    subheadline: 'Four Generations of One Family Share the Sector 29 Revolving Stage',
    journalist: 'Sumesh Thakur',
    category: 'Heritage & Lineage',
    excerpt:
      'Documented the rare Indian theatre milestone of four generations—from Founder S. S. Sharma to Jyoti Swaroop Bhardwaj, Chirayu Bhardwaj, and seven-year-old Yatharth—carrying forward Sector 29’s dramatic tradition.',
    fullText: [
      'Dainik Jagran correspondent Sumesh Thakur reported on an extraordinary continuity in North Indian community theatre: four consecutive generations performing under the banner of O.C.F. Sanskritik Manch.',
      'From Shri S. S. Sharma’s founding vision in 1967 to young Yatharth stepping into Bal Shri Ram and Bal Hanuman, the stage functions as a living conservatory where script, voice projection, and stage etiquette pass directly from elders to youth.',
    ],
    imageKey: 'ramleelaHero',
    curatorSlotId: 'press_jagran_4gen',
  },
  {
    id: 'ht-2020-digital-shift',
    accessionNo: 'OCF-PR-2020-05',
    publication: 'Hindustan Times',
    language: 'English',
    date: 'October 2020',
    era: '2020s',
    headline: 'Revolving Stage Goes Live Online: Preserving a 53-Year Streak in 2020',
    subheadline: 'Multi-Camera DSLR Production Brings Sector 29 Theatre Safely to Digital Audiences',
    journalist: 'HT City Chandigarh',
    category: 'Digital Innovation',
    excerpt:
      'When pandemic protocols halted open-air seating, Chirayu Bhardwaj and the OCF technical unit adapted the revolving stage into a broadcast studio using cinema lenses and live streaming.',
    fullText: [
      'Refusing to break a streak stretching back to 1967, O.C.F. Sanskritik Manch re-engineered its Sector 29 stagecraft for online viewers in October 2020.',
      'Led by theatre graduate Chirayu Bhardwaj and the in-house lighting and audio crew, scenes were lit specifically for DSLR cinematography and broadcast live on Facebook and YouTube, drawing viewers well beyond Chandigarh.',
    ],
    imageKey: 'lightingConsoles',
    curatorSlotId: 'press_ht_2020_digital',
  },
  {
    id: 'tribune-colourful-start',
    accessionNo: 'OCF-PR-2015-03',
    publication: 'The Tribune & IBT / Reuters',
    language: 'English',
    date: '22 October 2015',
    era: '2010s',
    headline: 'Colourful Start to Ramleela & Backstage Craft in Sector 29',
    subheadline: 'National Photojournalism Captures OCF Makeup Rooms, Musical Ensemble & Revolving Sets',
    journalist: 'Manoj Mahajan / Reuters Photo Desk',
    category: 'Performance Review',
    excerpt:
      'Featured in The Tribune, Dainik Savera Times, and international Reuters photo wires showcasing backstage crown-making, live tabla-harmonium accompaniment, and packed Sector 29 stands.',
    fullText: [
      'Photojournalists from The Tribune, Dainik Savera Times, and Reuters documented the tactile artistry behind O.C.F. Sanskritik Manch: hand-painted backdrops, intricate mukut crowns, traditional makeup preparation in Room 8, and classical live accompaniment.',
      'Rather than relying on prerecorded tracks, the Manch preserves live vocal and instrumental theatre, earning recurring praise from Chandigarh’s press corps.',
    ],
    imageKey: 'classicalTheatre',
    curatorSlotId: 'press_tribune_2015',
  },
  {
    id: 'amar-ujala-lakshman-urmila',
    accessionNo: 'OCF-PR-2000-08',
    publication: 'Amar Ujala & Chandigarh Dinbhar',
    language: 'Hindi',
    date: 'September–October 2000',
    era: '1990s–2000s',
    headline: 'लक्ष्मण-उर्मिला संवाद और वनवास प्रसंग के मार्मिक मंचन ने दर्शकों को किया भावुक',
    subheadline: 'Poignant Dialogue & Atmospheric Lighting Move Sector 29 Audiences to Silence',
    journalist: 'Amar Ujala Cultural Desk',
    category: 'Performance Review',
    excerpt:
      'Critical reviews praising OCF’s restrained classical acting, poetic Hindi-Awadhi diction, and seamless quadrant transitions during the Vanvas and Lakshman–Urmila sequences.',
    fullText: [
      'Across multiple editions in September and October 2000 and subsequent seasons covered by Chandigarh Dinbhar, reviewers singled out O.C.F. Sanskritik Manch for favoring literary depth over loud spectacle.',
      'The emotional restraint of the Vanvas and Lakshman–Urmila dialogues—underscored by warm tungsten lighting cues from the technical booth—held thousands of Sector 29 spectators in pin-drop silence.',
    ],
    imageKey: 'ramleelaStage',
    curatorSlotId: 'press_amar_ujala',
  },
  {
    id: 'ht-spark-is-back',
    accessionNo: 'OCF-PR-2021-06',
    publication: 'Hindustan Times & ETV Bharat',
    language: 'English',
    date: 'October 2021',
    era: '2020s',
    headline: 'The Spark Is Back: Sector 29 Stands Reopen to Live Theatre',
    subheadline: 'Audiences Return to VIP, Lounge, Gold, Silver & Bronze Stands for Live Stagecraft',
    journalist: 'Keshav Singh & Karun Sharma',
    category: 'Performance Review',
    excerpt:
      'Captured the jubilant return of live audiences to Sector 29 with upgraded LED/tungsten lighting control, detailed costume artistry (“Devil lies in the detail”), and renewed youth ensembles.',
    fullText: [
      'With live theatre returning after pandemic restrictions, Hindustan Times photo-essays (“The spark is back” and “Devil lies in the detail”) and ETV Bharat broadcast segments highlighted the meticulous craft of O.C.F. Sanskritik Manch.',
      'From backstage makeup transformations to the synchronized glow of the Avolites lighting rig over the 32-foot turntable, the Manch reaffirmed its place as Chandigarh’s premier living theatre institution.',
    ],
    imageKey: 'ramleelaHero',
    curatorSlotId: 'press_ht_spark',
  },
];

export interface GalleryPhoto {
  id: string;
  curatorSlotId: string;
  title: string;
  category: 'Ramleela' | 'Stage Architecture' | 'Music & Drama' | 'Press & Archive' | 'Technical Rig';
  year: string;
  caption: string;
  credit: string;
  imageKey: keyof typeof MANCH_ASSETS;
}

export const PHOTO_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    curatorSlotId: 'gallery_ramleela_darbar',
    title: 'Ayodhya Darbar & Live Classical Orchestra',
    category: 'Ramleela',
    year: 'Heritage Season',
    caption: 'Principal artists in royal regalia accompanied live by tabla and harmonium ensemble under tungsten proscenium wash.',
    credit: 'O.C.F. Sanskritik Manch Archival Collection',
    imageKey: 'ramleelaHero',
  },
  {
    id: 'gal-2',
    curatorSlotId: 'gallery_revolving_cutaway',
    title: '32-Foot Permanent 4-Quadrant Revolving Stage',
    category: 'Stage Architecture',
    year: 'Est. 1981',
    caption: 'Architectural study showing simultaneous scenic Bays 1–4 around central Room 5, flanked by Rooms 6–9.',
    credit: 'Architectural Visualization from Official Stage Plan',
    imageKey: 'revolvingStage3D',
  },
  {
    id: 'gal-3',
    curatorSlotId: 'gallery_seating_dusk',
    title: 'Sector 29 Open-Air Amphitheatre & Tiered Stands',
    category: 'Stage Architecture',
    year: 'Sector 29, Chandigarh',
    caption: 'Twilight view of the VIP central enclosure, Lounge 1 & Lounge 2 pavilions, and curved Gold, Silver, and Bronze stands.',
    credit: 'Architectural Visualization from Official Seating Plan',
    imageKey: 'audienceSeating',
  },
  {
    id: 'gal-4',
    curatorSlotId: 'gallery_classical_recital',
    title: 'Hindustani Classical Music & Kathak Evening',
    category: 'Music & Drama',
    year: 'Year-Round Cultural Series',
    caption: 'Acoustic classical recital and classical dance presentation beneath warm stage spotlights.',
    credit: 'O.C.F. Cultural Programmes Archive',
    imageKey: 'classicalTheatre',
  },
  {
    id: 'gal-5',
    curatorSlotId: 'gallery_press_folio',
    title: 'Chandigarh Press Clippings & 1967 Souvenir Folio',
    category: 'Press & Archive',
    year: '1967–2024',
    caption: 'Selected clippings from Hindustan Times, Dainik Tribune, Chandigarh Bhaskar, Dainik Jagran, and Amar Ujala.',
    credit: 'O.C.F. Archival Desk',
    imageKey: 'pressArchiveFlatlay',
  },
  {
    id: 'gal-6',
    curatorSlotId: 'gallery_vanvas_scene',
    title: 'Physical Stagecraft & Painted Mythological Drops',
    category: 'Ramleela',
    year: 'Archival Plate',
    caption: 'Traditional hand-painted arches, timber sets, and dramatic chiaroscuro lighting cues on the Sector 29 stage.',
    credit: 'O.C.F. Sanskritik Manch Archive',
    imageKey: 'ramleelaStage',
  },
  {
    id: 'gal-7',
    curatorSlotId: 'gallery_lighting_booth',
    title: 'Room 6 Technical Booth: Pearl Mini, Tiger Touch & Dimmer Racks',
    category: 'Technical Rig',
    year: 'Production Inventory',
    caption: 'In-house Avolites lighting desks alongside 48 kW and 24 kW theatrical dimmer racks available for production hire.',
    credit: 'O.C.F. Technical Unit · Head: Kapil Verma',
    imageKey: 'lightingConsoles',
  },
  {
    id: 'gal-8',
    curatorSlotId: 'gallery_sound_linearray',
    title: '32-Channel Concert Sound & 6-Module Line Array Rig',
    category: 'Technical Rig',
    year: 'Production Inventory',
    caption: 'Complete acoustic reinforcement suite including 32-channel mixer, 5 amplifiers, 10 speakers, 2 bass subs, and 6 linears.',
    credit: 'O.C.F. Technical Unit · Sector 29',
    imageKey: 'soundSystem',
  },
];

export interface VideoArchiveItem {
  id: string;
  title: string;
  year: string;
  duration: string;
  category: 'Live Broadcast' | 'Documentary' | 'Press Feature' | 'Stagecraft';
  description: string;
  thumbnailKey: keyof typeof MANCH_ASSETS;
  externalUrl: string;
  highlights: string[];
}

export const VIDEO_ARCHIVE: VideoArchiveItem[] = [
  {
    id: 'vid-1',
    title: 'Women Artists & Directors Transforming Sector 29 Ramleela',
    year: '2023',
    duration: '04:18',
    category: 'Press Feature',
    description:
      'Broadcast feature profiling O.C.F. Sanskritik Manch’s women performers—Jaspreet Kaur, Vidushi, Swati, Aditi, and senior artists—leading onstage performance and backstage direction.',
    thumbnailKey: 'ramleelaStage',
    externalUrl: 'https://www.youtube.com/results?search_query=OCF+Sanskritik+Manch+Sector+29+Chandigarh',
    highlights: ['Hindi daily report by Neeraj Kumar', 'Backstage interviews & live cues', 'Four-generation community voice'],
  },
  {
    id: 'vid-2',
    title: 'Inside the 32-Foot Revolving Stage: 30-Second Scene Transitions',
    year: '2022',
    duration: '06:42',
    category: 'Stagecraft',
    description:
      'Behind-the-scenes demonstration of the 1981 four-quadrant turntable, central Room 5 Sutradhar hub, and manual three-crew rotation between Ayodhya Darbar and Panchvati Forest.',
    thumbnailKey: 'revolvingStage3D',
    externalUrl: 'https://www.youtube.com/results?search_query=OCF+Sector+29+Chandigarh+revolving+stage',
    highlights: ['Built 1981 by 20 OCF technicians', 'Zero-blackout scene changes', 'First Prize winner 1983 & 1984'],
  },
  {
    id: 'vid-3',
    title: '2020 Pandemic Digital Telecast: Unbroken 53-Year Heritage',
    year: '2020',
    duration: '12:15',
    category: 'Live Broadcast',
    description:
      'Archival excerpts from the acclaimed multi-camera DSLR livestream produced from Sector 29 when public auditoriums were closed nationwide.',
    thumbnailKey: 'ramleelaHero',
    externalUrl: 'https://www.facebook.com/search/top/?q=OCF%20Sanskritik%20Manch%20Chandigarh',
    highlights: ['Directed for broadcast by Chirayu Bhardwaj', 'Featured in Hindustan Times Oct 2020', 'Live classical percussion & vocals'],
  },
  {
    id: 'vid-4',
    title: 'Classical Rang-Sangeet & Tricity Theatre Highlights',
    year: '2024',
    duration: '08:05',
    category: 'Documentary',
    description:
      'Evening recitals of Hindustani classical vocal, Kathak dance, and contemporary Hindi-Punjabi theatre hosted at the Sector 29 open-air grounds.',
    thumbnailKey: 'classicalTheatre',
    externalUrl: 'https://www.youtube.com/results?search_query=OCF+Chandigarh+Ramleela+Sector+29',
    highlights: ['32-channel acoustic live mix', 'Avolites tungsten & LED cueing', 'Community workshops & recitals'],
  },
];
