import siteDataJson from './data.json';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TakeoffZoneItem {
  code: string;
  name: string;
  spec: string;
  areaSf: number;
  baseLf: number;
  colorVar: string;
}

export interface ServiceItem {
  index: string;
  iconName: 'Radar' | 'FileText' | 'Ruler' | 'Users' | 'Layers' | 'Calculator';
  image: string;
  accentBg: string;
  title: string;
  description: string;
  footer: string;
}

export interface FinishChipItem {
  label: string;
  code: string;
  csiCode: string;
  description: string;
  image: string;
  colorVar?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DeliverableCard {
  eyebrow: string;
  iconName: 'FileSpreadsheet' | 'Map' | 'Building2';
  title: string;
  description: string;
  format: string;
  badge: string;
}

export interface ServiceHub {
  name: string;
  distance: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'end';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
  scopeTag: string;
  projectMetric: string;
  colorVar: string;
  initials: string;
}

export interface CommercialProjectItem {
  id: string;
  title: string;
  city: string;
  hub: string;
  sector: string;
  estimatedSf: number;
  bidDue: string;
  gcCount: number;
  finishes: string[];
  status: string;
}

export const SITE_DATA = siteDataJson;

export const TAKEOFF_ZONES = siteDataJson.takeoffSheet.zones as TakeoffZoneItem[];
export const TOTAL_TAKEOFF_SF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.areaSf, 0);
export const TOTAL_TAKEOFF_LF = TAKEOFF_ZONES.reduce((sum, z) => sum + z.baseLf, 0);

export const SERVICES = siteDataJson.servicesSection.services as ServiceItem[];
export const SUPPORTED_FINISH_CHIPS = siteDataJson.servicesSection
  .supportedFinishes as FinishChipItem[];
export const FORM_SCOPE_OPTIONS = siteDataJson.quoteForm.scopeOptions as string[];
export const PROCESS_STEPS = siteDataJson.processSection.steps as ProcessStep[];
export const DELIVERABLE_CARDS = siteDataJson.deliverablesSection.cards as DeliverableCard[];
export const SERVICE_HUBS = siteDataJson.serviceAreaSection.hubs as ServiceHub[];
export const FAQ_ITEMS = siteDataJson.faqSection.items as FaqItem[];
export const SAMPLE_PROJECTS = siteDataJson.projectSearchPage
  .projects as CommercialProjectItem[];
