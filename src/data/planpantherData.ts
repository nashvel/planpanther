export interface TakeoffZoneItem {
  code: string;
  name: string;
  spec: string;
  areaSf: number;
  baseLf: number;
  colorVar: string;
}

export const TAKEOFF_ZONES: TakeoffZoneItem[] = [
  {
    code: 'CPT-1',
    name: 'Carpet Tile',
    spec: '24x24 modular · Quarter-turn',
    areaSf: 21400,
    baseLf: 1840,
    colorVar: 'var(--finish-1)',
  },
  {
    code: 'LVT-1',
    name: 'Luxury Vinyl Tile',
    spec: '5mm · 20 mil wear layer',
    areaSf: 9850,
    baseLf: 1120,
    colorVar: 'var(--finish-2)',
  },
  {
    code: 'PT-1',
    name: 'Porcelain Tile',
    spec: '12x24 rectified · Epoxy grout',
    areaSf: 4620,
    baseLf: 640,
    colorVar: 'var(--finish-3)',
  },
  {
    code: 'SV-1',
    name: 'Sheet Vinyl Flash Cove',
    spec: 'Heat-welded · 6" integral cove',
    areaSf: 3180,
    baseLf: 520,
    colorVar: 'var(--finish-4)',
  },
  {
    code: 'RF-1',
    name: 'Rubber Flooring',
    spec: '3/8" vulcanized · Stair treads',
    areaSf: 2110,
    baseLf: 310,
    colorVar: 'var(--finish-5)',
  },
  {
    code: 'EP-1',
    name: 'Epoxy Coating',
    spec: '2-part broadcast · Cove base',
    areaSf: 1400,
    baseLf: 170,
    colorVar: 'var(--finish-6)',
  },
];

export const TOTAL_TAKEOFF_SF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.areaSf, 0);
export const TOTAL_TAKEOFF_LF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.baseLf, 0);

export interface ServiceItem {
  index: string;
  iconName: 'Radar' | 'FileText' | 'Ruler' | 'Users' | 'Layers' | 'Calculator';
  title: string;
  description: string;
  footer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    iconName: 'Radar',
    title: 'Project sourcing',
    description:
      'We monitor regional plan rooms, public bids, and private TI invitations matching your territory and minimum SF threshold.',
    footer: 'DAILY PLAN-ROOM SWEEP',
  },
  {
    index: '02',
    iconName: 'FileText',
    title: 'Specifications',
    description:
      'Complete Division 09 spec extraction—manufacturers, dye lots, adhesive requirements, moisture limits, and addendum changes.',
    footer: 'CSI 09 65 00 – 09 68 00',
  },
  {
    index: '03',
    iconName: 'Ruler',
    title: 'Quantity takeoffs',
    description:
      'Room-by-room SF and LF measurements broken down by finish code, wall base, transitions, and stair nosing.',
    footer: 'SF + LF + TRANSITIONS',
  },
  {
    index: '04',
    iconName: 'Users',
    title: 'GC contacts',
    description:
      'Verified bidding general contractors with direct estimator emails, phone numbers, and bid-due timestamps.',
    footer: 'VERIFIED GC ESTIMATORS',
  },
  {
    index: '05',
    iconName: 'Layers',
    title: 'Project cutsheets',
    description:
      'One-page executive bid summary highlighting scope risks, prevailing wage flags, phasing, and alternates.',
    footer: '1-PAGE SCOPE BRIEF',
  },
  {
    index: '06',
    iconName: 'Calculator',
    title: 'Estimator assistance',
    description:
      'On-demand overflow capacity when bid calendars stack up—plugging directly into your existing estimating workflow.',
    footer: 'ON-DEMAND BENCH',
  },
];

export interface FinishChipItem {
  label: string;
  colorVar?: string;
}

export const SUPPORTED_FINISH_CHIPS: FinishChipItem[] = [
  { label: 'Carpet tile', colorVar: 'var(--finish-1)' },
  { label: 'LVT', colorVar: 'var(--finish-2)' },
  { label: 'Sheet vinyl & flash cove', colorVar: 'var(--finish-4)' },
  { label: 'Porcelain', colorVar: 'var(--finish-3)' },
  { label: 'Epoxy', colorVar: 'var(--finish-6)' },
  { label: 'Rubber', colorVar: 'var(--finish-5)' },
  { label: 'Hardwood' },
  { label: 'Terrazzo' },
  { label: 'Wall base & transitions' },
];

