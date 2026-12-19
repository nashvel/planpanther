export interface TakeoffZone {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  csiSection: string;
  rooms: string;
  areaSf: number;
  baseLf: number;
  baseSpec: string;
  manufacturer: string;
  specNote: string;
  wasteFactor: string;
  fillHex: string;
  strokeHex: string;
  badgeTextHex: string;
  polygons: {
    points: string;
    labelX: number;
    labelY: number;
    roomTag: string;
  }[];
}

export const TAKEOFF_ZONES: TakeoffZone[] = [
  {
    id: 'trz-01',
    code: 'TRZ-01',
    name: 'Epoxy Terrazzo',
    shortLabel: 'Epoxy Terrazzo',
    csiSection: '09 66 23',
    rooms: 'Main Lobby, Atrium Concourse & Reception',
    areaSf: 18420,
    baseLf: 1140,
    baseSpec: '4" precast epoxy terrazzo cove base + 16 ga. zinc divider strips',
    manufacturer: 'Terrazzo & Marble Supply — Terroxy Resin System (3/8")',
    specNote: 'Includes moisture vapor mitigation primer over SOG and 3-color custom aggregate mix per Finish Schedule A-901.',
    wasteFactor: '8% allowance',
    fillHex: '#0074C8',
    strokeHex: '#005696',
    badgeTextHex: '#005696',
    polygons: [
      {
        points: '64,258 314,258 314,442 64,442',
        labelX: 189,
        labelY: 344,
        roomTag: 'LOBBY & ATRIUM 201',
      },
    ],
  },
  {
    id: 'cpt-02',
    code: 'CPT-02',
    name: 'Carpet Tile',
    shortLabel: 'Carpet Tile',
    csiSection: '09 68 13',
    rooms: 'Open Office North Wing & South Workstations',
    areaSf: 26850,
    baseLf: 2480,
    baseSpec: '4" thermoplastic rubber cove base (Johnsonite Burnt Umber)',
    manufacturer: 'Interface — Urban Retreat UR101 (24"×24" Ashlar)',
    specNote: 'Install with releasable pressure-sensitive adhesive; includes attic stock 5% per Section 09 68 13-1.08.',
    wasteFactor: '10% ashlar',
    fillHex: '#2563EB',
    strokeHex: '#1D4ED8',
    badgeTextHex: '#1D4ED8',
    polygons: [
      {
        points: '64,62 396,62 396,196 64,196',
        labelX: 230,
        labelY: 125,
        roomTag: 'OPEN OFFICE NORTH 210',
      },
      {
        points: '458,258 696,258 696,350 458,350',
        labelX: 577,
        labelY: 300,
        roomTag: 'SOUTH WORKSTATIONS 218',
      },
    ],
  },
  {
    id: 'wd-01',
    code: 'WD-01',
    name: 'White Oak',
    shortLabel: 'White Oak',
    csiSection: '09 64 29',
    rooms: 'Executive Boardroom & Client Conference Suite',
    areaSf: 9140,
    baseLf: 685,
    baseSpec: 'Flush anodized aluminum T-molding & 4" architectural wood base',
    manufacturer: 'Bona / Carlisle — Engineered Rift & Quartered White Oak (5/8")',
    specNote: 'Full-spread elastomeric urethane adhesive with sound control mat (IIC 62 min) over Level 2 concrete deck.',
    wasteFactor: '12% herringbone',
    fillHex: '#B45309',
    strokeHex: '#92400E',
    badgeTextHex: '#92400E',
    polygons: [
      {
        points: '408,62 562,62 562,196 408,196',
        labelX: 485,
        labelY: 125,
        roomTag: 'BOARDROOM 214',
      },
    ],
  },
  {
    id: 'lvt-04',
    code: 'LVT-04',
    name: 'Commercial LVT',
    shortLabel: 'Commercial LVT',
    csiSection: '09 65 19',
    rooms: 'Main Circulation Corridors, Breakroom & Café',
    areaSf: 14620,
    baseLf: 1920,
    baseSpec: '4" rubber cove base + Schluter Reno-U reducer transitions',
    manufacturer: 'Shaw Contract — Uncommon Ground 5mm (20 mil wear layer)',
    specNote: 'Skim coat entire slab with Ardex Feather Finish prior to adhesive application; RH testing max 90%.',
    wasteFactor: '10% plank',
    fillHex: '#0F766E',
    strokeHex: '#115E59',
    badgeTextHex: '#115E59',
    polygons: [
      {
        points: '64,204 696,204 696,250 64,250',
        labelX: 380,
        labelY: 229,
        roomTag: 'MAIN CORRIDOR 200',
      },
      {
        points: '458,358 696,358 696,442 458,442',
        labelX: 577,
        labelY: 398,
        roomTag: 'CAFÉ & BREAKROOM 224',
      },
    ],
  },
  {
    id: 'sv-03',
    code: 'SV-03',
    name: 'Sheet Vinyl',
    shortLabel: 'Sheet Vinyl',
    csiSection: '09 65 16',
    rooms: 'Clinical Exam Wing & Sterile Lab Suite',
    areaSf: 7848,
    baseLf: 860,
    baseSpec: '6" integral flash coving with aluminum cap strip & heat-welded seams',
    manufacturer: 'Armstrong Flooring — Medintone Homogeneous Sheet (80 mil)',
    specNote: 'All seams routed and heat-welded with matching weld rod; includes flash cove fillet strip and 2-part epoxy at wet sinks.',
    wasteFactor: '14% roll cut',
    fillHex: '#7C3AED',
    strokeHex: '#6D28D9',
    badgeTextHex: '#6D28D9',
    polygons: [
      {
        points: '574,62 696,62 696,196 574,196',
        labelX: 635,
        labelY: 125,
        roomTag: 'CLINICAL LAB 216',
      },
    ],
  },
  {
    id: 'pct-01',
    code: 'PCT-01',
    name: 'Porcelain Core',
    shortLabel: 'Porcelain Core',
    csiSection: '09 30 13',
    rooms: 'Restrooms, Elevator Vestibule & Service Core',
    areaSf: 4360,
    baseLf: 590,
    baseSpec: '6" sanitary cove porcelain base + stainless edge trim',
    manufacturer: 'Daltile — Keystones & Lavaliere 12"×24" Matte Rectified',
    specNote: 'Includes crack-isolation membrane (ANSI A118.12), epoxy grout in wet zones, and thin-set slope to floor drains.',
    wasteFactor: '12% tile cut',
    fillHex: '#475569',
    strokeHex: '#334155',
    badgeTextHex: '#334155',
    polygons: [
      {
        points: '324,258 448,258 448,442 324,442',
        labelX: 386,
        labelY: 344,
        roomTag: 'RESTROOMS & CORE 205',
      },
    ],
  },
];

