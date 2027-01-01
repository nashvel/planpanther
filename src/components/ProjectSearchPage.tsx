import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRightIcon,
  BookmarkIcon,
  CalendarIcon,
  CheckCircleIcon,
  CloseIcon,
  FilterIcon,
  GridIcon,
  TableIcon,
  UsersIcon,
} from './Icons';
import {
  DueWindowCategoryIcon,
  ProjectTypeCategoryIcon,
  RegionCategoryIcon,
  ScopeCategoryIcon,
  SectorCategoryIcon,
  SidebarCollapseIcon,
  SidebarExpandIcon,
  SizeTierCategoryIcon,
  WageCategoryIcon,
  type MarketSectorKey,
} from './StoreCategoryIcons';
import {
  STORE_SCOPE_META,
  StorePackageCard,
  type StorePricingView,
} from './StorePackageCard';
import { StoreBidTable } from './StoreBidTable';
import { StoreHomeView, type StoreGeneralTab } from './StoreHomeView';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarksContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import { LAUNCH_FLAGS } from '../config/brand';
import type {
  CashTier,
  CoatingScopeCode,
  CommercialProjectItem,
  WageType,
} from '../data/planpantherData';

interface ProjectSearchPageProps {
  query: string;
  location: string;
  scope?: string;
  tab?: string;
  onQueryChange?: (value: string) => void;
  onSearch: (query: string, location: string) => void;
  onBackHome: () => void;
  onRequestProject: (projectTitle?: string, mode?: 'sourcing' | 'project') => void;
  onOpenProject?: (code: string) => void;
  onSaveSearch?: () => void;
  onViewPricing?: () => void;
  onSignIn?: () => void;
  footer?: ReactNode;
}

const SCOPE_CODES: CoatingScopeCode[] = ['EPX', 'UC', 'PC', 'SC'];
const WAGE_OPTIONS: WageType[] = ['Private', 'Prevailing wage', 'Davis-Bacon', 'Union'];
const SIZE_TIERS: Array<'free' | CashTier> = ['free', 'Small', 'Medium', 'Large'];
const MARKET_SECTORS: Array<{ key: MarketSectorKey; en: string; es: string }> = [
  { key: 'cold-storage', en: 'Cold Storage & Industrial', es: 'Cuartos Fríos / Industrial' },
  { key: 'food-beverage', en: 'Food & Beverage', es: 'Alimentos y Bebidas' },
  { key: 'healthcare-biotech', en: 'Healthcare & Biotech', es: 'Salud y Biotecnología' },
  { key: 'auto-aviation', en: 'Automotive & Aviation', es: 'Automotriz y Aviación' },
  { key: 'education-civic', en: 'Education & Civic', es: 'Educación y Cívico' },
];

type RegionFilter = 'all' | 'NorCal' | 'Central Valley' | 'SoCal';
type DueWindowFilter = 'any' | '7' | '14' | '30';
type SortBy = 'recommended' | 'due' | 'newest' | 'price';
type ViewMode = 'grid' | 'table';

function scopesFromParam(scope?: string): CoatingScopeCode[] {
  return SCOPE_CODES.includes(scope as CoatingScopeCode)
    ? [scope as CoatingScopeCode]
    : [];
}

function isProjectUnavailable(project: CommercialProjectItem): boolean {
  return !project.processed && project.daysUntilDue <= 2;
}

function projectMatchesSector(project: CommercialProjectItem, key: MarketSectorKey): boolean {
  const s = project.sector.toLowerCase();
  if (key === 'cold-storage') {
    return (
      s.includes('cold') ||
      s.includes('cuartos') ||
      s.includes('industrial') ||
      s.includes('agri') ||
      s.includes('logistics') ||
      s.includes('distribu')
    );
  }
  if (key === 'food-beverage') {
    return s.includes('food') || s.includes('alimentos') || s.includes('beverage') || s.includes('bebidas');
  }
  if (key === 'healthcare-biotech') {
    return s.includes('health') || s.includes('salud') || s.includes('lab') || s.includes('biotech') || s.includes('bio') || s.includes('cleanroom');
  }
  if (key === 'auto-aviation') {
    return s.includes('auto') || s.includes('fleet') || s.includes('aviation') || s.includes('aviación') || s.includes('hangar');
  }
  return s.includes('edu') || s.includes('civic') || s.includes('school') || s.includes('public');
}

function matchesGeneralTab(
  project: CommercialProjectItem,
  tab: StoreGeneralTab,
  bookmarkedIds: string[]
): boolean {
  if (tab === 'all' || tab === 'home' || tab === 'services') return true;
  if (tab === 'saved') return bookmarkedIds.includes(project.id);
  if (tab === 'free') return Boolean(project.isFree);
  if (tab === 'ready') return project.processed;
  if (tab === 'queue') return !project.processed;
  if (tab === 'prevailing') return project.wageType !== 'Private';
  if (tab === 'private') return project.wageType === 'Private';
  return true;
}

