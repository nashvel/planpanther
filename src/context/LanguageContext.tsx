import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import enData from '../data/data.json';

export type LanguageCode = 'en' | 'es';
export type SiteDataSchema = typeof enData;

interface UiLabels {
  backHome: string;
  browseActiveProjects: string;
  openIntakeSheet: string;
  filterProjects: string;
  finishCodeLabel: string;
  allLabel: string;
  showingLabel: string;
  ofLabel: string;
  projectsLabel: string;
  inLabel: string;
  matchingLabel: string;
  duePrefix: string;
  biddingGcsSuffix: string;
  estimatedArea: string;
  requestTakeoffPackage: string;
  noMatchingTitle: string;
  noMatchingEyebrow: string;
  noMatchingBody: string;
  resetFilters: string;
  findProjectsForMe: string;
  reset: string;
  allZonesActive: string;
  finishScheduleHeader: string;
  takeoffTotalsNet: string;
  browseBids: string;
  tryItNow: string;
  viewPricing: string;
  fullName: string;
  company: string;
  workEmail: string;
  phone: string;
  selectedProjectRef: string;
  attachedPrefix: string;
  errNameCompany: string;
  errEmail: string;
  errPhone: string;
  errScope: string;
}

const UI_LABELS: Record<LanguageCode, UiLabels> = {
  en: {
    backHome: 'Back to home',
    browseActiveProjects: 'Browse Active Projects',
    openIntakeSheet: 'Open Project Intake Sheet',
    filterProjects: 'Filter Projects',
    finishCodeLabel: 'FINISH CODE:',
    allLabel: 'ALL',
    showingLabel: 'SHOWING',
    ofLabel: 'OF',
    projectsLabel: 'PROJECTS',
    inLabel: 'IN',
    matchingLabel: 'MATCHING',
    duePrefix: 'Due',
    biddingGcsSuffix: 'bidding GCs',
    estimatedArea: 'ESTIMATED AREA',
    requestTakeoffPackage: 'Request Takeoff Package',
    noMatchingEyebrow: 'NO MATCHING SAMPLE BIDS',
    noMatchingTitle: 'NEED US TO SOURCE THIS TERRITORY?',
    noMatchingBody:
      'No sample projects matched your current filters. Reset the search or tell our estimating desk your exact radius and finish scope. We sweep plan rooms daily.',
    resetFilters: 'Reset filters',
    findProjectsForMe: 'Find projects for me',
    reset: 'Reset',
    allZonesActive: 'All rooms shown',
    finishScheduleHeader: 'Measured areas',
    takeoffTotalsNet: 'Total Floor Area',
    browseBids: 'Browse bids',
    tryItNow: 'Try it now',
    viewPricing: 'View pricing',
    fullName: 'Full name',
    company: 'Company',
    workEmail: 'Work email',
    phone: 'Phone',
    selectedProjectRef: 'SELECTED PROJECT REFERENCE',
    attachedPrefix: 'Attached:',
    errNameCompany: 'Please enter your full name and company.',
    errEmail: 'Please enter a valid work email address.',
    errPhone: 'Please enter a valid 10-digit phone number.',
    errScope: 'Please select at least one finish scope.',
  },
  es: {
    backHome: 'Volver al inicio',
    browseActiveProjects: 'Explorar Proyectos Activos',
    openIntakeSheet: 'Abrir Hoja de Ingreso',
    filterProjects: 'Filtrar Proyectos',
    finishCodeLabel: 'CÓDIGO DE ACABADO:',
    allLabel: 'TODOS',
    showingLabel: 'MOSTRANDO',
    ofLabel: 'DE',
    projectsLabel: 'PROYECTOS',
    inLabel: 'EN',
    matchingLabel: 'COINCIDIENDO CON',
    duePrefix: 'Vence',
    biddingGcsSuffix: 'GCs licitando',
    estimatedArea: 'ÁREA ESTIMADA',
    requestTakeoffPackage: 'Solicitar Paquete',
    noMatchingEyebrow: 'SIN LICITACIONES DE MUESTRA COINCIDENTES',
    noMatchingTitle: '¿NECESITAS QUE BUSQUEMOS EN ESTE TERRITORIO?',
    noMatchingBody:
      'Ningún proyecto de muestra coincide con tus filtros actuales. Restablece la búsqueda o indícanos tu radio y acabados exactos: revisamos salas de planos a diario.',
    resetFilters: 'Restablecer filtros',
    findProjectsForMe: 'Buscar proyectos para mí',
    reset: 'Reiniciar',
    allZonesActive: 'Todos los espacios',
    finishScheduleHeader: 'Áreas medidas',
    takeoffTotalsNet: 'Área Total de Piso',
    browseBids: 'Ver licitaciones',
    tryItNow: 'Pruébalo ahora',
    viewPricing: 'Ver precios',
    fullName: 'Nombre completo',
    company: 'Empresa',
    workEmail: 'Correo laboral',
    phone: 'Teléfono',
    selectedProjectRef: 'PROYECTO SELECCIONADO DE REFERENCIA',
    attachedPrefix: 'Adjunto:',
    errNameCompany: 'Por favor ingresa tu nombre completo y empresa.',
    errEmail: 'Por favor ingresa un correo laboral válido.',
    errPhone: 'Por favor ingresa un número de teléfono válido de 10 dígitos.',
    errScope: 'Por favor selecciona al menos un alcance de acabado.',
  },
};

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  data: SiteDataSchema;
  ui: UiLabels;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'planpanther_lang';

function readLangFromUrl(): LanguageCode | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
  if (param === 'es') return 'es';
  if (param === 'en') return 'en';
  return null;
}

function syncLangToUrl(lang: LanguageCode) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (url.searchParams.get('lang') === lang) return;
  url.searchParams.set('lang', lang);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    const fromUrl = readLangFromUrl();
    if (fromUrl) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'es' ? 'es' : 'en';
  });
  const [esBundle, setEsBundle] = useState<SiteDataSchema | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
    syncLangToUrl(lang);
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = readLangFromUrl();
      if (fromUrl) setLangState(fromUrl);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (lang !== 'es' || esBundle) return;
    let cancelled = false;
    import('../data/data.es.json').then((mod) => {
      if (!cancelled) {
        setEsBundle(mod.default as SiteDataSchema);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lang, esBundle]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      data: lang === 'es' && esBundle ? esBundle : enData,
      ui: UI_LABELS[lang],
    }),
    [lang, esBundle]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
