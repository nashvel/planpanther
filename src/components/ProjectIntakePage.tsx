import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon, SearchIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { BRAND, LAUNCH_FLAGS } from '../config/brand';

interface ProjectIntakePageProps {
  initialMode: 'sourcing' | 'project' | 'saved-search' | 'services';
  selectedProjectTitle?: string;
  onBackHome: () => void;
  onBrowseProjects: () => void;
  onViewPricing?: () => void;
}

const SCOPE_OPTIONS = [
  { code: 'EPX', en: 'Epoxy', es: 'Epóxico' },
  { code: 'UC', en: 'Urethane Cement', es: 'Cemento Uretano' },
  { code: 'PC', en: 'Polished Concrete', es: 'Concreto Pulido' },
  { code: 'SC', en: 'Sealed Concrete', es: 'Concreto Sellado' },
];

const WAGE_OPTIONS = ['Private', 'Prevailing wage', 'Davis-Bacon', 'Union'];
const TYPE_OPTIONS = ['New Construction', 'Renovation', 'Tenant Improvement'];

export function ProjectIntakePage({
  initialMode,
  onBackHome,
  onBrowseProjects,
  onViewPricing,
}: ProjectIntakePageProps) {
  const { lang, data, ui } = useLanguage();
  const isEs = lang === 'es';
  const { startSection, site } = data;

  const [activeTab, setActiveTab] = useState<'saved-search' | 'services'>(
    initialMode === 'project' || initialMode === 'services' ? 'services' : 'saved-search'
  );

  const [selectedScopes, setSelectedScopes] = useState<string[]>(['EPX', 'UC']);
  const [zipOrCity, setZipOrCity] = useState('');
  const [radiusMiles, setRadiusMiles] = useState<number>(
    LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles
  );
  const [selectedWages, setSelectedWages] = useState<string[]>(['Private', 'Prevailing wage']);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['New Construction', 'Renovation']);
  const [minDaysUntilDue, setMinDaysUntilDue] = useState<number>(5);
  const [email, setEmail] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveTab((prev) => (prev === 'saved-search' ? 'services' : 'saved-search'));
    }
  };

  const minRadius = LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles;
  const maxRadius = 300;
  const radiusPercent = ((radiusMiles - minRadius) / (maxRadius - minRadius)) * 100;

  const handleSaveSearch = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (selectedScopes.length === 0) {
      setFormError(isEs ? 'Selecciona al menos un alcance de recubrimiento.' : 'Select at least one floor-coating scope.');
      return;
    }
    if (!zipOrCity.trim()) {
      setFormError(isEs ? 'Ingresa un código postal o ciudad de California.' : 'Enter a California ZIP code or city.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(isEs ? 'Ingresa un correo electrónico válido.' : 'Enter a valid email address.');
      return;
    }
    setSavedNotice(
      isEs
        ? `Preferencias registradas (${zipOrCity.trim()}, radio ${radiusMiles} mi). Los correos semanales de los lunes a las 7 AM PT se activarán con las cuentas en la Fase 2.`
        : `Preferences recorded (${zipOrCity.trim()}, ${radiusMiles}-mile radius). Live Monday 7 AM Pacific digest emails activate with accounts in Phase 2.`
    );
  };

  return (
    <section
      aria-labelledby="start-page-heading"
      className="bg-background text-foreground pt-4 pb-14 lg:pt-6 lg:pb-20 min-h-[80vh]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-4 border-b border-border">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <button
            type="button"
            onClick={onBrowseProjects}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline transition-colors cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
            <span>{ui.browseActiveProjects}</span>
          </button>
        </div>

        <div
          className="mb-8 flex flex-wrap gap-3"
          role="tablist"
          aria-label="Start workflow mode"
          onKeyDown={handleTabKeyDown}
        >
          <button
            id="tab-saved-search"
            type="button"
            role="tab"
            aria-selected={activeTab === 'saved-search'}
            aria-controls="panel-saved-search"
            onClick={() => setActiveTab('saved-search')}
            className={`min-h-12 px-5 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
              activeTab === 'saved-search'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary'
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.06em] opacity-85">
              {isEs ? 'Gratis · Lunes 7 AM PT' : 'Free · Mondays 7 AM PT'}
            </div>
            <div className="text-sm font-bold">
              {isEs ? 'Guardar búsqueda y alertas semanales' : 'Save Search & Weekly Suggestions'}
            </div>
          </button>

          <button
            id="tab-services"
            type="button"
            role="tab"
            aria-selected={activeTab === 'services'}
            aria-controls="panel-services"
            onClick={() => setActiveTab('services')}
            className={`min-h-12 px-5 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
              activeTab === 'services'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary'
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.06em] opacity-85">
              {isEs ? 'Solo suscriptores · 1 crédito' : 'Subscribers only · 1 credit'}
            </div>
            <div className="text-sm font-bold">
              {isEs ? 'Servicios de suscriptor (Vista previa)' : 'Subscriber Services Preview'}
            </div>
          </button>
        </div>

        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="eyebrow text-primary block mb-2">{startSection.eyebrow}</span>
              <h1
                id="start-page-heading"
                className="display text-4xl sm:text-5xl text-foreground mb-3"
              >
                {startSection.headline}
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed text-pretty">
                {startSection.description}
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">
                  {startSection.phoneCard.eyebrow}
                </span>
                <span className="text-xs font-semibold text-primary">{startSection.phoneCard.badge}</span>
              </div>
              <a
                href={BRAND.phoneHref}
                className="display text-4xl text-primary hover:text-foreground transition-colors tabular-nums"
              >
                {BRAND.phoneDisplay}
              </a>
              <p className="text-xs text-muted-foreground">{site.deskHours}</p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            {activeTab === 'saved-search' ? (
              <form
                id="panel-saved-search"
                role="tabpanel"
                aria-labelledby="tab-saved-search"
                onSubmit={handleSaveSearch}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-5"
              >
                <div>
                  <span className="text-xs font-semibold text-primary">
                    {isEs ? 'Búsqueda guardada gratuita · California' : 'Free saved search · California'}
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-foreground">
                    {isEs ? 'Recibe leads cada lunes a las 7 AM PT' : 'Get weekly Monday 7 AM PT leads'}
                  </h2>
                </div>

                <div>
                  <span className="text-xs font-semibold text-muted-foreground block mb-2">
                    {isEs ? 'Alcances de recubrimiento' : 'Floor-coating scopes'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((opt) => {
                      const active = selectedScopes.includes(opt.code);
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleItem(selectedScopes, opt.code, setSelectedScopes)}
                          className={`min-h-11 sm:min-h-9 px-3.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors ${
                            active
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-foreground hover:border-primary'
                          }`}
                        >
                          {isEs ? opt.es : opt.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="saved-zip" className="text-xs font-semibold text-foreground block mb-1.5">
                      {isEs ? 'Código postal o ciudad en CA' : 'California ZIP code or city'}
                    </label>
                    <input
                      id="saved-zip"
                      type="text"
                      autoComplete="postal-code"
                      value={zipOrCity}
                      onChange={(e) => setZipOrCity(e.target.value)}
                      placeholder={isEs ? 'Ej. 95814 o Sacramento' : 'e.g. 95814 or Sacramento'}
                      className="w-full h-11 px-3.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:border-primary"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="saved-radius" className="text-xs font-semibold text-foreground">
                        {isEs ? 'Radio mínimo (≥ 75 mi)' : 'Search radius (min 75 mi)'}
                      </label>
                      <span className="font-mono text-xs font-bold text-primary tabular-nums">
                        {radiusMiles} mi
                      </span>
                    </div>
                    <input
                      id="saved-radius"
                      type="range"
                      min={minRadius}
                      max={maxRadius}
                      step={5}
                      value={radiusMiles}
                      aria-valuetext={`${radiusMiles} miles`}
                      onChange={(e) =>
                        setRadiusMiles(Math.max(minRadius, Number(e.target.value)))
                      }
                      style={{
                        background: `linear-gradient(to right, var(--primary) ${radiusPercent}%, var(--border) ${radiusPercent}%)`,
                      }}
                      className="plan-range mt-3 w-full"
                    />
                    <div className="relative mt-2 h-4 font-mono text-[10px] text-muted-foreground">
                      <span className="absolute left-0">75 mi min</span>
                      <span className="absolute left-[33.333%] -translate-x-1/2">150 mi</span>
                      <span className="absolute right-0">300 mi</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-semibold text-foreground block mb-2">
                      {isEs ? 'Tipos de salario' : 'Wage types'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {WAGE_OPTIONS.map((w) => {
                        const active = selectedWages.includes(w);
                        return (
                          <button
                            key={w}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleItem(selectedWages, w, setSelectedWages)}
                            className={`min-h-10 sm:min-h-8 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                              active
                                ? 'border-primary bg-primary/12 text-primary'
                                : 'border-border bg-background text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-foreground block mb-2">
                      {isEs ? 'Tipos de proyecto' : 'Project types'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {TYPE_OPTIONS.map((t) => {
                        const active = selectedTypes.includes(t);
                        return (
                          <button
                            key={t}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleItem(selectedTypes, t, setSelectedTypes)}
                            className={`min-h-10 sm:min-h-8 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                              active
                                ? 'border-primary bg-primary/12 text-primary'
                                : 'border-border bg-background text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="min-days" className="text-xs font-semibold text-foreground block mb-1.5">
                      {isEs ? 'Días mínimos antes del cierre' : 'Min days until bid due'}
                    </label>
                    <input
                      id="min-days"
                      type="number"
                      min={2}
                      max={60}
                      value={minDaysUntilDue}
                      onChange={(e) => setMinDaysUntilDue(Math.max(2, Number(e.target.value)))}
                      className="w-full h-11 px-3.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground tabular-nums focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="digest-email" className="text-xs font-semibold text-foreground block mb-1.5">
                      {isEs ? 'Correo para resumen semanal' : 'Email for Monday 7 AM PT digest'}
                    </label>
                    <input
                      id="digest-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="estimator@company.com"
                      className="w-full h-11 px-3.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:border-primary"
                    />
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-destructive">
                    {formError}
                  </p>
                )}

                {savedNotice && (
                  <div
                    role="status"
                    className="rounded-xl border border-primary/35 bg-primary/10 p-3.5 text-xs text-foreground flex items-start gap-2"
                  >
                    <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{savedNotice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="min-h-12 px-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer self-start"
                >
                  <span>
                    {isEs ? 'Guardar búsqueda semanal gratis' : 'Save free weekly search'}
                  </span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
              </form>
            ) : (
              <div
                id="panel-services"
                role="tabpanel"
                aria-labelledby="tab-services"
                className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 border-b border-border">
                  <span className="px-2.5 py-0.5 rounded-md bg-primary/12 text-primary text-xs font-semibold">
                    {isEs ? 'Solo suscriptores' : 'Subscribers only'}
                  </span>
                  <span className="font-mono text-xs font-semibold text-primary">
                    {isEs ? '1 crédito estándar · 2 si es extragrande' : '1 credit standard · 2 if extremely large'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                  <div className="p-6 flex flex-col gap-3">
                    <h2 className="text-xl font-bold tracking-[-0.02em] text-foreground">
                      {isEs ? 'Procesar mi proyecto' : 'Process my project'}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isEs
                        ? 'Envía tu propia invitación, planos y especificaciones para recibir el paquete completo de 6 entregables en 48 horas.'
                        : 'Submit your own bid invite, plans, and specifications to receive the full 6-part PlanPanther package in 48 hours.'}
                    </p>
                    <div className="pt-3 border-t border-border/70 text-xs text-foreground">
                      <div className="font-semibold mb-1.5">
                        {isEs ? 'Entradas requeridas:' : 'Required inputs:'}
                      </div>
                      <ul className="text-muted-foreground flex flex-col gap-1.5">
                        <li>• {isEs ? 'Planos arquitectónicos (PDF/ZIP)' : 'Architectural plans (PDF/ZIP)'}</li>
                        <li>• {isEs ? 'Especificaciones / leyenda de pisos' : 'Specifications / finish schedule'}</li>
                        <li>• {isEs ? 'Invitación o fecha de cierre' : 'Bid invite or due date'}</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col gap-3">
                    <h2 className="text-xl font-bold tracking-[-0.02em] text-foreground">
                      {isEs ? 'Plano y propuesta de visita' : 'Job-walk plan & proposal'}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isEs
                        ? 'Convierte tu recorrido en obra en un plano digital limpio más una plantilla de propuesta prellenada lista para enviar.'
                        : 'Turn a site walkthrough into a clean digital plan drawing plus a pre-filled proposal template ready for your client.'}
                    </p>
                    <div className="pt-3 border-t border-border/70 text-xs text-foreground">
                      <div className="font-semibold mb-1.5">
                        {isEs ? 'Entradas requeridas:' : 'Required inputs:'}
                      </div>
                      <ul className="text-muted-foreground flex flex-col gap-1.5">
                        <li>• {isEs ? 'Fotos de boceto a mano con medidas' : 'Hand-drawn sketch photos with dimensions'}</li>
                        <li>• {isEs ? 'Fotos de condiciones del sitio' : 'Site condition photos'}</li>
                        <li>• {isEs ? 'Notas de alcance y recubrimientos' : 'Scope & coating system notes'}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border bg-muted/45 px-6 py-4 text-xs text-foreground leading-relaxed flex flex-col gap-1.5">
                  <div>
                    <strong>{isEs ? 'Regla de 2 créditos (extremadamente grande):' : '2-credit extremely large rule:'}</strong>{' '}
                    {isEs
                      ? 'Aplica a proyectos de >100,000 pies², múltiples edificios, muchas salas separadas y múltiples alcances.'
                      : 'Applies to projects >100,000 sq ft, multiple buildings, many separate rooms, and multiple scopes.'}
                  </div>
                  <div>
                    <strong>{isEs ? 'Rondas de corrección:' : 'Correction rounds:'}</strong>{' '}
                    {isEs
                      ? 'Incluye hasta 2 rondas de corrección dentro de los 7 días posteriores a la entrega.'
                      : 'Includes up to 2 correction rounds within 7 days of delivery.'}
                  </div>
                </div>

                <div className="border-t border-border px-6 py-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onViewPricing?.()}
                    className="min-h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{isEs ? 'Ver planes de suscripción' : 'View subscription plans'}</span>
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onBrowseProjects}
                    className="glass-button min-h-11 px-5 rounded-full text-foreground text-sm font-semibold hover:text-primary transition-colors cursor-pointer"
                  >
                    {isEs ? 'Explorar tienda CA' : 'Browse CA Store'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