export function ProjectSearchPage({
  query,
  location,
  scope,
  tab,
  onQueryChange,
  onSearch,
  onBackHome,
  onRequestProject,
  onOpenProject,
  onSaveSearch,
  onViewPricing,
  footer,
}: ProjectSearchPageProps) {
  const { lang, data, ui } = useLanguage();
  const { bookmarkedIds, clearBookmarks } = useBookmarks();
  const isEs = lang === 'es';
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];

  const [activeTab, setActiveTab] = useState<StoreGeneralTab>(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTab = params.get('tab');
    if (
      paramTab === 'all' ||
      paramTab === 'saved' ||
      paramTab === 'free' ||
      paramTab === 'ready' ||
      paramTab === 'queue' ||
      paramTab === 'prevailing' ||
      paramTab === 'private' ||
      paramTab === 'services'
    ) {
      return paramTab;
    }
    if (query.trim() || location.trim() || scopesFromParam(scope).length > 0) {
      return 'all';
    }
    return 'home';
  });

  const [keyword, setKeyword] = useState(query);
  const [locationInput, setLocationInput] = useState(location);
  const [radiusMiles, setRadiusMiles] = useState<number>(
    LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles
  );
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('all');
  const [selectedScopes, setSelectedScopes] = useState<CoatingScopeCode[]>(() =>
    scopesFromParam(scope)
  );
  const [selectedSectors, setSelectedSectors] = useState<MarketSectorKey[]>([]);
  const [selectedTiers, setSelectedTiers] = useState<Array<'free' | CashTier>>([]);
  const [dueWindow, setDueWindow] = useState<DueWindowFilter>('any');
  const [hideUnavailable, setHideUnavailable] = useState(false);
  const [selectedWages, setSelectedWages] = useState<WageType[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minGcs, setMinGcs] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortBy>('recommended');
  const [pricingView, setPricingView] = useState<StorePricingView>('cash');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeDrawerRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useBodyScrollLock(mobileFiltersOpen);

  useEffect(() => {
    if (
      tab === 'home' ||
      tab === 'all' ||
      tab === 'saved' ||
      tab === 'free' ||
      tab === 'ready' ||
      tab === 'queue' ||
      tab === 'prevailing' ||
      tab === 'private' ||
      tab === 'services'
    ) {
      setActiveTab(tab);
    }
  }, [tab]);

  useEffect(() => {
    setKeyword(query);
    if (query.trim() && (activeTab === 'home' || activeTab === 'services')) {
      setActiveTab('all');
    }
  }, [query, activeTab]);

  useEffect(() => {
    const nextScopes = scopesFromParam(scope);
    setSelectedScopes(nextScopes);
    if (nextScopes.length > 0 && (activeTab === 'home' || activeTab === 'services')) {
      setActiveTab('all');
    }
  }, [scope, activeTab]);

  useEffect(() => {
    if (!mobileFiltersOpen) {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const timer = window.setTimeout(() => closeDrawerRef.current?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileFiltersOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileFiltersOpen]);

  const projectTypes = useMemo(
    () => Array.from(new Set(projects.map((p) => p.projectType))),
    [projects]
  );

  // Scope sidebar live counts cleanly to the active general tab
  const tabPool = useMemo(
    () => projects.filter((p) => matchesGeneralTab(p, activeTab, bookmarkedIds)),
    [projects, activeTab, bookmarkedIds]
  );

  const counts = useMemo(
    () => ({
      pool: tabPool.length,
      NorCal: tabPool.filter((p) => p.region === 'NorCal').length,
      'Central Valley': tabPool.filter((p) => p.region === 'Central Valley').length,
      SoCal: tabPool.filter((p) => p.region === 'SoCal').length,
      scopes: Object.fromEntries(
        SCOPE_CODES.map((code) => [
          code,
          tabPool.filter((p) => p.finishes.includes(code)).length,
        ])
      ) as Record<CoatingScopeCode, number>,
      sectors: Object.fromEntries(
        MARKET_SECTORS.map((s) => [
          s.key,
          tabPool.filter((p) => projectMatchesSector(p, s.key)).length,
        ])
      ) as Record<MarketSectorKey, number>,
      tiers: {
        free: tabPool.filter((p) => Boolean(p.isFree)).length,
        Small: tabPool.filter((p) => !p.isFree && p.cashTier === 'Small').length,
        Medium: tabPool.filter((p) => !p.isFree && p.cashTier === 'Medium').length,
        Large: tabPool.filter((p) => !p.isFree && p.cashTier === 'Large').length,
      },
      due: {
        any: tabPool.length,
        '7': tabPool.filter((p) => p.daysUntilDue <= 7).length,
        '14': tabPool.filter((p) => p.daysUntilDue <= 14).length,
        '30': tabPool.filter((p) => p.daysUntilDue <= 30).length,
      },
      wages: Object.fromEntries(
        WAGE_OPTIONS.map((w) => [w, tabPool.filter((p) => p.wageType === w).length])
      ) as Record<WageType, number>,
      types: Object.fromEntries(
        projectTypes.map((t) => [t, tabPool.filter((p) => p.projectType === t).length])
      ) as Record<string, number>,
    }),
    [tabPool, projectTypes]
  );

  const toggleItem = <T,>(list: T[], value: T, setter: (next: T[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const filteredProjects = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const loc = locationInput.trim().toLowerCase();

    const list = tabPool.filter((project) => {
      const unavailable = isProjectUnavailable(project);

      const matchesRegion =
        selectedRegion === 'all' || project.region === selectedRegion;

      const matchesLocation =
        !loc ||
        project.region.toLowerCase().includes(loc) ||
        project.city.toLowerCase().includes(loc) ||
        project.county.toLowerCase().includes(loc) ||
        project.zip.toLowerCase().includes(loc);

      const matchesScope =
        selectedScopes.length === 0 ||
        selectedScopes.some((s) => project.finishes.includes(s));

      const matchesSector =
        selectedSectors.length === 0 ||
        selectedSectors.some((sec) => projectMatchesSector(project, sec));

      const matchesTier =
        selectedTiers.length === 0 ||
        selectedTiers.some((tier) =>
          tier === 'free' ? Boolean(project.isFree) : !project.isFree && project.cashTier === tier
        );

      const matchesDue =
        dueWindow === 'any' || project.daysUntilDue <= Number(dueWindow);

      const matchesUnavailable = !hideUnavailable || !unavailable;

      const matchesWage =
        selectedWages.length === 0 || selectedWages.includes(project.wageType);

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(project.projectType);

      const matchesGcs = project.gcCount >= minGcs;

      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.city.toLowerCase().includes(q) ||
        project.county.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        project.id.toLowerCase().includes(q) ||
        project.wageType.toLowerCase().includes(q) ||
        project.finishes.some((f) => f.toLowerCase().includes(q));

      return (
        matchesRegion &&
        matchesLocation &&
        matchesScope &&
        matchesSector &&
        matchesTier &&
        matchesDue &&
        matchesUnavailable &&
        matchesWage &&
        matchesType &&
        matchesGcs &&
        matchesQuery
      );
    });

    return [...list].sort((a, b) => {
      const aUnavail = isProjectUnavailable(a) ? 1 : 0;
      const bUnavail = isProjectUnavailable(b) ? 1 : 0;
      if (aUnavail !== bUnavail) return aUnavail - bUnavail;

      if (sortBy === 'recommended') {
        const aFree = a.isFree ? 0 : 1;
        const bFree = b.isFree ? 0 : 1;
        if (aFree !== bFree) return aFree - bFree;
        const aReady = a.processed ? 0 : 1;
        const bReady = b.processed ? 0 : 1;
        if (aReady !== bReady) return aReady - bReady;
        return a.bidDueIso.localeCompare(b.bidDueIso);
      }
      if (sortBy === 'price') return a.cashPrice - b.cashPrice;
      if (sortBy === 'newest') return b.postedAtIso.localeCompare(a.postedAtIso);
      return a.bidDueIso.localeCompare(b.bidDueIso);
    });
  }, [
    tabPool,
    selectedRegion,
    keyword,
    locationInput,
    selectedScopes,
    selectedSectors,
    selectedTiers,
    dueWindow,
    hideUnavailable,
    selectedWages,
    selectedTypes,
    minGcs,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedRegion !== 'all' ? 1 : 0) +
    (locationInput.trim() ? 1 : 0) +
    selectedScopes.length +
    selectedSectors.length +
    selectedTiers.length +
    (dueWindow !== 'any' ? 1 : 0) +
    (hideUnavailable ? 1 : 0) +
    selectedWages.length +
    selectedTypes.length +
    (minGcs > 0 ? 1 : 0);

  const resetSpecificFilters = () => {
    setLocationInput('');
    setRadiusMiles(LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles);
    setSelectedRegion('all');
    setSelectedScopes([]);
    setSelectedSectors([]);
    setSelectedTiers([]);
    setDueWindow('any');
    setHideUnavailable(false);
    setSelectedWages([]);
    setSelectedTypes([]);
    setMinGcs(0);
  };

  const resetAllFilters = () => {
    setKeyword('');
    onQueryChange?.('');
    resetSpecificFilters();
    onSearch('', '');
  };

  const handleSelectGeneralTab = (tab: StoreGeneralTab) => {
    setActiveTab(tab);
    setSelectedWages([]);
    setSelectedTiers([]);
  };

  const handleSelectScopeFromHome = (code: CoatingScopeCode) => {
    resetSpecificFilters();
    setSelectedScopes([code]);
    setSidebarOpen(true);
    setActiveTab('all');
  };

  const minRadius = LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles;
  const maxRadius = 300;
  const radiusPercent = ((radiusMiles - minRadius) / (maxRadius - minRadius)) * 100;

  const isBrowseTab = activeTab !== 'home' && activeTab !== 'services';
  const showWageSidebarGroup =
    activeTab === 'all' || activeTab === 'saved' || activeTab === 'ready' || activeTab === 'queue';

  const generalTabs: Array<{ id: StoreGeneralTab; label: string }> = [
    { id: 'home', label: isEs ? 'Inicio' : 'Home' },
    { id: 'all', label: isEs ? 'Todas las obras' : 'All Bids' },
    {
      id: 'saved',
      label:
        bookmarkedIds.length > 0
          ? isEs
            ? `Guardados (${bookmarkedIds.length})`
            : `Saved (${bookmarkedIds.length})`
          : isEs
            ? 'Guardados'
            : 'Saved',
    },
    { id: 'free', label: isEs ? 'Gratis' : 'Free Bid' },
    { id: 'ready', label: isEs ? 'Listas ahora' : 'Ready Now' },
    { id: 'queue', label: isEs ? 'Entrega 48 h' : '48-Hr Queue' },
    { id: 'prevailing', label: isEs ? 'Salario prevaleciente' : 'Prevailing & Union' },
    { id: 'private', label: isEs ? 'Comercial privado' : 'Private Commercial' },
    { id: 'services', label: isEs ? 'Servicios' : 'Services' },
  ];

  const renderCategoryRail = (idPrefix: string) => (
    <div className="flex flex-col gap-5 text-[13.5px]">
      {/* Group 1: Coating Scope (V1 Trade Scope from Product Vision PDF) */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Alcances de recubrimiento' : 'Coating scope'}
        </div>
        <div className="flex flex-col gap-0.5">
          {SCOPE_CODES.map((code) => {
            const meta = STORE_SCOPE_META[code];
            const active = selectedScopes.includes(code);
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem(selectedScopes, code, setSelectedScopes)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <ScopeCategoryIcon
                    code={code}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{isEs ? meta.es : meta.en}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {counts.scopes[code]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 2: Market Sector (Product Vision PDF p.2) */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Sector de mercado' : 'Market sector'}
        </div>
        <div className="flex flex-col gap-0.5">
          {MARKET_SECTORS.map((sec) => {
            const active = selectedSectors.includes(sec.key);
            return (
              <button
                key={sec.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem(selectedSectors, sec.key, setSelectedSectors)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <SectorCategoryIcon
                    sector={sec.key}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{isEs ? sec.es : sec.en}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {counts.sectors[sec.key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 3: Project Type (Product Vision PDF p.2) */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Tipo de proyecto' : 'Project type'}
        </div>
        <div className="flex flex-col gap-0.5">
          {projectTypes.map((type) => {
            const active = selectedTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem(selectedTypes, type, setSelectedTypes)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <ProjectTypeCategoryIcon
                    type={type}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{type}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {counts.types[type]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 4: Package Size Tier (Product Vision PDF p.5: Small $150 / Medium $200 / Large $275) */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Tamaño del paquete' : 'Package size tier'}
        </div>
        <div className="flex flex-col gap-0.5">
          {SIZE_TIERS.map((tier) => {
            const active = selectedTiers.includes(tier);
            const label =
              tier === 'free'
                ? isEs
                  ? 'Muestra gratis ($0)'
                  : 'Free sample ($0)'
                : tier === 'Small'
                  ? isEs
                    ? 'Pequeño · $150'
                    : 'Small · $150'
                  : tier === 'Medium'
                    ? isEs
                      ? 'Mediano · $200'
                      : 'Medium · $200'
                    : isEs
                      ? 'Grande · $275'
                      : 'Large · $275';
            return (
              <button
                key={tier}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem(selectedTiers, tier, setSelectedTiers)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <SizeTierCategoryIcon
                    tier={tier}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {counts.tiers[tier]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 5: California Region */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Región CA' : 'California region'}
        </div>
        <div className="flex flex-col gap-0.5">
          {(
            [
              { id: 'all', label: isEs ? 'Todo California' : 'All California', count: counts.pool },
              { id: 'NorCal', label: 'NorCal', count: counts.NorCal },
              {
                id: 'Central Valley',
                label: isEs ? 'Valle Central' : 'Central Valley',
                count: counts['Central Valley'],
              },
              { id: 'SoCal', label: 'SoCal', count: counts.SoCal },
            ] as const
          ).map((item) => {
            const active = selectedRegion === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedRegion(item.id)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <RegionCategoryIcon
                    region={item.id}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 6: Due Date Window (Product Vision PDF p.2) */}
      <div>
        <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
          {isEs ? 'Fecha de cierre' : 'Bid due window'}
        </div>
        <div className="flex flex-col gap-0.5">
          {(
            [
              { id: 'any', label: isEs ? 'Cualquier fecha' : 'Any due date', count: counts.due.any },
              { id: '7', label: isEs ? 'Próximos 7 días' : 'Next 7 days', count: counts.due['7'] },
              { id: '14', label: isEs ? 'Próximos 14 días' : 'Next 14 days', count: counts.due['14'] },
              { id: '30', label: isEs ? 'Próximos 30 días' : 'Next 30 days', count: counts.due['30'] },
            ] as const
          ).map((item) => {
            const active = dueWindow === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDueWindow(item.id)}
                className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <DueWindowCategoryIcon
                    windowKey={item.id}
                    className={`size-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 7: Wage Type (shown on broad tabs where wage isn't already filtered by top tab) */}
      {showWageSidebarGroup && (
        <div>
          <div className="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/85">
            {isEs ? 'Tipo de salario' : 'Wage type'}
          </div>
          <div className="flex flex-col gap-0.5">
            {WAGE_OPTIONS.map((wage) => {
              const active = selectedWages.includes(wage);
              return (
                <button
                  key={wage}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(selectedWages, wage, setSelectedWages)}
                  className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-muted font-medium text-foreground'
                      : 'text-foreground/85 hover:bg-muted/60 hover:text-foreground'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <WageCategoryIcon
                      wage={wage}
                      className={`size-4 shrink-0 ${
                        active ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    />
                    <span className="truncate">{wage}</span>
                  </span>
                  <span className="text-[12px] text-muted-foreground/85 tabular-nums">
                    {counts.wages[wage]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Group 8: ZIP Radius (75+ mi rule) + Confirmed GCs */}
      <div className="border-t border-border/75 pt-4 px-2 flex flex-col gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-zip`}
            className="block text-[11.5px] font-medium text-muted-foreground mb-1.5"
          >
            {isEs ? 'ZIP / Ciudad + Radio (≥75 mi)' : 'ZIP / City + Radius (≥75 mi)'}
          </label>
          <input
            id={`${idPrefix}-zip`}
            type="search"
            autoComplete="postal-code"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder={isEs ? 'Ej. 95814' : 'e.g. 95814'}
            className="h-9 w-full rounded-lg border border-border bg-card px-2.5 text-base lg:text-[12.5px] text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
            <span>{isEs ? 'Radio' : 'Radius'}</span>
            <span className="font-mono font-semibold text-primary tabular-nums">
              {radiusMiles} mi
            </span>
          </div>
          <input
            aria-label={isEs ? 'Radio de búsqueda en millas' : 'Search radius in miles'}
            type="range"
            min={minRadius}
            max={maxRadius}
            step={5}
            value={radiusMiles}
            aria-valuetext={`${radiusMiles} miles`}
            onChange={(e) => setRadiusMiles(Math.max(minRadius, Number(e.target.value)))}
            style={{
              background: `linear-gradient(to right, var(--primary) ${radiusPercent}%, var(--border) ${radiusPercent}%)`,
            }}
            className="plan-range mt-1 w-full cursor-pointer"
          />
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground mb-1.5">
            <UsersIcon className="size-3" aria-hidden="true" />
            <span>{isEs ? 'GCs confirmados' : 'Confirmed GCs'}</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {[0, 3, 5, 7].map((count) => {
              const active = minGcs === count;
              return (
                <button
                  key={count}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMinGcs(count)}
                  className={`h-7 min-w-9 rounded-md px-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-foreground text-background'
                      : 'border border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {count === 0 ? (isEs ? 'Todos' : 'Any') : `${count}+`}
                </button>
              );
            })}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-[12px] text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={hideUnavailable}
            onChange={(e) => setHideUnavailable(e.target.checked)}
            className="size-3.5 rounded border-border accent-[#0071B6] cursor-pointer"
          />
          <span>{isEs ? 'Ocultar ≤ 2 días' : 'Hide unavailable (≤ 2d)'}</span>
        </label>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetSpecificFilters}
            className="text-left text-[12px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {isEs ? 'Limpiar categorías' : 'Reset categories'}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-background flex flex-col min-h-[85vh] lg:min-h-0 lg:h-full">
      {/* 21st.dev-Style Slim Top Sub-Navigation Bar (General High-Level Tabs) */}
      <div className="shrink-0 border-b border-border/80 bg-background/95">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-7">
          {/* Left: Workspace Pill + General Store Tabs */}
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectGeneralTab('home')}
              className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-[13px] font-semibold text-foreground hover:border-foreground/25 transition-colors cursor-pointer shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-5 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground"
              >
                CA
              </span>
              <span className="hidden sm:inline">
                {isEs ? 'Tienda CA' : 'California Store'}
              </span>
              <span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
                {projects.length}
              </span>
            </button>

            <span className="hidden md:block h-4 w-px bg-border mx-1 shrink-0" aria-hidden="true" />

            <div
              className="no-scrollbar flex items-center gap-1 overflow-x-auto"
              role="tablist"
              aria-label={isEs ? 'Secciones generales de tienda' : 'General store tabs'}
            >
              {generalTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectGeneralTab(tab.id)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-muted font-semibold text-foreground'
                        : 'font-medium text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.id === 'saved' && (
                      <BookmarkIcon
                        filled={bookmarkedIds.length > 0}
                        className={`size-3.5 ${bookmarkedIds.length > 0 ? 'text-primary' : 'text-muted-foreground'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Controls: Pricing View always available; Filter/Sort/Grid-Table on browse tabs */}
          <div className="flex items-center gap-2 shrink-0">
            {activeTab !== 'services' && (
              <button
                type="button"
                aria-pressed={pricingView === 'subscriber'}
                onClick={() =>
                  setPricingView((prev) => (prev === 'cash' ? 'subscriber' : 'cash'))
                }
                className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  pricingView === 'subscriber'
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-border bg-card text-foreground hover:border-foreground/25'
                }`}
              >
                <span>
                  {pricingView === 'subscriber'
                    ? isEs
                      ? '1 crédito'
                      : '1 credit'
                    : isEs
                      ? 'Efectivo $150+'
                      : 'Cash $150+'}
                </span>
              </button>
            )}

            {isBrowseTab && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      setMobileFiltersOpen(true);
                    } else {
                      setSidebarOpen((prev) => !prev);
                    }
                  }}
                  aria-expanded={sidebarOpen}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    !sidebarOpen
                      ? 'border-foreground/30 bg-foreground text-background hover:opacity-90'
                      : 'border-border bg-card text-foreground hover:border-foreground/25'
                  }`}
                >
                  <FilterIcon
                    className={`size-3.5 ${!sidebarOpen ? 'text-background' : 'text-muted-foreground'}`}
                    aria-hidden="true"
                  />
                  <span>
                    {!sidebarOpen
                      ? isEs
                        ? 'Mostrar filtros'
                        : 'Show filters'
                      : isEs
                        ? 'Filtros'
                        : 'Filters'}
                  </span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <select
                  aria-label={isEs ? 'Ordenar tienda' : 'Sort store packages'}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  className="hidden md:block h-9 rounded-full border border-border bg-card px-3 text-base sm:text-[12.5px] font-medium text-foreground hover:border-foreground/25 cursor-pointer"
                >
                  <option value="recommended">
                    {isEs ? 'Recomendados' : 'Recommended'}
                  </option>
                  <option value="due">{isEs ? 'Fecha límite' : 'Bid due'}</option>
                  <option value="newest">{isEs ? 'Más recientes' : 'Newest'}</option>
                  <option value="price">{isEs ? 'Menor precio' : 'Lowest price'}</option>
                </select>

                <div
                  className="hidden sm:inline-flex items-center rounded-full border border-border bg-card p-0.5"
                  role="group"
                  aria-label={isEs ? 'Vista de resultados' : 'Results layout'}
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    aria-label={isEs ? 'Vista galería' : 'Gallery view'}
                    className={`inline-flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <GridIcon className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'table'}
                    onClick={() => setViewMode('table')}
                    aria-label={isEs ? 'Vista tabla' : 'Table view'}
                    className={`inline-flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <TableIcon className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mode A: Sidebar-Free Store Home Showcase (21st.dev Home tab) */}
      {activeTab === 'home' ? (
        <div className="no-scrollbar flex-1 min-w-0 lg:h-full lg:overflow-y-auto">
          <StoreHomeView
            projects={projects}
            lang={lang}
            pricingView={pricingView}
            bannerVisible={bannerVisible}
            onDismissBanner={() => setBannerVisible(false)}
            onOpenProject={(code) => onOpenProject?.(code)}
            onSelectTab={handleSelectGeneralTab}
            onSelectScope={handleSelectScopeFromHome}
            onSaveSearch={() =>
              onSaveSearch ? onSaveSearch() : onRequestProject(undefined, 'sourcing')
            }
          />
          {footer}
        </div>
      ) : activeTab === 'services' ? (
        /* Mode B: Subscriber-Only Client-Requested Services (Product Vision PDF Page 6) */
        <div className="no-scrollbar flex-1 min-w-0 lg:h-full lg:overflow-y-auto">
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                {isEs ? 'SERVICIOS EXCLUSIVOS PARA SUSCRIPTORES' : 'SUBSCRIBER-ONLY CLIENT SERVICES'}
              </span>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-foreground">
                {isEs
                  ? 'Usa 1 crédito mensual en tus propios proyectos o visitas de obra'
                  : 'Spend 1 monthly credit on your own bid invite or site walk'}
              </h1>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                {isEs
                  ? 'Exclusivo para suscriptores de Nivel 1, 2 o 3. Entrega garantizada en 48 horas (y hasta 2 rondas de correcciones en 7 días). Proyectos > 100,000 SF multi-edificio cuestan 2 créditos confirmados antes de iniciar.'
                  : 'Available to Level 1, 2, and 3 subscribers. Guaranteed 48-hour turnaround with up to 2 correction rounds within 7 days. Multi-building requests over 100,000 sq ft cost 2 credits (always confirmed first).'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[22px] border border-border bg-card p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                      {isEs ? 'SERVICIO 01' : 'SERVICE 01'}
                    </span>
                    <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                      {isEs ? '1 crédito' : '1 credit'}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-foreground">
                    {isEs ? 'Procesar mi proyecto' : 'Process my project'}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {isEs
                      ? 'Sube planos, especificaciones o un correo de invitación recibido fuera de PlanPanther. Recibe el paquete completo de 6 partes de forma privada en Mis Proyectos.'
                      : 'Upload plans, specs, or an invite link you received elsewhere. Receive the full 6-part bid package privately in My Projects (never published unless received through PlanPanther invites).'}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2 text-[13px] text-foreground/90">
                    {(isEs
                      ? [
                          'Planos medidos con áreas, zócalo y juntas',
                          'Reporte de recubrimientos PDF + resumen de specs',
                          'Lista de postores donde esté disponible',
                          '100% privado para tu cuenta de suscriptor',
                        ]
                      : [
                          'Measured floor plans with areas, cove base, and joints',
                          'Coatings takeoff PDF + Division 09 spec summary',
                          'Confirmed bidder list where available',
                          'Private to your subscriber My Projects vault',
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircleIcon
                          className="size-4 text-primary mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestProject('Process my project (1 credit)', 'project')}
                  className="min-h-11 w-full rounded-full bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground inline-flex items-center justify-center gap-2 hover:opacity-92 transition-opacity cursor-pointer"
                >
                  <span>{isEs ? 'Solicitar Procesar mi proyecto' : 'Request Process my project'}</span>
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-[22px] border border-border bg-card p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                      {isEs ? 'SERVICIO 02' : 'SERVICE 02'}
                    </span>
                    <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                      {isEs ? '1 crédito' : '1 credit'}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-foreground">
                    {isEs ? 'Plano y propuesta de visita de obra' : 'Job-walk plan and proposal'}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {isEs
                      ? 'Para proyectos sin planos formales: sube fotos de tu boceto medido a mano, fotos del sitio y notas de propuesta. Producimos un plano digital limpio y una plantilla de propuesta lista.'
                      : 'For projects found by walking the site: upload photos of your hand-drawn sketch with measurements, site photos, and proposal notes. We produce a clean digital plan and pre-filled proposal.'}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2 text-[13px] text-foreground/90">
                    {(isEs
                      ? [
                          'Plano digital limpio basado en tu boceto de campo',
                          'Dimensiones, pies cuadrados y pies lineales calculados',
                          'Propuesta prellenada con los datos de tu empresa',
                          'Solo agrega tu precio y términos para enviar al cliente',
                        ]
                      : [
                          'Clean digital floor plan drawn from your field sketch',
                          'Calculated dimensions, square footage, and linear lengths',
                          'Proposal template pre-filled with your company info & scope',
                          'Add pricing and terms, then download or send immediately',
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircleIcon
                          className="size-4 text-primary mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestProject('Job-walk plan and proposal (1 credit)', 'project')}
                  className="min-h-11 w-full rounded-full border border-border bg-background px-5 text-[13.5px] font-semibold text-foreground inline-flex items-center justify-center gap-2 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <span>
                    {isEs ? 'Solicitar Plano de visita de obra' : 'Request Job-walk plan & proposal'}
                  </span>
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-muted/35 px-5 py-4 text-[13px]">
              <span className="text-muted-foreground">
                {isEs
                  ? '¿Aún no eres suscriptor? El Nivel 1 comienza en $300/mes (2 créditos = $150/proyecto).'
                  : 'Not a subscriber yet? Level 1 starts at $300/month (2 credits = $150/project).'}
              </span>
              <button
                type="button"
                onClick={() => (onViewPricing ? onViewPricing() : onBackHome())}
                className="font-semibold text-primary hover:underline cursor-pointer"
              >
                {isEs ? 'Comparar niveles de suscripción →' : 'Compare subscription levels →'}
              </button>
            </div>
          </div>
          {footer}
        </div>
      ) : (
        /* Mode C: Full-Width Browse Tabs with Pinned Specific Categories Sidebar */
        <div className="flex w-full flex-1 items-start lg:items-stretch lg:min-h-0 lg:overflow-hidden">
          {sidebarOpen && (
            <aside className="no-scrollbar hidden lg:block w-[248px] shrink-0 lg:h-full lg:overflow-y-auto border-r border-border/60 px-4 pt-5 pb-10">
              <div className="flex items-center justify-between px-2 pb-3">
                <span className="text-[14px] font-semibold text-foreground">
                  {isEs ? 'Categorías' : 'Categories'}
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={isEs ? 'Ocultar categorías' : 'Collapse categories'}
                  className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  <SidebarCollapseIcon className="size-4" />
                </button>
              </div>
              {renderCategoryRail('desktop-cat')}
            </aside>
          )}

          <div className="no-scrollbar flex-1 min-w-0 lg:h-full lg:overflow-y-auto">
            <div className="px-4 pt-5 pb-12 sm:px-6 lg:px-7">
              {/* Clear Left-Anchored Unhide Categories Trigger + Saved Bar */}
              {(!sidebarOpen || activeTab === 'saved') && (
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {!sidebarOpen && (
                      <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label={isEs ? 'Mostrar barra de categorías' : 'Show categories sidebar'}
                        className="hidden lg:inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-[12.5px] font-semibold text-foreground shadow-xs hover:border-foreground/35 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <SidebarExpandIcon className="size-4 text-primary" />
                        <span>{isEs ? 'Mostrar categorías' : 'Show categories'}</span>
                        {activeFilterCount > 0 && (
                          <span className="inline-flex min-w-4 h-4 items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-bold text-primary-foreground tabular-nums">
                            {activeFilterCount}
                          </span>
                        )}
                      </button>
                    )}

                    {activeTab === 'saved' && (
                      <span className="text-[13px] font-semibold text-foreground">
                        {isEs
                          ? `Tus obras guardadas en este navegador (${bookmarkedIds.length})`
                          : `Your bookmarked California bids on this device (${bookmarkedIds.length})`}
                      </span>
                    )}
                  </div>

                  {activeTab === 'saved' && bookmarkedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={clearBookmarks}
                      className="text-[12px] font-semibold text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    >
                      {isEs ? 'Limpiar guardados' : 'Clear all bookmarks'}
                    </button>
                  )}
                </div>
              )}

              {/* Slim Dismissible Weekly Digest Strip */}
              {bannerVisible && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-muted/45 px-4 py-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="hidden sm:flex items-center -space-x-2 shrink-0"
                      aria-hidden="true"
                    >
                      <img
                        src="/assets/marketplace/scope_cold_storage_epoxy.jpg"
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 rounded-full border-2 border-card object-cover"
                      />
                      <img
                        src="/assets/marketplace/scope_brewery_urethane.jpg"
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 rounded-full border-2 border-card object-cover"
                      />
                      <img
                        src="/assets/marketplace/scope_warehouse_polished.jpg"
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 rounded-full border-2 border-card object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-foreground">
                        {isEs
                          ? 'Resumen semanal cada lunes 7 AM PT'
                          : 'Monday 7 AM PT bid digest is ready'}
                      </p>
                      <p className="truncate text-[12px] text-muted-foreground">
                        {isEs
                          ? `${filteredProjects.length} paquetes mostrados · Guarda tu radio de 75+ millas gratis.`
                          : `${filteredProjects.length} California floor-coating packages shown · Save your 75+ mile ZIP radius free.`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onSaveSearch ? onSaveSearch() : onRequestProject(undefined, 'sourcing')
                      }
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-[12px] font-semibold text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      <BookmarkIcon className="size-3.5" aria-hidden="true" />
                      <span>{isEs ? 'Guardar búsqueda' : 'Save search'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBannerVisible(false)}
                      aria-label={isEs ? 'Ocultar aviso' : 'Dismiss banner'}
                      className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                    >
                      <CloseIcon className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Visual-First Gallery Grid (3-4 Columns) or Bid Sheet Table */}
              {filteredProjects.length > 0 ? (
                viewMode === 'table' ? (
                  <StoreBidTable
                    projects={filteredProjects}
                    lang={lang}
                    pricingView={pricingView}
                    onOpenProject={(code) => onOpenProject?.(code)}
                  />
                ) : (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 ${
                      sidebarOpen
                        ? 'lg:grid-cols-3 2xl:grid-cols-4'
                        : 'lg:grid-cols-3 xl:grid-cols-4'
                    }`}
                  >
                    {filteredProjects.map((project) => (
                      <StorePackageCard
                        key={project.id}
                        project={project}
                        lang={lang}
                        pricingView={pricingView}
                        onOpenProject={(code) => onOpenProject?.(code)}
                      />
                    ))}
                  </div>
                )
              ) : (
                <div className="rounded-2xl border border-border bg-card p-12 text-center flex flex-col items-center gap-3">
                  {activeTab === 'saved' && bookmarkedIds.length === 0 ? (
                    <>
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-muted text-foreground">
                        <BookmarkIcon className="size-5" aria-hidden="true" />
                      </span>
                      <h2 className="text-lg font-bold text-foreground">
                        {isEs ? 'Aún no tienes obras guardadas' : 'No bookmarked bids yet'}
                      </h2>
                      <p className="text-sm text-muted-foreground max-w-md">
                        {isEs
                          ? 'Haz clic en el ícono de marcador en cualquier paquete de California para guardarlo aquí en tu navegador.'
                          : 'Click the bookmark icon on any California package card or detail view to save it here on this device.'}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectGeneralTab('all')}
                          className="min-h-10 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90 cursor-pointer"
                        >
                          {isEs ? 'Explorar todas las obras' : 'Browse all California bids'}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h2 className="text-lg font-bold text-foreground">
                        {isEs ? 'No se encontraron paquetes coincidentes' : 'No matching packages found'}
                      </h2>
                      <p className="text-sm text-muted-foreground max-w-md">{ui.noMatchingBody}</p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="min-h-10 rounded-full border border-border bg-background px-4 text-sm font-semibold text-foreground hover:border-primary cursor-pointer"
                        >
                          {ui.resetFilters}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectGeneralTab('all')}
                          className="min-h-10 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90 cursor-pointer"
                        >
                          {isEs ? 'Ver todas las obras' : 'View all California bids'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Quiet Footer Note */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border/75 pt-5 text-[12.5px] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarIcon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isEs
                      ? `Vista previa · ${projects.length} proyectos de muestra en CA (incluye 1 licitación gratis #260000). Otros GCs también pueden estar licitando.`
                      : `Preview catalog · ${projects.length} sample California projects (includes 1 free bid #260000). Other GCs may also be bidding.`}
                  </span>
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleSelectGeneralTab('services')}
                    className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    {isEs ? 'Procesar mi proyecto (1 crédito)' : 'Process my project (1 credit)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => (onViewPricing ? onViewPricing() : onBackHome())}
                    className="font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {isEs ? 'Comparar planes' : 'Compare plans'}
                  </button>
                </div>
              </div>
            </div>
            {footer}
          </div>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && isBrowseTab && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <button
            type="button"
            aria-label={isEs ? 'Cerrar filtros' : 'Close filters'}
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-ink/50 backdrop-blur-xs cursor-pointer"
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={isEs ? 'Categorías y filtros' : 'Categories and filters'}
            className="no-scrollbar relative z-10 w-full max-w-xs bg-card h-full p-5 overflow-y-auto shadow-sheet flex flex-col gap-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-base font-bold text-foreground">
                {isEs ? 'Categorías' : 'Categories'}
              </span>
              <button
                ref={closeDrawerRef}
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={isEs ? 'Cerrar filtros' : 'Close filters'}
                className="size-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary cursor-pointer"
              >
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
            {renderCategoryRail('mobile-cat')}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-auto min-h-11 w-full rounded-full bg-primary text-primary-foreground text-sm font-semibold cursor-pointer"
            >
              {isEs
                ? `Ver ${filteredProjects.length} paquetes`
                : `Show ${filteredProjects.length} packages`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
