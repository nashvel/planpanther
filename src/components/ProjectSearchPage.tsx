import { useMemo, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import { ProjectSearchBar } from './ProjectSearchBar';
import { useLanguage } from '../context/LanguageContext';
import type { CommercialProjectItem, TakeoffZoneItem } from '../data/planpantherData';

interface ProjectSearchPageProps {
  query: string;
  location: string;
  onSearch: (query: string, location: string) => void;
  onBackHome: () => void;
  onRequestProject: (projectTitle?: string, mode?: 'sourcing' | 'project') => void;
}

export function ProjectSearchPage({
  query,
  location,
  onSearch,
  onBackHome,
  onRequestProject,
}: ProjectSearchPageProps) {
  const { lang, data, ui } = useLanguage();
  const { projectSearchPage } = data;
  const projects = projectSearchPage.projects as CommercialProjectItem[];
  const zones = data.takeoffSheet.zones as TakeoffZoneItem[];
  const [selectedFinish, setSelectedFinish] = useState<string>('');
  const sqFtLabel = lang === 'es' ? 'pies²' : 'sq ft';

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesLocation = !location || project.hub.toLowerCase() === location.toLowerCase();
      const matchesFinish = !selectedFinish || project.finishes.includes(selectedFinish);
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.city.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        project.id.toLowerCase().includes(q) ||
        project.finishes.some((f) => f.toLowerCase().includes(q));
      return matchesLocation && matchesFinish && matchesQuery;
    });
  }, [projects, query, location, selectedFinish]);

  const finishColorMap = useMemo(
    () => Object.fromEntries(zones.map((z) => [z.code, z.colorVar])),
    [zones]
  );

  return (
    <div className="bg-background min-h-[75vh]">
      {/* Page Header & Search Controls */}
      <section className="bg-background border-b border-border pt-10 lg:pt-12 pb-0 overflow-x-clip">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-8 items-end">
            {/* Left: Heading, Search Bar & Finish Filter Chips */}
            <div className="col-span-12 lg:col-span-8 pb-10 lg:pb-14">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-6 cursor-pointer"
              >
                <ArrowLeftIcon className="size-4" aria-hidden="true" />
                <span>{ui.backHome}</span>
              </button>

              <div className="max-w-3xl mb-8">
                <span className="eyebrow text-primary block mb-2">
                  {projectSearchPage.eyebrow}
                </span>
                <h1 className="display text-4xl sm:text-5xl md:text-6xl text-foreground mb-3">
                  {projectSearchPage.headline}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  {projectSearchPage.description}
                </p>
              </div>

              <ProjectSearchBar
                initialQuery={query}
                initialLocation={location}
                onSearch={onSearch}
                submitLabel={ui.filterProjects}
              />

              {/* Finish Code Filter Chips */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground mr-1">
                  {lang === 'es' ? 'Acabado:' : 'Finish:'}
                </span>
                <button
                  type="button"
                  aria-pressed={selectedFinish === ''}
                  onClick={() => setSelectedFinish('')}
                  className={`px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                    selectedFinish === ''
                      ? 'border-primary bg-accent text-accent-foreground'
                      : 'border-border bg-card text-foreground hover:border-primary'
                  }`}
                >
                  {lang === 'es' ? 'Todos' : 'All'}
                </button>
                {zones.map((zone) => {
                  const active = selectedFinish === zone.code;
                  return (
                    <button
                      key={zone.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFinish(active ? '' : zone.code)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-primary bg-accent text-accent-foreground font-semibold'
                          : 'border-border bg-card text-foreground hover:border-primary'
                      }`}
                    >
                      <span
                        className="size-2 rounded-full shrink-0"
                        style={{ backgroundColor: zone.colorVar }}
                        aria-hidden="true"
                      />
                      <span>{zone.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Estimator Spokesperson Cutout */}
            <div className="hidden lg:flex lg:col-span-4 justify-end self-end">
              <img
                src={data.hero.spokesperson.src}
                alt={data.hero.spokesperson.alt}
                width={data.hero.spokesperson.width}
                height={data.hero.spokesperson.height}
                loading="eager"
                decoding="async"
                className="w-full max-w-[330px] h-auto block select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results List */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border">
            <span className="text-sm font-semibold text-foreground tabular-nums">
              {lang === 'es'
                ? `Mostrando ${filteredProjects.length} de ${projects.length} proyectos`
                : `Showing ${filteredProjects.length} of ${projects.length} projects`}
              {location ? ` · ${location}` : ''}
              {query ? ` · "${query}"` : ''}
            </span>
            <span className="text-sm text-muted-foreground">
              {lang === 'es'
                ? 'Proyectos de muestra · Licitaciones activas enviadas diariamente'
                : 'Sample active bid feed · Live invitations delivered daily'}
            </span>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-card border border-border rounded-[20px] p-6 flex flex-col justify-between gap-5 hover:border-primary transition-colors shadow-xs"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ink text-ink-foreground">
                          {project.id}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground">
                          {project.sector}
                        </span>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full border border-primary/25 bg-accent/70 text-accent-foreground">
                        {project.status}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-[22px] font-bold leading-snug text-foreground">
                      {project.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{project.city}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <CalendarIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{ui.duePrefix} {project.bidDue}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <UsersIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{project.gcCount} {ui.biddingGcsSuffix}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {project.finishes.map((code) => {
                        const zoneName = zones.find((z) => z.code === code)?.name ?? code;
                        return (
                          <span
                            key={code}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-background text-xs font-medium text-foreground"
                          >
                            <span
                              className="size-2 rounded-full shrink-0"
                              style={{ backgroundColor: finishColorMap[code] ?? 'var(--primary)' }}
                              aria-hidden="true"
                            />
                            <span>{zoneName}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-muted-foreground block">
                        {lang === 'es' ? 'Área estimada' : 'Estimated area'}
                      </span>
                      <span className="text-lg font-bold text-foreground tabular-nums">
                        {project.estimatedSf.toLocaleString()}{' '}
                        <span className="text-sm font-normal text-muted-foreground">{sqFtLabel}</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestProject(project.title, 'project')}
                      className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                    >
                      <span>{ui.requestTakeoffPackage}</span>
                      <ArrowRightIcon className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg p-10 text-center flex flex-col items-center gap-4">
              <span className="eyebrow text-primary">{ui.noMatchingEyebrow}</span>
              <h2 className="display text-3xl text-foreground">
                {ui.noMatchingTitle}
              </h2>
              <p className="text-base text-muted-foreground max-w-lg">
                {ui.noMatchingBody}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFinish('');
                    onSearch('', '');
                  }}
                  className="h-11 px-5 rounded-md border border-border bg-card text-foreground text-sm font-semibold hover:border-primary transition-colors cursor-pointer"
                >
                  {ui.resetFilters}
                </button>
                <button
                  type="button"
                  onClick={() => onRequestProject(undefined, 'sourcing')}
                  className="h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{ui.findProjectsForMe}</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
