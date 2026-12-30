import { useState, type FormEvent } from 'react';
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
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <button
            type="button"
            onClick={onBrowseProjects}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline transition-colors cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
            <span>{ui.browseActiveProjects}</span>
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-3" role="tablist" aria-label="Start workflow mode">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'saved-search'}
            onClick={() => setActiveTab('saved-search')}
            className={`px-5 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
              activeTab === 'saved-search'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary'
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.06em] opacity-85">
              {isEs ? 'GRATIS · LUNES 7 AM PT' : 'FREE · MONDAYS 7 AM PT'}
            </div>
            <div className="text-sm font-bold">
              {isEs ? 'Guardar búsqueda y alertas semanales' : 'Save Search & Weekly Suggestions'}
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'services'}
            onClick={() => setActiveTab('services')}
            className={`px-5 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
              activeTab === 'services'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary'
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.06em] opacity-85">
              {isEs ? 'SOLO SUSCRIPTORES · 1 CRÉDITO' : 'SUBSCRIBERS ONLY · 1 CREDIT'}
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

            <div className="bg-card border border-border border-t-2 border-t-primary rounded-xl p-6 shadow-xs flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted-foreground">
                  {startSection.phoneCard.eyebrow}
                </span>
                <span className="eyebrow text-primary">{startSection.phoneCard.badge}</span>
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
                onSubmit={handleSaveSearch}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sheet flex flex-col gap-5"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                    {isEs ? 'BÚSQUEDA GUARDADA GRATUITA · CALIFORNIA' : 'FREE SAVED SEARCH · CALIFORNIA'}
                  </span>
                  <h2 className="display text-3xl text-foreground mt-1">
                    {isEs ? 'RECIBE LEADS CADA LUNES A LAS 7 AM PT.' : 'GET WEEKLY MONDAY 7 AM PT LEADS.'}
                  </h2>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.05em] text-muted-foreground block mb-2">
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
                          className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors ${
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
                      value={zipOrCity}
                      onChange={(e) => setZipOrCity(e.target.value)}
                      placeholder={isEs ? 'Ej. 95814 o Sacramento' : 'e.g. 95814 or Sacramento'}
                      className="w-full h-11 px-3.5 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-primary"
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
                      min={LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles}
                      max={300}
                      step={5}
                      value={radiusMiles}
                      onChange={(e) =>
                        setRadiusMiles(
                          Math.max(
                            LAUNCH_FLAGS.geography.minSavedSearchRadiusMiles,
                            Number(e.target.value)
                          )
                        )
                      }
                      className="w-full accent-[#0071B6] cursor-pointer mt-2"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                      <span>75 mi min</span>
                      <span>150 mi</span>
                      <span>300 mi</span>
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
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                              active
                                ? 'border-primary bg-accent text-primary'
                                : 'border-border bg-background text-muted-foreground'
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
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                              active
                                ? 'border-primary bg-accent text-primary'
                                : 'border-border bg-background text-muted-foreground'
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
                      className="w-full h-11 px-3.5 rounded-md border border-border bg-background text-sm text-foreground tabular-nums focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="digest-email" className="text-xs font-semibold text-foreground block mb-1.5">
                      {isEs ? 'Correo para resumen semanal' : 'Email for Monday 7 AM PT digest'}
                    </label>
                    <input
                      id="digest-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="estimator@company.com"
                      className="w-full h-11 px-3.5 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-primary"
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
                    className="rounded-lg border border-primary/35 bg-accent/50 p-3.5 text-xs text-foreground flex items-start gap-2"
                  >
                    <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{savedNotice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="h-12 px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer self-start"
                >
                  <span>
                    {isEs ? 'Guardar búsqueda semanal gratis' : 'Save free weekly search'}
                  </span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
              </form>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sheet flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-sm bg-[#FEF08A] text-[#07101A] font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
                      {isEs ? 'SOLO SUSCRIPTORES' : 'SUBSCRIBERS ONLY'}
                    </span>
                    <span className="font-mono text-xs font-semibold text-primary">
                      {isEs ? '1 crédito estándar · 2 si es extragrande' : '1 credit standard · 2 if extremely large'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border bg-background p-5 flex flex-col gap-2.5">
                      <h2 className="display text-2xl text-foreground">
                        {isEs ? 'PROCESAR MI PROYECTO' : 'PROCESS MY PROJECT'}
                      </h2>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {isEs
                          ? 'Envía tu propia invitación, planos y especificaciones para recibir el paquete completo de 6 entregables en 48 horas.'
                          : 'Submit your own bid invite, plans, and specifications to receive the full 6-part PlanPanther package in 48 hours.'}
                      </p>
                      <div className="pt-2 border-t border-border text-xs text-foreground">
                        <div className="font-semibold mb-1">
                          {isEs ? 'Entradas requeridas:' : 'Required inputs:'}
                        </div>
                        <ul className="text-muted-foreground flex flex-col gap-1">
                          <li>• {isEs ? 'Planos arquitectónicos (PDF/ZIP)' : 'Architectural plans (PDF/ZIP)'}</li>
                          <li>• {isEs ? 'Especificaciones / leyenda de pisos' : 'Specifications / finish schedule'}</li>
                          <li>• {isEs ? 'Invitación o fecha de cierre' : 'Bid invite or due date'}</li>
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border bg-background p-5 flex flex-col gap-2.5">
                      <h2 className="display text-2xl text-foreground">
                        {isEs ? 'PLANO Y PROPUESTA DE VISITA' : 'JOB-WALK PLAN & PROPOSAL'}
                      </h2>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {isEs
                          ? 'Convierte tu recorrido en obra en un plano digital limpio más una plantilla de propuesta prellenada lista para enviar.'
                          : 'Turn a site walkthrough into a clean digital plan drawing plus a pre-filled proposal template ready for your client.'}
                      </p>
                      <div className="pt-2 border-t border-border text-xs text-foreground">
                        <div className="font-semibold mb-1">
                          {isEs ? 'Entradas requeridas:' : 'Required inputs:'}
                        </div>
                        <ul className="text-muted-foreground flex flex-col gap-1">
                          <li>• {isEs ? 'Fotos de boceto a mano con medidas' : 'Hand-drawn sketch photos with dimensions'}</li>
                          <li>• {isEs ? 'Fotos de condiciones del sitio' : 'Site condition photos'}</li>
                          <li>• {isEs ? 'Notas de alcance y recubrimientos' : 'Scope & coating system notes'}</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-primary/25 bg-accent/35 p-4 text-xs text-foreground leading-relaxed flex flex-col gap-1.5">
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

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onViewPricing?.()}
                      className="h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>{isEs ? 'Ver planes de suscripción' : 'View subscription plans'}</span>
                      <ArrowRightIcon className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onBrowseProjects}
                      className="h-11 px-5 rounded-md border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      {isEs ? 'Explorar tienda CA' : 'Browse CA Store'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
