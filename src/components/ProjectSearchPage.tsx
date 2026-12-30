import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  SearchIcon,
} from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import type {
  CoatingScopeCode,
  CommercialProjectItem,
  WageType,
} from '../data/planpantherData';

interface ProjectSearchPageProps {
  query: string;
  location: string;
  scope?: string;
  onSearch: (query: string, location: string) => void;
  onBackHome: () => void;
  onRequestProject: (projectTitle?: string, mode?: 'sourcing' | 'project') => void;
  onOpenProject?: (code: string) => void;
  onSaveSearch?: () => void;
}

const SCOPE_OPTIONS: {
  code: CoatingScopeCode;
  en: string;
  es: string;
  pillClass: string;
}[] = [
  { code: 'EPX', en: 'Epoxy', es: 'Epóxico', pillClass: 'bg-[#E6F2FC] text-[#0B4F82]' },
  { code: 'UC', en: 'Urethane Cement', es: 'Cemento Uretano', pillClass: 'bg-[#EEF2F7] text-[#334155]' },
  { code: 'PC', en: 'Polished Concrete', es: 'Concreto Pulido', pillClass: 'bg-[#FEF6D6] text-[#784A0A]' },
  { code: 'SC', en: 'Sealed Concrete', es: 'Concreto Sellado', pillClass: 'bg-[#E6F6F5] text-[#0F5E5B]' },
];

const WAGE_OPTIONS: WageType[] = ['Private', 'Prevailing wage', 'Davis-Bacon', 'Union'];

type SortBy = 'due' | 'newest' | 'price';
type DueRangeFilter = 'all' | '7' | '14' | '30';

function scopesFromParam(scope?: string): CoatingScopeCode[] {
  return SCOPE_OPTIONS.some((option) => option.code === scope)
    ? [scope as CoatingScopeCode]
    : [];
}