export const TOTAL_TAKEOFF_SF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.areaSf, 0);
export const TOTAL_TAKEOFF_LF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.baseLf, 0);

export interface ServiceItem {
  index: string;
  tag: string;
  title: string;
  description: string;
  detail: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    tag: 'DISCOVER',
    title: 'Project sourcing',
    description: 'Find projects matching your scope and preferred area.',
    detail: 'Daily monitoring of public and private commercial invitations across your exact mile radius.',
  },
  {
    index: '02',
    tag: 'REVIEW',
    title: 'Specifications',
    description: 'Understand the product requirements for each project.',
    detail: 'Division 09 specs distilled into finish codes, manufacturers, moisture limits, and addenda.',
  },
  {
    index: '03',
    tag: 'MEASURE',
    title: 'Quantity takeoffs',
    description: 'Receive clear measurements of your flooring scope.',
    detail: 'Color-coded digital plans with net SF, perimeter base LF, transitions, and stair treads.',
  },
  {
    index: '04',
    tag: 'CONNECT',
    title: 'GC contacts',
    description: 'Identify prospective general contractors bidding on the project.',
    detail: 'Verified plan holders with lead estimator names, direct phone lines, and bid desk emails.',
  },
  {
    index: '05',
    tag: 'ORGANIZE',
    title: 'Project cutsheets',
    description: 'Review specifications, quantities and prospective bidders.',
    detail: 'One clean summary package delivered straight to your inbox so you can qualify in minutes.',
  },
  {
    index: '06',
    tag: 'SUPPORT',
    title: 'Estimator assistance',
    description: 'Get help with projects your existing team cannot accommodate.',
    detail: 'On-demand overflow takeoffs when bid calendars spike—no hiring overhead or ramp time.',
  },
];

export interface GcPlanHolder {
  company: string;
  estimator: string;
  phone: string;
  email: string;
  office: string;
  bidStatus: string;
}

