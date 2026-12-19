export interface TakeoffRoom {
  id: string;
  code: string;
  name: string;
  finishLabel: string;
  areaSf: number;
  baseLf: number;
  colorVar: string;
  x: number;
  y: number;
  width: number;
  height: number;
  roomName: string;
}

export const TAKEOFF_ROOMS: TakeoffRoom[] = [
  {
    id: 'cpt-1',
    code: 'CPT-1',
    name: 'Carpet tile',
    finishLabel: 'CPT-1 Carpet tile',
    areaSf: 14250,
    baseLf: 1380,
    colorVar: 'var(--finish-1)',
    x: 24,
    y: 24,
    width: 248,
    height: 118,
    roomName: 'Open Office',
  },
  {
    id: 'lvt-1',
    code: 'LVT-1',
    name: 'Luxury vinyl tile',
    finishLabel: 'LVT-1 Luxury vinyl tile',
    areaSf: 8640,
    baseLf: 1120,
    colorVar: 'var(--finish-2)',
    x: 24,
    y: 142,
    width: 472,
    height: 46,
    roomName: 'Main Corridor',
  },
  {
    id: 'pt-1',
    code: 'PT-1',
    name: 'Porcelain tile',
    finishLabel: 'PT-1 Porcelain tile',
    areaSf: 6180,
    baseLf: 540,
    colorVar: 'var(--finish-3)',
    x: 24,
    y: 188,
    width: 192,
    height: 128,
    roomName: 'Main Lobby',
  },
  {
    id: 'sv-1',
    code: 'SV-1',
    name: 'Sheet vinyl, flash cove',
    finishLabel: 'SV-1 Sheet vinyl, flash cove',
    areaSf: 5420,
    baseLf: 690,
    colorVar: 'var(--finish-4)',
    x: 272,
    y: 24,
    width: 224,
    height: 118,
    roomName: 'Exam & Lab Wing',
  },
  {
    id: 'rf-1',
    code: 'RF-1',
    name: 'Rubber flooring & treads',
    finishLabel: 'RF-1 Rubber flooring & treads',
    areaSf: 3180,
    baseLf: 410,
    colorVar: 'var(--finish-5)',
    x: 216,
    y: 188,
    width: 128,
    height: 128,
    roomName: 'Stair & Core',
  },
  {
    id: 'ep-1',
    code: 'EP-1',
    name: 'Epoxy',
    finishLabel: 'EP-1 Epoxy',
    areaSf: 4890,
    baseLf: 460,
    colorVar: 'var(--finish-6)',
    x: 344,
    y: 188,
    width: 152,
    height: 128,
    roomName: 'Service & BOH',
  },
];

export const TOTAL_TAKEOFF_SF = TAKEOFF_ROOMS.reduce((sum, r) => sum + r.areaSf, 0);
export const TOTAL_TAKEOFF_LF = TAKEOFF_ROOMS.reduce((sum, r) => sum + r.baseLf, 0);

export interface ServiceItem {
  index: string;
  iconName: 'Search' | 'FileText' | 'Ruler' | 'Users' | 'ClipboardList' | 'LifeBuoy';
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    iconName: 'Search',
    title: 'Project sourcing',
    description:
      'Daily monitoring of public and private commercial invitations matching your exact trade scope and mile radius.',
  },
  {
    index: '02',
    iconName: 'FileText',
    title: 'Specifications',
    description:
      'Division 09 specs distilled into finish codes, basis-of-design manufacturers, moisture limits, and addenda flags.',
  },
  {
    index: '03',
    iconName: 'Ruler',
    title: 'Quantity takeoffs',
    description:
      'Color-coded digital plans with room-by-room net SF, perimeter base LF, transitions, and stair treads.',
  },
  {
    index: '04',
    iconName: 'Users',
    title: 'GC contacts',
    description:
      'Verified general contractor plan holders with lead estimator names, direct phone lines, and bid desk emails.',
  },
  {
    index: '05',
    iconName: 'ClipboardList',
    title: 'Project cutsheets',
    description:
      'One clean summary package delivered straight to your inbox so your team can qualify and price in minutes.',
  },
  {
    index: '06',
    iconName: 'LifeBuoy',
    title: 'Estimator assistance',
    description:
      'On-demand overflow takeoffs when bid calendars spike—no hiring overhead, software ramp, or missed deadlines.',
  },
];

