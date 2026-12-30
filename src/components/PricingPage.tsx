import { useMemo, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon, CheckIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface PricingPageProps {
  onBrowseProjects: () => void;
  onStartSearch: () => void;
  onSignIn: () => void;
  onBackHome: () => void;
}

type CalcSize = 'small' | 'medium' | 'large' | 'mixed';

interface SubscriptionTier {
  id: 'level1' | 'level2' | 'level3';
  nameEn: string;
  nameEs: string;
  creditsPerMonth: number;
  monthlyPrice: number;
  termTotal: number;
  perProject: number;
  extraCreditPrice: number;
  popular?: boolean;
}

const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'level1',
    nameEn: 'Level 1',
    nameEs: 'Nivel 1',
    creditsPerMonth: 2,
    monthlyPrice: 300,
    termTotal: 900,
    perProject: 150,
    extraCreditPrice: 130,
  },
  {
    id: 'level2',
    nameEn: 'Level 2',
    nameEs: 'Nivel 2',
    creditsPerMonth: 4,
    monthlyPrice: 500,
    termTotal: 1500,
    perProject: 125,
    extraCreditPrice: 115,
    popular: true,
  },
  {
    id: 'level3',
    nameEn: 'Level 3',
    nameEs: 'Nivel 3',
    creditsPerMonth: 8,
    monthlyPrice: 800,
    termTotal: 2400,
    perProject: 100,
    extraCreditPrice: 100,
  },
];

const CASH_UNIT_PRICE: Record<CalcSize, number> = {
  small: 150,
  medium: 200,
  large: 275,
  mixed: Math.round((150 + 200 + 275) / 3),
};