export const GC_PLAN_HOLDERS: GcPlanHolder[] = [
  {
    company: 'Vance & Sterling Builders',
    estimator: 'Marcus Halvorsen',
    phone: '(925) 418-2910',
    email: 'bids@vancesterling.com',
    office: 'Pleasanton, CA',
    bidStatus: 'Confirmed Bidding',
  },
  {
    company: 'Pacific Crest Commercial GC',
    estimator: 'Elena Ramirez',
    phone: '(415) 890-4421',
    email: 'estimating@pccgc.com',
    office: 'San Francisco, CA',
    bidStatus: 'Confirmed Bidding',
  },
  {
    company: 'Redwood Valley Construction',
    estimator: 'David Kowalski',
    phone: '(408) 632-1180',
    email: 'dkowalski@redwoodvalleygc.com',
    office: 'San Jose, CA',
    bidStatus: 'ITB Issued',
  },
  {
    company: 'Sierra Ridge Contracting',
    estimator: 'Rachel Chen',
    phone: '(916) 542-8834',
    email: 'precon@sierraridgebuild.com',
    office: 'Sacramento, CA',
    bidStatus: 'Confirmed Bidding',
  },
  {
    company: 'Bayside Tenant Improvements',
    estimator: 'Trevor Okafor',
    phone: '(510) 774-0932',
    email: 'bids@baysideti.com',
    office: 'Oakland, CA',
    bidStatus: 'Plan Holder',
  },
  {
    company: 'Tri-Valley Civic Builders',
    estimator: 'Hannah Lindstrom',
    phone: '(925) 301-6645',
    email: 'estimating@trivalleycivic.com',
    office: 'Livermore, CA',
    bidStatus: 'Confirmed Bidding',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us your scope',
    description: 'Share your flooring specialties, ideal project size, and geographic bid territory.',
  },
  {
    number: '02',
    title: 'We find your projects',
    description: 'We screen active commercial solicitations and verify Div 09 scope before you spend a minute.',
  },
  {
    number: '03',
    title: 'We prepare your data',
    description: 'Our estimators summarize specs, complete color-coded takeoffs, and verify GC bidder lists.',
  },
  {
    number: '04',
    title: 'You price and bid',
    description: 'Plug clean SF/LF quantities into your labor and material rates and submit competitive bids.',
  },
];

export interface FloorFinishScope {
  name: string;
  csi: string;
  note: string;
}

export const FLOOR_FINISHES: FloorFinishScope[] = [
  { name: 'Carpet Tile', csi: '09 68 13', note: 'Modular, broadloom & stair' },
  { name: 'Luxury Vinyl LVT', csi: '09 65 19', note: 'Plank, tile & acoustic backing' },
  { name: 'Epoxy Terrazzo', csi: '09 66 23', note: 'Divider strips, cove & pour' },
  { name: 'Hardwood', csi: '09 64 29', note: 'Engineered, athletic & solid' },
  { name: 'Sheet Vinyl', csi: '09 65 16', note: 'Heat-welded & integral flash cove' },
  { name: 'Porcelain Tile', csi: '09 30 13', note: 'Floor, wall & waterproof membrane' },
  { name: 'Rubber Flooring', csi: '09 65 16', note: 'Sheet, tile & stair treads' },
  { name: 'Base & Transitions', csi: '09 65 13', note: 'Cove base, nosings & reducers' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which commercial flooring finishes do you measure?',
    answer:
      'We cover the full Division 09 flooring scope: modular carpet tile, broadloom, commercial LVT/LVP, homogeneous and heterogeneous sheet vinyl with flash coving, epoxy and cementitious terrazzo, hardwood, porcelain and ceramic tile, rubber flooring, stair treads, wall base, and metal transition strips.',
  },
  {
    question: 'What is included in every project delivery?',
    answer:
      'Every project package arrives in your inbox with three organized files: a Division 09 Specification Cutsheet (manufacturers, product codes, substrate and moisture requirements, addenda flags), color-coded PDF takeoff plans with room-by-room SF and LF markups, and a verified General Contractor bidder list with estimator contact info.',
  },
  {
    question: 'What is your typical turnaround time?',
    answer:
      'Standard commercial takeoffs are delivered within 24 to 48 business hours depending on square footage and plan sheet count. For overflow projects with tight bid deadlines, let us know your bid date when submitting plans so we schedule delivery well ahead of your pricing review.',
  },
  {
    question: 'Can you support our in-house estimating team during peak weeks?',
    answer:
      'Yes. Many of our clients already employ senior estimators who get bottlenecked when multiple large commercial bids fall in the same week. Forward us the invite or drawing set—we handle the sheet review, spec extraction, and digital takeoff so your estimators only focus on pricing and GC relationships.',
  },
];

export interface CoverageRadiusOption {
  miles: number;
  activeProjects: number;
  counties: number;
  verifiedGcs: number;
  avgMonthlySf: string;
  svgRadius: number;
  coveredMarkets: string[];
  summary: string;
}