export const FLOOR_FINISH_CHIPS: string[] = [
  'Carpet tile',
  'Broadloom carpet',
  'Luxury vinyl tile (LVT)',
  'Sheet vinyl & flash cove',
  'Porcelain & ceramic tile',
  'Epoxy & resinous',
  'Rubber flooring & treads',
  'Hardwood & athletic',
  'Terrazzo',
  'Wall base & transitions',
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
      'Share your Division 09 flooring specialties, target project size, and preferred geographic bid territory.',
  },
  {
    number: '02',
    title: 'We find your projects',
    description:
      'We screen active commercial solicitations daily and verify real flooring scope before you spend a minute.',
  },
  {
    number: '03',
    title: 'We prepare your package',
    description:
      'Our estimators extract specs, complete color-coded takeoffs, and confirm active GC bidder lists.',
  },
  {
    number: '04',
    title: 'You price and bid',
    description:
      'Plug verified SF/LF quantities into your labor and material rates and submit competitive commercial bids.',
  },
];

export interface DeliverableCard {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
}

export const DELIVERABLE_CARDS: DeliverableCard[] = [
  {
    eyebrow: '01 / Specs',
    title: 'Division 09 Cutsheet',
    description:
      'Every flooring finish code, manufacturer, substrate/RH requirement, attic stock note, and addendum distilled onto one scannable sheet.',
    meta: 'PDF Summary · Addenda Checked',
  },
  {
    eyebrow: '02 / Takeoffs',
    title: 'Color-Coded Plans',
    description:
      'Calibrated architectural sheets with each room shaded by finish code, net square footage, linear base perimeter, and stair/transition counts.',
    meta: 'Markup PDF · SF & LF Totals',
  },
  {
    eyebrow: '03 / Bidders',
    title: 'Verified GC List',
    description:
      'Confirmed general contractor plan holders bidding the project—complete with lead estimator names, direct phone lines, and bid desk emails.',
    meta: 'XLSX / CSV · Direct Outreach Verified',
  },
];

export interface ServiceHub {
  name: string;
  x: number;
  y: number;
  ring: 1 | 2 | 3;
}

export const SERVICE_HUBS: ServiceHub[] = [
  { name: 'Tri-Valley', x: 220, y: 185, ring: 1 },
  { name: 'San Francisco', x: 148, y: 182, ring: 1 },
  { name: 'Oakland', x: 174, y: 174, ring: 1 },
  { name: 'San Jose', x: 196, y: 238, ring: 1 },
  { name: 'Sacramento', x: 286, y: 112, ring: 2 },
  { name: 'Stockton', x: 294, y: 176, ring: 2 },
  { name: 'Santa Rosa', x: 132, y: 114, ring: 2 },
  { name: 'Monterey', x: 184, y: 298, ring: 3 },
  { name: 'Fresno', x: 342, y: 266, ring: 3 },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which commercial flooring finishes do you measure?',
    answer:
      'We cover the full Division 09 flooring scope: modular carpet tile, broadloom, commercial LVT/LVP, homogeneous and heterogeneous sheet vinyl with flash coving, epoxy and resinous flooring, terrazzo, hardwood, porcelain and ceramic tile, rubber flooring, stair treads, wall base, and metal transition strips.',
  },
  {
    question: 'What is included in every project package?',
    answer:
      'Every package arrives in your inbox ready to price: a Division 09 Specification Cutsheet (manufacturers, product codes, substrate/moisture limits, addenda), color-coded PDF takeoff plans with room-by-room SF and LF markups, and a verified General Contractor bidder list with estimator contact info.',
  },
  {
    question: 'What is your typical turnaround time?',
    answer:
      'Standard commercial takeoffs are delivered within 24 to 48 business hours depending on square footage and sheet count. For overflow bids with tight deadlines, include your bid date when submitting plans so we schedule delivery ahead of your pricing review.',
  },
  {
    question: 'Can you support our in-house estimating team during peak bid weeks?',
    answer:
      'Yes. Many clients already have senior estimators who get bottlenecked when multiple large commercial bids land in the same week. Forward us the invite or drawing set—we handle spec review and digital takeoffs so your team focuses on pricing and GC relationships.',
  },
];