export function ProjectSearchPage({
  query,
  location,
  scope,
  onSearch,
  onBackHome,
  onRequestProject,
  onOpenProject,
  onSaveSearch,
}: ProjectSearchPageProps) {
  const { lang, data, ui } = useLanguage();
  const isEs = lang === 'es';
  const { projectSearchPage } = data;
  const projects = projectSearchPage.projects as CommercialProjectItem[];

  const [keyword, setKeyword] = useState(query);
  const [locationInput, setLocationInput] = useState(location);
  const [selectedScopes, setSelectedScopes] = useState<CoatingScopeCode[]>(() =>
    scopesFromParam(scope),
  );
  const [statusReady, setStatusReady] = useState(false);
  const [statusUnprocessed, setStatusUnprocessed] = useState(false);
  const [selectedWages, setSelectedWages] = useState<WageType[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [dueRange, setDueRange] = useState<DueRangeFilter>('all');
  const [minGcs, setMinGcs] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortBy>('due');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useBodyScrollLock(mobileFiltersOpen);

  useEffect(() => {
    setSelectedScopes(scopesFromParam(scope));
  }, [scope]);

  const projectTypes = useMemo(
    () => Array.from(new Set(projects.map((p) => p.projectType))),
    [projects]
  );

  const toggleItem = <T,>(list: T[], value: T, setter: (next: T[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const filteredProjects = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const loc = locationInput.trim().toLowerCase();

    const list = projects.filter((project) => {
      const matchesLocation =
        !loc ||
        project.region.toLowerCase().includes(loc) ||
        project.city.toLowerCase().includes(loc) ||
        project.county.toLowerCase().includes(loc) ||
        project.zip.toLowerCase().includes(loc);

      const matchesScope =
        selectedScopes.length === 0 ||
        selectedScopes.some((s) => project.finishes.includes(s));

      const matchesStatus =
        (!statusReady && !statusUnprocessed) ||
        (statusReady && project.processed) ||
        (statusUnprocessed && !project.processed);

      const matchesWage =
        selectedWages.length === 0 || selectedWages.includes(project.wageType);

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(project.projectType);

      const matchesDue =
        dueRange === 'all' || project.daysUntilDue <= Number(dueRange);

      const matchesGcs = project.gcCount >= minGcs;

      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.city.toLowerCase().includes(q) ||
        project.county.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        project.id.toLowerCase().includes(q) ||
        project.finishes.some((f) => f.toLowerCase().includes(q));

      return (
        matchesLocation &&
        matchesScope &&
        matchesStatus &&
        matchesWage &&
        matchesType &&
        matchesDue &&
        matchesGcs &&
        matchesQuery
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price') return a.cashPrice - b.cashPrice;
      if (sortBy === 'newest') return b.postedAtIso.localeCompare(a.postedAtIso);
      return a.bidDueIso.localeCompare(b.bidDueIso);
    });
  }, [
    projects,
    keyword,
    locationInput,
    selectedScopes,
    statusReady,
    statusUnprocessed,
    selectedWages,
    selectedTypes,
    dueRange,
    minGcs,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setKeyword('');
    setLocationInput('');
    setSelectedScopes([]);
    setStatusReady(false);
    setStatusUnprocessed(false);
    setSelectedWages([]);
    setSelectedTypes([]);
    setDueRange('all');
    setMinGcs(0);
    onSearch('', '');
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col gap-5 text-sm">
      {/* Location or ZIP */}
      <div>
        <label
          htmlFor="filter-location"
          className="block text-[13px] font-semibold text-foreground mb-2"
        >
          {isEs ? 'Ubicación o código postal' : 'Location or ZIP'}
        </label>
        <div className="relative">
          <SearchIcon
            className="size-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="filter-location"
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder={isEs ? 'Ciudad, condado o ZIP' : 'City, county, or ZIP'}
            className="w-full h-9 pl-8 pr-3 rounded-lg border border-border bg-background/50 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-colors"
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <span className="block text-[13px] font-semibold text-foreground mb-2">
          {isEs ? 'Estado' : 'Status'}
        </span>
        <div className="flex flex-col gap-2">
          <label className="inline-flex items-center gap-2.5 text-[13px] text-foreground/90 cursor-pointer">
            <input
              type="checkbox"
              checked={statusReady}
              onChange={(e) => setStatusReady(e.target.checked)}
              className="size-4 rounded border-border accent-[#0071B6] cursor-pointer"
            />
            <span>{isEs ? 'Listo ahora' : 'Ready now'}</span>
          </label>
          <label className="inline-flex items-center gap-2.5 text-[13px] text-foreground/90 cursor-pointer">
            <input
              type="checkbox"
              checked={statusUnprocessed}
              onChange={(e) => setStatusUnprocessed(e.target.checked)}
              className="size-4 rounded border-border accent-[#0071B6] cursor-pointer"
            />
            <span>{isEs ? 'Sin procesar aún' : 'Not yet processed'}</span>
          </label>
        </div>
      </div>

      {/* Wage type */}
      <div>
        <span className="block text-[13px] font-semibold text-foreground mb-2">
          {isEs ? 'Tipo de salario' : 'Wage type'}
        </span>
        <div className="flex flex-col gap-2">
          {WAGE_OPTIONS.map((wage) => (
            <label
              key={wage}
              className="inline-flex items-center gap-2.5 text-[13px] text-foreground/90 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedWages.includes(wage)}
                onChange={() => toggleItem(selectedWages, wage, setSelectedWages)}
                className="size-4 rounded border-border accent-[#0071B6] cursor-pointer"
              />
              <span>{wage}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Project type */}
      <div>
        <span className="block text-[13px] font-semibold text-foreground mb-2">
          {isEs ? 'Tipo de proyecto' : 'Project type'}
        </span>
        <div className="flex flex-col gap-2">
          {projectTypes.map((type) => (
            <label
              key={type}
              className="inline-flex items-center gap-2.5 text-[13px] text-foreground/90 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => toggleItem(selectedTypes, type, setSelectedTypes)}
                className="size-4 rounded border-border accent-[#0071B6] cursor-pointer"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Bid due */}
      <div>
        <span className="block text-[13px] font-semibold text-foreground mb-2">
          {isEs ? 'Fecha de cierre' : 'Bid due'}
        </span>
        <div className="flex flex-col gap-2">
          {(
            [
              { value: 'all', label: isEs ? 'Cualquier fecha' : 'Any date' },
              { value: '7', label: isEs ? 'Próximos 7 días' : 'Next 7 days' },
              { value: '14', label: isEs ? 'Próximos 14 días' : 'Next 14 days' },
              { value: '30', label: isEs ? 'Próximos 30 días' : 'Next 30 days' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className="inline-flex items-center gap-2.5 text-[13px] text-foreground/90 cursor-pointer"
            >
              <input
                type="radio"
                name="due-range"
                checked={dueRange === opt.value}
                onChange={() => setDueRange(opt.value)}
                className="size-4 accent-[#0071B6] cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Min confirmed GCs */}
      <div>
        <span className="block text-[13px] font-semibold text-foreground mb-2">
          {isEs ? 'GCs confirmados' : 'Confirmed GCs'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[0, 3, 5, 7].map((count) => {
            const active = minGcs === count;
            return (
              <button
                key={count}
                type="button"
                aria-pressed={active}
                onClick={() => setMinGcs(count)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {count === 0 ? (isEs ? 'Todos' : 'Any') : `${count}+`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear all filters */}
      <button
        type="button"
        onClick={resetAllFilters}
        className="pt-3 border-t border-border/70 text-left text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        {isEs ? 'Limpiar todos los filtros' : 'Clear all filters'}
      </button>
    </div>
  );

  return (
    <div className="bg-background min-h-[82vh] pb-16 lg:pb-24">
      <div className="w-full px-5 sm:px-8 lg:px-10 pt-5 lg:pt-7">
        {/* Quiet top breadcrumb & preview badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-muted-foreground bg-card border border-border/80 rounded-full px-3 py-1">
              {isEs
                ? 'Vista previa · 8 proyectos de muestra en California (260001–260008)'
                : 'Preview catalog · 8 sample California projects (260001–260008)'}
            </span>
            <button
              type="button"
              onClick={() =>
                onSaveSearch ? onSaveSearch() : onRequestProject(undefined, 'sourcing')
              }
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              {isEs
                ? 'Guardar búsqueda para correos de lunes 7 AM PT →'
                : 'Save search for Monday 7 AM PT emails →'}
            </button>
          </div>
        </div>

        {/* Full-Width Marketplace Layout: Left Filter Sidebar + Right 2-Col Grid */}
        <div className="flex flex-col lg:flex-row items-start gap-7 xl:gap-8">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block w-[264px] xl:w-[280px] shrink-0 rounded-2xl border border-border/80 bg-card p-6 shadow-xs sticky top-24">
            <h2 className="text-[16px] font-bold text-foreground mb-5">
              {isEs ? 'Filtrar paquetes' : 'Filter packages'}
            </h2>
            {renderSidebarContent()}
          </aside>

          {/* Main Right Content */}
          <div className="flex-1 min-w-0 w-full">
            {/* Header Row + Quick Search + Scope Chips + Sort */}
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-[30px] font-bold tracking-tight text-foreground leading-tight">
                    {isEs ? 'Paquetes de licitación disponibles' : 'Available bid packages'}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isEs
                      ? `${filteredProjects.length} paquetes activos encontrados · Otros contratistas generales también pueden estar licitando.`
                      : `${filteredProjects.length} active packages found · Other GCs may also be bidding.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden h-9 px-3.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:border-primary cursor-pointer"
                  >
                    {isEs ? 'Filtros' : 'Filters'}
                  </button>

                  <div className="relative">
                    <SearchIcon
                      className="size-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder={
                        isEs ? 'Buscar proyecto o código...' : 'Search project or code...'
                      }
                      aria-label={isEs ? 'Buscar proyectos' : 'Search projects'}
                      className="h-9 w-52 sm:w-60 pl-8 pr-3 rounded-lg border border-border bg-card text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <select
                    aria-label={isEs ? 'Ordenar proyectos' : 'Sort projects'}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortBy)}
                    className="h-9 px-3 rounded-lg border border-border bg-card text-[13px] font-medium text-foreground focus:outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="due">
                      {isEs ? 'Ordenar: Fecha límite' : 'Sort: Bid due'}
                    </option>
                    <option value="newest">
                      {isEs ? 'Ordenar: Más reciente' : 'Sort: Newest'}
                    </option>
                    <option value="price">
                      {isEs ? 'Ordenar: Precio' : 'Sort: Price'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Clean Scope Quick-Filter Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={selectedScopes.length === 0}
                  onClick={() => setSelectedScopes([])}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    selectedScopes.length === 0
                      ? 'bg-foreground text-background'
                      : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isEs ? 'Todos los alcances' : 'All scopes'}
                </button>
                {SCOPE_OPTIONS.map((opt) => {
                  const active = selectedScopes.includes(opt.code);
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleItem(selectedScopes, opt.code, setSelectedScopes)
                      }
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border text-foreground/85 hover:border-primary/60'
                      }`}
                    >
                      {isEs ? opt.es : opt.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-Column Spacious Project Card Grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 xl:gap-6">
                {filteredProjects.map((project) => {
                  const isUnavailable = !project.processed && project.daysUntilDue <= 2;

                  const statusConfig = isUnavailable
                    ? {
                        bg: 'bg-rose-50 text-rose-700',
                        dot: 'bg-rose-500',
                        label: isEs ? 'No disponible (≤ 2 días)' : 'Unavailable (≤ 2 days)',
                      }
                    : project.processed
                      ? {
                          bg: 'bg-emerald-50 text-emerald-700',
                          dot: 'bg-emerald-500',
                          label: isEs ? 'Listo ahora' : 'Ready now',
                        }
                      : {
                          bg: 'bg-slate-100 text-slate-700',
                          dot: 'bg-slate-400',
                          label: isEs ? 'Sin procesar aún' : 'Not yet processed',
                        };

                  return (
                    <article
                      key={project.id}
                      className="bg-card border border-border/80 rounded-2xl p-6 shadow-xs hover:border-primary/45 hover:shadow-sheet transition-all flex flex-col justify-between gap-5"
                    >
                      <div className="flex flex-col gap-3">
                        {/* Quiet Top Row: Code + Sector | Calm Status Dot Pill */}
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[13px] font-medium text-muted-foreground truncate">
                            #{project.id} · {project.sector}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${statusConfig.bg}`}
                          >
                            <span
                              className={`size-1.5 rounded-full ${statusConfig.dot}`}
                              aria-hidden="true"
                            />
                            <span>{statusConfig.label}</span>
                          </span>
                        </div>

                        {/* Clean Bold Sentence-Case Title */}
                        <h2 className="text-[19px] sm:text-[20px] font-bold leading-snug text-foreground">
                          <button
                            type="button"
                            onClick={() => onOpenProject?.(project.id)}
                            className="text-left hover:text-primary transition-colors cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h2>

                        {/* Clean Scannable Metadata Line */}
                        <div className="text-[13.5px] text-muted-foreground leading-relaxed">
                          <span>
                            {project.city}, {project.county}, {project.state}
                          </span>
                          <span className="mx-1.5 opacity-50">·</span>
                          <span>{project.wageType}</span>
                          <span className="mx-1.5 opacity-50">·</span>
                          <span className="tabular-nums">
                            {isEs ? 'Cierre' : 'Due'} {project.bidDue}
                          </span>
                          <span className="mx-1.5 opacity-50">·</span>
                          <span className="tabular-nums">
                            {project.gcCount} {isEs ? 'GCs confirmados' : 'confirmed GCs'}
                          </span>
                          <div className="text-xs text-muted-foreground/85 mt-0.5">
                            {project.projectType} ·{' '}
                            {isEs ? 'Visita:' : 'Walkthrough:'} {project.walkthroughDate}
                          </div>
                        </div>

                        {/* Soft Pastel Scope Tags */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {project.finishes.map((code) => {
                            const opt = SCOPE_OPTIONS.find((s) => s.code === code);
                            return (
                              <span
                                key={code}
                                className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                                  opt?.pillClass ?? 'bg-muted text-foreground'
                                }`}
                              >
                                {opt ? (isEs ? opt.es : opt.en) : code}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Calm Footer: Price + Primary Blue CTA */}
                      <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-4">
                        <span className="text-[15.5px] font-bold text-foreground tabular-nums">
                          {isEs
                            ? `1 crédito o $${project.cashPrice}`
                            : `1 credit or $${project.cashPrice}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenProject?.(project.id)}
                          className={`inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                            isUnavailable
                              ? 'border border-border bg-background text-muted-foreground hover:text-foreground'
                              : 'bg-primary text-primary-foreground hover:opacity-92'
                          }`}
                        >
                          <span>
                            {isUnavailable
                              ? isEs
                                ? 'No disponible'
                                : 'Unavailable'
                              : isEs
                                ? 'Ver paquete'
                                : 'View package'}
                          </span>
                          <ArrowRightIcon className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-12 text-center flex flex-col items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">
                  {isEs ? 'No se encontraron paquetes coincidentes' : 'No matching packages found'}
                </h2>
                <p className="text-sm text-muted-foreground max-w-md">{ui.noMatchingBody}</p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="h-10 px-4 rounded-lg border border-border bg-card text-foreground text-sm font-semibold hover:border-primary transition-colors cursor-pointer"
                  >
                    {ui.resetFilters}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveSearch ? onSaveSearch() : onRequestProject(undefined, 'sourcing')
                    }
                    className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{isEs ? 'Guardar búsqueda gratis' : 'Save free search'}</span>
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer (with body scroll lock) */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-ink/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Filtrar paquetes' : 'Filter packages'}
        >
          <div className="w-full max-w-xs bg-card h-full p-6 overflow-y-auto shadow-sheet flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-base font-bold text-foreground">
                {isEs ? 'Filtrar paquetes' : 'Filter packages'}
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={isEs ? 'Cerrar filtros' : 'Close filters'}
                className="size-8 rounded-lg border border-border flex items-center justify-center text-foreground hover:border-primary cursor-pointer"
              >
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
            {renderSidebarContent()}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-auto h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold cursor-pointer"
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