export const FORM_SCOPE_OPTIONS: string[] = [
  'CPT-1 Carpet Tile',
  'LVT-1 Luxury Vinyl',
  'PT-1 Porcelain Tile',
  'SV-1 Sheet Vinyl',
  'RF-1 Rubber',
  'EP-1 Epoxy',
  'Wall Base',
  'Moisture Prep',
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us what you bid',
    description:
      'Share your driving radius, Division 09 finish specialties, and minimum SF threshold—or upload a set of drawings you already have.',
  },
  {
    number: '02',
    title: 'We find your projects',
    description:
      'We sweep regional plan rooms daily, verify active bidding general contractors, and filter out out-of-scope or residential jobs.',
  },
  {
    number: '03',
    title: 'We prepare your package',
    description:
      'Our estimators extract Division 09 specs, color-code every floorplan zone, and tabulate room-by-room SF/LF quantities and addenda.',
  },
  {
    number: '04',
    title: 'You price and bid',
    description:
      'Your estimating team opens a clean, bid-ready package within 24–48 hours—ready to apply material pricing, labor, and margin.',
  },
];

export interface DeliverableCard {
  eyebrow: string;
  iconName: 'FileSpreadsheet' | 'Map' | 'Building2';
  title: string;
  description: string;
  format: string;
  badge: string;
}

export const DELIVERABLE_CARDS: DeliverableCard[] = [
  {
    eyebrow: '01 / SPECS',
    iconName: 'FileSpreadsheet',
    title: 'Division 09 Cutsheet',
    description:
      'Every finish code, manufacturer, pattern, backing, adhesive, and transition detail extracted into a single scannable spec summary.',
    format: 'FORMAT: PDF + XLSX',
    badge: 'SPEC SCHEDULE',
  },
  {
    eyebrow: '02 / TAKEOFFS',
    iconName: 'Map',
    title: 'Color-Coded Plans',
    description:
      'Marked-up architectural drawings with transparent finish zones, column grid callouts, and room-by-room SF/LF quantity schedules.',
    format: 'FORMAT: ANNOTATED PDF',
    badge: 'SHEET A-101+',
  },
  {
    eyebrow: '03 / BIDDERS',
    iconName: 'Building2',
    title: 'Verified GC List',
    description:
      'Direct estimator contacts for every general contractor bidding the job, complete with bid due dates and submission instructions.',
    format: 'FORMAT: CSV + CONTACT SHEET',
    badge: 'BID-DUE DATES',
  },
];

export interface ServiceHub {
  name: string;
  distance: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'end';
}

export const SERVICE_HUBS: ServiceHub[] = [
  { name: 'Tri-Valley', distance: '0 MI', x: 240, y: 210, labelX: 12, labelY: 4, textAnchor: 'start' },
  { name: 'San Francisco', distance: '34 MI', x: 168, y: 218, labelX: -12, labelY: 4, textAnchor: 'end' },
  { name: 'Oakland', distance: '24 MI', x: 195, y: 200, labelX: -10, labelY: -10, textAnchor: 'end' },
  { name: 'San Jose', distance: '38 MI', x: 226, y: 272, labelX: 10, labelY: 4, textAnchor: 'start' },
  { name: 'Sacramento', distance: '74 MI', x: 314, y: 118, labelX: 10, labelY: 4, textAnchor: 'start' },
  { name: 'Stockton', distance: '46 MI', x: 324, y: 196, labelX: 10, labelY: 4, textAnchor: 'start' },
  { name: 'Santa Rosa', distance: '68 MI', x: 154, y: 126, labelX: -10, labelY: -8, textAnchor: 'end' },
  { name: 'Monterey', distance: '92 MI', x: 206, y: 344, labelX: 10, labelY: 4, textAnchor: 'start' },
  { name: 'Fresno', distance: '142 MI', x: 422, y: 304, labelX: 10, labelY: 4, textAnchor: 'start' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast is turnaround on a commercial Division 09 takeoff?',
    answer:
      'Standard commercial projects under 50,000 SF are delivered within 24 to 48 hours. Larger multi-building campuses or urgent bid-week rush sets are scheduled to hit your internal pricing deadline.',
  },
  {
    question: 'What file formats do we receive in each package?',
    answer:
      'Every package includes color-coded floorplan PDFs, a Division 09 finish schedule & cutsheet in Excel/CSV and PDF, and a verified GC bidder contact sheet ready for your CRM or bid log.',
  },
  {
    question: "Can you source local projects if we don't have plans yet?",
    answer:
      'Yes. Select "Find projects for me" below with your target territory and finish scope. We monitor regional plan rooms, filter out residential or out-of-scope work, and send you qualified commercial bids.',
  },
  {
    question: 'How do you handle addenda or last-minute spec revisions?',
    answer:
      'We log all issued addenda against the original Division 09 finish schedule and update affected SF/LF quantities so your final bid reflects the latest architectural revision.',
  },
];