export function PricingPage({
  onBrowseProjects,
  onStartSearch,
  onSignIn,
  onBackHome,
}: PricingPageProps) {
  const { lang, ui, data } = useLanguage();
  const isEs = lang === 'es';
  const snapshot = data.pricingSnapshot;

  const [jobsPerMonth, setJobsPerMonth] = useState<number>(4);
  const [typicalSize, setTypicalSize] = useState<CalcSize>('medium');

  const calc = useMemo(() => {
    const cashMonthly = jobsPerMonth * CASH_UNIT_PRICE[typicalSize];

    const tierOptions = SUBSCRIPTION_TIERS.map((tier) => {
      const extraNeeded = Math.max(0, jobsPerMonth - tier.creditsPerMonth);
      const subMonthly = tier.monthlyPrice + extraNeeded * tier.extraCreditPrice;
      return { tier, extraNeeded, subMonthly };
    });

    const best = tierOptions.reduce((min, curr) =>
      curr.subMonthly < min.subMonthly ? curr : min
    );

    const monthlySavings = Math.max(0, cashMonthly - best.subMonthly);
    const termSavings = monthlySavings * 3;
    const isSmallParity = typicalSize === 'small' && jobsPerMonth <= 2;

    return {
      cashMonthly,
      best,
      monthlySavings,
      termSavings,
      isSmallParity,
    };
  }, [jobsPerMonth, typicalSize]);

  return (
    <div className="bg-background min-h-[80vh] pb-16 lg:pb-24">
      <section className="border-b border-border pt-4 pb-10 lg:pt-6 lg:pb-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <div className="mx-auto w-full max-w-[920px]">
            <h1 className="text-center text-[36px] font-semibold tracking-[-0.04em] text-foreground sm:text-[44px]">
              {snapshot.headline}
            </h1>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <article className="flex min-h-[420px] flex-col rounded-[28px] bg-muted px-7 py-8 sm:px-8">
                <p className="text-[18px] font-semibold text-foreground">{snapshot.free.name}</p>
                <p className="mt-4 text-[52px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                  {snapshot.free.price}
                </p>
                <ul className="mt-8 flex flex-col gap-3.5">
                  {snapshot.free.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-foreground">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#22c55e]" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onBrowseProjects}
                  className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full bg-card text-[15px] font-semibold text-foreground shadow-sm hover:bg-background transition-colors cursor-pointer"
                >
                  {snapshot.free.cta}
                </button>
              </article>

              <article className="flex min-h-[420px] flex-col rounded-[28px] border-2 border-primary bg-card px-7 py-8 sm:px-8">
                <p className="text-[18px] font-semibold text-foreground">{snapshot.paid.name}</p>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-[52px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                    {snapshot.paid.price}
                  </span>
                  <span className="text-[15px] text-muted-foreground">{snapshot.paid.priceNote}</span>
                </p>
                <ul className="mt-8 flex flex-col gap-3.5">
                  {snapshot.paid.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-foreground">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#22c55e]" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => document.getElementById('subscription-levels')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-[15px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
                >
                  {snapshot.paid.cta}
                </button>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-10 lg:pt-14 flex flex-col gap-14">
        {/* 1. 3 Subscription Levels */}
        <section id="subscription-levels" aria-labelledby="sub-tiers-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="eyebrow text-primary block mb-1.5">
                {isEs ? 'PLANES DE SUSCRIPCIÓN (PLAZO DE 3 MESES)' : 'SUBSCRIPTION LEVELS (3-MONTH TERMS)'}
              </span>
              <h2 id="sub-tiers-heading" className="display text-3xl sm:text-4xl text-foreground">
                {isEs ? '1 CRÉDITO DESBLOQUEA CUALQUIER PROYECTO ELEGIBLE.' : '1 CREDIT UNLOCKS ANY ELIGIBLE PROJECT.'}
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {isEs
                ? 'Sin importar el tamaño · Acceso a servicios de suscriptor'
                : 'Any project size · Unlocks subscriber-only services'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUBSCRIPTION_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`rounded-[28px] border-2 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                  tier.popular ? 'border-primary bg-card' : 'border-transparent bg-muted'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="display text-3xl text-foreground">
                      {isEs ? tier.nameEs : tier.nameEn}
                    </span>
                    {tier.popular && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-semibold uppercase tracking-[0.06em]">
                        {isEs ? 'Más popular' : 'Most Popular'}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="display text-5xl text-foreground">${tier.monthlyPrice}</span>
                      <span className="text-sm text-muted-foreground">
                        {isEs ? '/ mes' : '/ mo'}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-primary font-semibold mt-1 tabular-nums">
                      {tier.creditsPerMonth} {isEs ? 'créditos/mes' : 'credits/mo'} · ${tier.perProject}/
                      {isEs ? 'proyecto' : 'project'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 tabular-nums">
                      ${tier.termTotal.toLocaleString()}{' '}
                      {isEs ? 'por plazo de 3 meses' : 'per 3-month term'}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-border flex flex-col gap-2.5 text-sm text-foreground/90">
                    <li className="flex items-start gap-2">
                      <CheckIcon className="size-4 text-[#22c55e] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isEs
                          ? `Créditos extra: $${tier.extraCreditPrice} c/u (expiran en 1 mes)`
                          : `Extra credits: $${tier.extraCreditPrice} each (expire 1 month after purchase)`}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="size-4 text-[#22c55e] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isEs
                          ? 'Desbloquea proyectos Pequeños, Medianos o Grandes por 1 crédito'
                          : 'Unlock Small, Medium, or Large store projects for 1 credit'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="size-4 text-[#22c55e] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isEs
                          ? 'Incluye acceso a Procesar mi proyecto y Plano y propuesta de visita'
                          : 'Unlocks Process my project & Job-walk plan and proposal'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckIcon className="size-4 text-[#22c55e] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isEs
                          ? 'Acceso permanente en Mis Proyectos + adendas y postores gratis'
                          : 'Permanent My Projects access + free addenda & bidder updates'}
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onSignIn}
                  className={`h-12 w-full rounded-full text-[15px] font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                    tier.popular
                      ? 'bg-primary text-primary-foreground hover:opacity-92'
                      : 'bg-card text-foreground shadow-sm hover:bg-background'
                  }`}
                >
                  <span>{isEs ? 'Elegir plan (Fase 2)' : 'Select plan (Phase 2)'}</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* Billing, Rollover & Extra Credits Rules */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                {isEs ? 'REGLAS DE PLAZO Y FACTURACIÓN' : '3-MONTH TERM & BILLING RULES'}
              </span>
              <ul className="text-sm text-muted-foreground flex flex-col gap-1.5 leading-relaxed">
                <li>
                  •{' '}
                  {isEs
                    ? 'Plazos de 3 meses no cancelables una vez iniciados. Renovación cancelable hasta 30 días antes de la fecha de renovación.'
                    : '3-month terms are non-cancellable once started. Renewal can be cancelled up to 30 days before the renewal date.'}
                </li>
                <li>
                  •{' '}
                  {isEs
                    ? 'Primer cobro al registrarte (mes completo, sin prorrateo), luego cobro automático el día 1 de cada mes.'
                    : 'First charge at sign-up (full first month, non-prorated), then billed automatically on the 1st of each month.'}
                </li>
                <li>
                  •{' '}
                  {isEs
                    ? 'Los créditos mensuales vencen a las 11:59 PM hora del Pacífico al final del mes. Si te registras en los últimos 10 días del mes, hasta 3 créditos sin usar pasan al mes 2.'
                    : 'Monthly credits expire at 11:59 PM Pacific at month end. If you sign up in the last 10 days of the month, up to 3 unused credits roll over into month 2.'}
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                {isEs ? 'CRÉDITOS EXTRA Y SERVICIOS A PEDIDO' : 'EXTRA CREDITS & CLIENT-REQUESTED SERVICES'}
              </span>
              <ul className="text-sm text-muted-foreground flex flex-col gap-1.5 leading-relaxed">
                <li>
                  •{' '}
                  {isEs
                    ? 'Créditos extra ($130 / $115 / $100 según nivel) disponibles solo para suscriptores activos; expiran 1 mes después de la compra y siempre se usa primero el crédito más próximo a vencer.'
                    : 'Extra credits ($130 / $115 / $100 by tier) are for subscribers only, expire 1 month after purchase, and the closest-to-expiring credit is always used first.'}
                </li>
                <li>
                  •{' '}
                  {isEs
                    ? 'Procesar mi proyecto y Plano y propuesta de visita: solo suscriptores · 1 crédito estándar · 2 créditos si es extremadamente grande (>100,000 pies², múltiples edificios, muchas salas separadas y múltiples alcances) · hasta 2 rondas de corrección en 7 días.'
                    : 'Process my project & Job-walk plan and proposal: subscribers only · 1 credit standard · 2 credits if extremely large (>100,000 sq ft, multiple buildings, many separate rooms, multiple scopes) · up to 2 correction rounds within 7 days.'}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 2. Interactive Plan Calculator */}
        <section
          aria-labelledby="calculator-heading"
          className="rounded-[24px] border border-border bg-card p-6 sm:p-8 shadow-sheet"
        >
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
              <div>
                <span className="eyebrow text-primary block mb-1.5">
                  {isEs ? 'CALCULADORA INTERACTIVA' : 'INTERACTIVE PLAN CALCULATOR'}
                </span>
                <h2 id="calculator-heading" className="display text-3xl sm:text-4xl text-foreground">
                  {isEs ? 'COMPARA EFECTIVO VS. SUSCRIPCIÓN.' : 'COMPARE CASH VS. SUBSCRIPTION.'}
                </h2>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label htmlFor="calc-jobs" className="text-sm font-semibold text-foreground">
                    {isEs ? 'Proyectos cotizados por mes' : 'Jobs bid per month'}
                  </label>
                  <span className="font-mono text-lg font-bold text-primary tabular-nums">
                    {jobsPerMonth} {isEs ? 'proyectos/mes' : 'jobs/mo'}
                  </span>
                </div>
                <input
                  id="calc-jobs"
                  type="range"
                  min={1}
                  max={12}
                  value={jobsPerMonth}
                  onChange={(e) => setJobsPerMonth(Number(e.target.value))}
                  className="w-full accent-[#0071B6] cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[11px] text-muted-foreground mt-1">
                  <span>1</span>
                  <span>4</span>
                  <span>8</span>
                  <span>12</span>
                </div>
              </div>

              <div>
                <span className="text-sm font-semibold text-foreground block mb-2.5">
                  {isEs ? 'Tamaño típico de proyecto' : 'Typical project size'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Typical project size">
                  {(
                    [
                      { key: 'small', label: isEs ? 'Pequeño ($150)' : 'Small ($150)' },
                      { key: 'medium', label: isEs ? 'Mediano ($200)' : 'Medium ($200)' },
                      { key: 'large', label: isEs ? 'Grande ($275)' : 'Large ($275)' },
                      { key: 'mixed', label: isEs ? 'Mixto (~$208)' : 'Mixed (~$208)' },
                    ] as const
                  ).map((opt) => {
                    const active = typicalSize === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTypicalSize(opt.key)}
                        className={`px-3 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 rounded-2xl bg-ink text-ink-foreground p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-ink-border">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-primary-bright">
                  {isEs ? 'RECOMENDACIÓN' : 'RECOMMENDED TIER'}
                </span>
                <span className="px-2.5 py-0.5 rounded-sm bg-[#FEF08A] text-[#07101A] font-mono text-xs font-bold">
                  {isEs ? calc.best.tier.nameEs : calc.best.tier.nameEn}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-ink-surface border border-ink-border p-4 flex flex-col justify-between min-h-[108px]">
                  <span className="font-mono text-[10px] uppercase text-ink-muted block mb-1">
                    {isEs ? 'PAGO EN EFECTIVO / MES' : 'PAY-PER-PROJECT CASH / MO'}
                  </span>
                  <span className="display text-3xl sm:text-4xl text-ink-foreground tabular-nums">
                    ${calc.cashMonthly.toLocaleString()}
                  </span>
                  <span className="block font-mono text-[10px] text-ink-muted mt-1">
                    {isEs ? 'Sin suscripción' : 'No subscription'}
                  </span>
                </div>
                <div className="rounded-lg bg-ink-surface border border-primary-bright/50 p-4 flex flex-col justify-between min-h-[108px]">
                  <span className="font-mono text-[10px] uppercase text-primary-bright block mb-1">
                    {isEs ? 'CON SUSCRIPCIÓN / MES' : 'WITH SUBSCRIPTION / MO'}
                  </span>
                  <span className="display text-3xl sm:text-4xl text-primary-bright tabular-nums">
                    ${calc.best.subMonthly.toLocaleString()}
                  </span>
                  <span className="block font-mono text-[10px] text-ink-muted mt-1 truncate">
                    {calc.best.extraNeeded > 0
                      ? isEs
                        ? `+${calc.best.extraNeeded} crédito(s) extra @ $${calc.best.tier.extraCreditPrice}`
                        : `+${calc.best.extraNeeded} extra credit(s) @ $${calc.best.tier.extraCreditPrice}`
                      : isEs
                        ? `${calc.best.tier.creditsPerMonth} créditos incluidos`
                        : `${calc.best.tier.creditsPerMonth} plan credits included`}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-ink-border bg-ink-surface/70 p-4 text-sm min-h-[82px] flex items-center">
                {calc.isSmallParity ? (
                  <p className="text-ink-foreground/90 text-xs leading-relaxed">
                    {isEs
                      ? 'En proyectos Pequeños (1–2/mes), Nivel 1 iguala el efectivo a $150/proyecto, pero te da descuento en Medianos/Grandes y desbloquea créditos extra ($130) y servicios exclusivos para suscriptores.'
                      : 'On Small projects (1–2/mo), Level 1 matches Small cash at $150/project while discounting Medium/Large jobs and unlocking $130 extra credits plus subscriber-only services.'}
                  </p>
                ) : (
                  <div className="w-full flex flex-wrap items-center justify-between gap-2">
                    <span className="text-ink-muted">
                      {isEs ? 'Ahorro estimado:' : 'Estimated savings:'}
                    </span>
                    <span className="font-mono font-bold text-[#FEF08A] tabular-nums">
                      ${calc.monthlySavings.toLocaleString()}/mo · $
                      {calc.termSavings.toLocaleString()} / 3-mo term
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onBrowseProjects}
                  className="flex-1 h-11 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isEs ? 'Explorar tienda CA' : 'Browse CA Store'}</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onStartSearch}
                  className="h-11 px-4 rounded-md border border-ink-border text-ink-foreground text-sm font-semibold hover:border-primary-bright transition-colors cursor-pointer"
                >
                  {isEs ? 'Guardar búsqueda gratis' : 'Save free search'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Non-Subscriber Cash Pricing Tiers */}
        <section aria-labelledby="cash-tiers-heading">
          <div className="mb-6">
            <span className="eyebrow text-primary block mb-1.5">
              {isEs ? 'SIN SUSCRIPCIÓN · PAGO POR PROYECTO' : 'NON-SUBSCRIBERS · PAY-PER-PROJECT CASH'}
            </span>
            <h2 id="cash-tiers-heading" className="display text-3xl sm:text-4xl text-foreground">
              {isEs ? 'TARIFAS PUBLICADAS POR TAMAÑO.' : 'POSTED CASH TIERS BY PROJECT SIZE.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tier: isEs ? 'Pequeño' : 'Small',
                price: '$150',
                criteria: isEs ? 'Hasta 20,000 pies²' : 'Up to 20,000 sq ft',
              },
              {
                tier: isEs ? 'Mediano' : 'Medium',
                price: '$200',
                criteria: isEs
                  ? 'Más de 20,000 pies² + múltiples alcances'
                  : 'Over 20,000 sq ft + multiple scopes',
              },
              {
                tier: isEs ? 'Grande' : 'Large',
                price: '$275',
                criteria: isEs
                  ? 'Más de 100,000 pies² + múltiples alcances'
                  : 'Over 100,000 sq ft + multiple scopes',
              },
            ].map((item) => (
              <div
                key={item.tier}
                className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-2 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="display text-2xl text-foreground">{item.tier}</span>
                  <span className="display text-4xl text-primary tabular-nums">{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.criteria}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-primary/25 bg-accent/40 px-5 py-3.5 flex items-start gap-2.5 text-sm text-foreground">
            <CheckCircleIcon className="size-4.5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {isEs
                ? `Un proyecto que cumpla solo una condición de un nivel cae automáticamente al nivel inferior. Confirmado por ${BRAND.name} antes de publicar.`
                : `A project meeting only one condition of a tier falls into the tier below. Confirmed by ${BRAND.name} before publishing.`}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