export const COVERAGE_RADII: CoverageRadiusOption[] = [
  {
    miles: 50,
    activeProjects: 68,
    counties: 6,
    verifiedGcs: 145,
    avgMonthlySf: '1.4M SF',
    svgRadius: 68,
    coveredMarkets: ['Tri-Valley', 'Oakland', 'San Francisco', 'San Jose', 'Walnut Creek', 'Fremont'],
    summary: 'Core Bay Area & Tri-Valley commercial corridor including Silicon Valley TIs and civic buildings.',
  },
  {
    miles: 75,
    activeProjects: 112,
    counties: 10,
    verifiedGcs: 230,
    avgMonthlySf: '2.3M SF',
    svgRadius: 100,
    coveredMarkets: ['Tri-Valley', 'Oakland', 'San Francisco', 'San Jose', 'Stockton', 'Napa', 'Marin', 'Modesto'],
    summary: 'Expanded Bay Area, North Bay, and San Joaquin Valley medical, school, and municipal bids.',
  },
  {
    miles: 100,
    activeProjects: 164,
    counties: 15,
    verifiedGcs: 340,
    avgMonthlySf: '3.6M SF',
    svgRadius: 132,
    coveredMarkets: ['Bay Area Core', 'Sacramento', 'Santa Rosa', 'Stockton', 'Monterey', 'Roseville', 'Davis'],
    summary: 'Full Northern California megaregion stretching from Sacramento state facilities to Monterey coast.',
  },
  {
    miles: 150,
    activeProjects: 228,
    counties: 22,
    verifiedGcs: 490,
    avgMonthlySf: '5.1M SF',
    svgRadius: 164,
    coveredMarkets: ['Bay Area Core', 'Sacramento', 'Santa Rosa', 'Monterey', 'Fresno', 'Chico Corridor', 'Reno Border'],
    summary: 'Regional Northern & Central California footprint for high-volume commercial flooring contractors.',
  },
];

export interface MapCity {
  name: string;
  x: number;
  y: number;
  minRadius: number;
  isHub?: boolean;
  labelOffsetX?: number;
  labelOffsetY?: number;
  textAnchor?: 'start' | 'end' | 'middle';
}

export const COVERAGE_CITIES: MapCity[] = [
  { name: 'Tri-Valley Hub', x: 220, y: 215, minRadius: 0, isHub: true, labelOffsetX: 11, labelOffsetY: 4, textAnchor: 'start' },
  { name: 'Walnut Creek', x: 212, y: 182, minRadius: 50, labelOffsetX: 10, labelOffsetY: -4, textAnchor: 'start' },
  { name: 'Oakland', x: 184, y: 200, minRadius: 50, labelOffsetX: -10, labelOffsetY: -3, textAnchor: 'end' },
  { name: 'San Francisco', x: 166, y: 218, minRadius: 50, labelOffsetX: -10, labelOffsetY: 5, textAnchor: 'end' },
  { name: 'San Jose', x: 204, y: 260, minRadius: 50, labelOffsetX: 10, labelOffsetY: 4, textAnchor: 'start' },
  { name: 'Napa', x: 182, y: 148, minRadius: 75, labelOffsetX: -10, labelOffsetY: 3, textAnchor: 'end' },
  { name: 'Stockton', x: 288, y: 200, minRadius: 75, labelOffsetX: 10, labelOffsetY: 4, textAnchor: 'start' },
  { name: 'Modesto', x: 300, y: 246, minRadius: 75, labelOffsetX: 10, labelOffsetY: 4, textAnchor: 'start' },
  { name: 'Santa Rosa', x: 144, y: 128, minRadius: 100, labelOffsetX: -10, labelOffsetY: 4, textAnchor: 'end' },
  { name: 'Sacramento', x: 282, y: 126, minRadius: 100, labelOffsetX: 10, labelOffsetY: 4, textAnchor: 'start' },
  { name: 'Monterey', x: 196, y: 332, minRadius: 100, labelOffsetX: 12, labelOffsetY: 5, textAnchor: 'start' },
  { name: 'Fresno', x: 344, y: 306, minRadius: 150, labelOffsetX: 10, labelOffsetY: 4, textAnchor: 'start' },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  region: string;
  metric: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before PlanPanther, our two estimators spent half of every week digging through plan rooms just to see if a job had real resilient scope. Now we get clean SF/LF sheets and verified GC contacts every morning and bid twice as many commercial packages.',
    name: 'Greg Castellano',
    role: 'VP of Estimating',
    company: 'Castellano Commercial Flooring',
    region: 'San Jose, CA',
    metric: '2.1× monthly bids submitted',
  },
  {
    quote:
      'Their color-coded plans match how our shop actually orders material—integral flash cove LF separated from flat sheet vinyl, moisture notes flagged upfront, and zero guesswork on stair nosings.',
    name: 'Diane Whitmore',
    role: 'Chief Estimator',
    company: 'Delta Surface Systems',
    region: 'Sacramento, CA',
    metric: '14 hrs/wk saved on takeoffs',
  },
  {
    quote:
      'When three hospital and school bids landed on the same Thursday, PlanPanther absorbed the overflow takeoffs in 36 hours. We submitted all three numbers on time and awarded a $410K LVT & carpet package.',
    name: 'Carlos Mendoza',
    role: 'Principal',
    company: 'Bayline Contract Interiors',
    region: 'Oakland, CA',
    metric: '$410K overflow bid awarded',
  },
];
