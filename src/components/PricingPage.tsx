import { useMemo, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ChevronDownIcon, StarIcon } from './Icons';
import { PlanAgreementModal, type SubscriptionTierSummary } from './PlanAgreementModal';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface PricingPageProps {
  onBrowseProjects: () => void;
  onStartSearch: () => void;
  onSignIn: () => void;
  onBackHome: () => void;
}

type CalcSize = 'small' | 'medium' | 'large' | 'mixed';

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
  const pricing = data.pricingPage;
  const level0 = pricing.level0;
  const subscriptionTiers = pricing.levels;

  const [jobsPerMonth, setJobsPerMonth] = useState<number>(4);
  const [typicalSize, setTypicalSize] = useState<CalcSize>('medium');
  const [rulesExpanded, setRulesExpanded] = useState(false);
  const [selectedTier, setSelectedTier] = useState<SubscriptionTierSummary | null>(null);

  const calc = useMemo(() => {
    const cashUnit = CASH_UNIT_PRICE[typicalSize];
    const cashMonthly = jobsPerMonth * cashUnit;

    const tierOptions = subscriptionTiers.map((tier) => {
      const extraNeeded = Math.max(0, jobsPerMonth - tier.creditsPerMonth);
      const subMonthly = tier.monthlyPrice + extraNeeded * tier.extraCreditPrice;
      return { tier, extraNeeded, subMonthly };
    });

    const best = tierOptions.reduce((min, curr) =>
      curr.subMonthly < min.subMonthly ? curr : min
    );

    const monthlySavings = Math.max(0, cashMonthly - best.subMonthly);
    const termSavings = monthlySavings * 3;
    const effectivePerJob = Math.round(best.subMonthly / jobsPerMonth);
    const savePerJob = Math.max(0, cashUnit - effectivePerJob);
    const isSmallParity = typicalSize === 'small' && jobsPerMonth <= 2;

    return {
      cashUnit,
      cashMonthly,
      best,
      monthlySavings,
      termSavings,
      effectivePerJob,
      savePerJob,
      isSmallParity,
    };
  }, [jobsPerMonth, typicalSize, subscriptionTiers]);

  const cashTiers = [
    {
      key: 'small' as const,
      tier: isEs ? 'Pequeño' : 'Small',
      price: '$150',
      criteria: isEs ? 'Hasta 20,000 pies²' : 'Up to 20,000 sq ft',
    },
    {
      key: 'medium' as const,
      tier: isEs ? 'Mediano' : 'Medium',
      price: '$200',
      criteria: isEs
        ? 'Más de 20,000 pies² + múltiples alcances'
        : 'Over 20,000 sq ft + multiple scopes',
    },
    {
      key: 'large' as const,
      tier: isEs ? 'Grande' : 'Large',
      price: '$275',
      criteria: isEs
        ? 'Más de 100,000 pies² + múltiples alcances'
        : 'Over 100,000 sq ft + multiple scopes',
    },
  ];

  const handleSelectCashRate = (size: 'small' | 'medium' | 'large') => {
    setTypicalSize(size);
    document.getElementById('plan-calculator')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="bg-background min-h-[80vh] pb-16 lg:pb-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-4 lg:pt-6 flex flex-col gap-16 lg:gap-20">
        <section id="subscription-levels" aria-labelledby="sub-tiers-heading">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-11 items-center gap-2 pr-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <div className="mx-auto mb-10 max-w-[780px] text-center">
            <h1
              id="sub-tiers-heading"
              className="text-[36px] font-semibold tracking-[-0.04em] text-foreground sm:text-[44px]"
            >
              {pricing.levelsHeadline}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {pricing.levelsNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <article className="flex min-h-[460px] flex-col rounded-[24px] bg-muted px-6 py-7 sm:px-7">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-[18px] font-semibold text-foreground">{level0.name}</h2>
                <span className="text-[12px] font-medium text-muted-foreground">
                  {level0.badge}
                </span>
              </div>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[48px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                  {level0.price}
                </span>
                <span className="text-[14px] text-muted-foreground">{pricing.perMonth}</span>
              </p>
              <p className="mt-3 text-[14px] text-muted-foreground">{level0.summary}</p>
              <p className="mt-1 text-[14px] text-muted-foreground">{level0.subNote}</p>
              <ul className="mt-7 mb-6 flex flex-col gap-3">
                {level0.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onBrowseProjects}
                className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-card text-[14px] font-semibold text-foreground hover:bg-background active:scale-[0.99] transition-all"
              >
                {level0.cta}
              </button>
            </article>

            {subscriptionTiers.map((tier) => (
              <article
                key={tier.id}
                className={`relative overflow-hidden flex min-h-[460px] flex-col rounded-[24px] px-6 py-7 sm:px-7 ${
                  tier.featured
                    ? 'border-2 border-primary bg-card shadow-[0_18px_40px_-20px_rgba(0,113,182,0.28)] md:-translate-y-1.5'
                    : 'bg-muted'
                }`}
              >
                {tier.featured && (
                  <span className="absolute top-0 right-0 inline-flex items-center gap-1.5 rounded-bl-2xl bg-primary px-3.5 py-1.5 text-[12px] font-semibold text-primary-foreground">
                    <StarIcon className="size-3.5" aria-hidden="true" />
                    <span>{isEs ? 'Popular' : 'Popular'}</span>
                  </span>
                )}
                <h2 className="text-[18px] font-semibold text-foreground">{tier.name}</h2>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-[48px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                    ${tier.monthlyPrice}
                  </span>
                  <span className="text-[14px] text-muted-foreground">{pricing.perMonth}</span>
                </p>
                <p className="mt-3 text-[14px] text-muted-foreground tabular-nums">
                  {tier.creditsPerMonth} {pricing.creditsLabel} · ${tier.perProject} {pricing.perProjectLabel}
                </p>
                <p className="mt-1 text-[14px] text-muted-foreground tabular-nums">
                  ${tier.termTotal.toLocaleString()} {pricing.termLabel}
                </p>
                <ul className="mt-7 mb-6 flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`mt-auto inline-flex h-12 w-full items-center justify-center rounded-full text-[14px] font-semibold active:scale-[0.99] transition-all cursor-pointer ${
                    tier.featured
                      ? 'bg-primary text-primary-foreground hover:opacity-92'
                      : 'border border-border bg-card text-foreground hover:bg-background'
                  }`}
                >
                  {pricing.selectPlan}
                </button>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-card overflow-hidden">
            <button
              type="button"
              aria-expanded={rulesExpanded}
              onClick={() => setRulesExpanded((open) => !open)}
              className="flex min-h-12 w-full flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-muted/50 transition-colors"
            >
              <span className="text-sm text-muted-foreground">
                {pricing.rulesSummary}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary shrink-0">
                <span>{rulesExpanded ? pricing.hideRules : pricing.readRules}</span>
                <ChevronDownIcon
                  className={`size-4 transition-transform duration-200 ${rulesExpanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </button>

            {rulesExpanded && (
              <div className="grid grid-cols-1 gap-6 border-t border-border px-5 py-5 lg:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[13px] font-semibold text-foreground">
                    {pricing.billingTitle}
                  </h3>
                  <ul className="text-sm text-muted-foreground flex flex-col gap-1.5 leading-relaxed">
                    {pricing.billingItems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-[13px] font-semibold text-foreground">
                    {pricing.creditsTitle}
                  </h3>
                  <ul className="text-sm text-muted-foreground flex flex-col gap-1.5 leading-relaxed">
                    {pricing.creditsItems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        <section
          id="plan-calculator"
          aria-labelledby="calculator-heading"
          className="overflow-hidden rounded-[24px] border border-border bg-card shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] divide-y lg:divide-y-0 lg:divide-x divide-border">
            <div className="p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-9">
              <div>
                <SectionTitle
                  sectionId="plan-calculator"
                  label={isEs ? 'Estimador de plan' : 'Plan estimator'}
                />
                <h2
                  id="calculator-heading"
                  className="mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-foreground"
                >
                  {isEs ? 'Compara efectivo vs. suscripción.' : 'Compare cash vs. subscription.'}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-xl">
                  {isEs
                    ? 'Calcula tu gasto mensual estimado según cuántos proyectos cotizas en California y su alcance típico.'
                    : 'Estimate your monthly spend based on how many California bids you pursue and their typical scope size.'}
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <label htmlFor="calc-jobs" className="text-[14.5px] font-semibold text-foreground">
                    {isEs ? 'Proyectos cotizados por mes' : 'Jobs bid per month'}
                  </label>
                  <span className="text-[24px] font-bold tracking-[-0.03em] text-foreground tabular-nums">
                    {jobsPerMonth === 12 ? '12+' : jobsPerMonth}{' '}
                    <span className="text-[14px] font-normal text-muted-foreground">
                      {isEs ? 'proyectos / mes' : jobsPerMonth === 1 ? 'job / mo' : 'jobs / mo'}
                    </span>
                  </span>
                </div>

                <div className="flex min-h-10 items-center">
                  <input
                    id="calc-jobs"
                    type="range"
                    min={1}
                    max={12}
                    value={jobsPerMonth}
                    aria-valuetext={`${jobsPerMonth === 12 ? '12+' : jobsPerMonth} ${isEs ? 'proyectos por mes' : 'jobs per month'}`}
                    onChange={(e) => setJobsPerMonth(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${((jobsPerMonth - 1) / 11) * 100}%, var(--border) ${((jobsPerMonth - 1) / 11) * 100}%, var(--border) 100%)`,
                    }}
                    className="plan-range w-full cursor-pointer"
                  />
                </div>

                <div className="relative mx-[10px] mt-0.5 h-10 text-[11.5px] text-muted-foreground tabular-nums">
                  {Array.from({ length: 12 }, (_, idx) => {
                    const val = idx + 1;
                    const active = jobsPerMonth === val;
                    const pct = (idx / 11) * 100;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setJobsPerMonth(val)}
                        style={{ left: `${pct}%` }}
                        aria-label={`${val === 12 ? '12+' : val} ${isEs ? 'proyectos por mes' : 'jobs per month'}`}
                        className="group absolute top-0 -translate-x-1/2 flex min-h-10 min-w-7 flex-col items-center justify-start gap-1.5 py-1 cursor-pointer focus-visible:rounded-md"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-px transition-colors ${
                            active ? 'bg-primary' : 'bg-border group-hover:bg-muted-foreground'
                          }`}
                        />
                        <span
                          className={`leading-none transition-colors ${
                            active
                              ? 'font-bold text-primary'
                              : 'font-medium text-muted-foreground group-hover:text-foreground'
                          }`}
                        >
                          {val === 12 ? '12+' : val}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[14.5px] font-semibold text-foreground block mb-3">
                  {isEs ? 'Tamaño típico de proyecto' : 'Typical project size'}
                </span>
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl border border-border/80 bg-muted/60 p-1.5"
                  role="group"
                  aria-label={isEs ? 'Tamaño típico de proyecto' : 'Typical project size'}
                >
                  {(
                    [
                      {
                        key: 'small',
                        label: isEs ? 'Pequeño' : 'Small',
                        detail: isEs ? 'Hasta 20k SF · $150' : 'Up to 20k sq ft · $150',
                      },
                      {
                        key: 'medium',
                        label: isEs ? 'Mediano' : 'Medium',
                        detail: isEs ? '20k–100k SF · $200' : '20k–100k sq ft · $200',
                      },
                      {
                        key: 'large',
                        label: isEs ? 'Grande' : 'Large',
                        detail: isEs ? '100k+ SF · $275' : '100k+ sq ft · $275',
                      },
                      {
                        key: 'mixed',
                        label: isEs ? 'Mixto' : 'Mixed',
                        detail: isEs ? 'Prom. mixto · ~$208' : 'Multi-size avg. · ~$208',
                      },
                    ] as const
                  ).map((opt) => {
                    const active = typicalSize === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTypicalSize(opt.key)}
                        className={`flex min-h-14 flex-col items-start justify-center rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-card border border-primary/35 shadow-xs'
                            : 'border border-transparent hover:bg-card/55'
                        }`}
                      >
                        <span
                          className={`text-[13.5px] font-semibold leading-tight ${
                            active ? 'text-primary' : 'text-foreground'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="mt-1 text-[11.5px] leading-snug text-muted-foreground tabular-nums">
                          {opt.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[12px] text-muted-foreground">
                  {isEs
                    ? 'Basado en las tarifas publicadas de paquetes de recubrimientos en California.'
                    : 'Based on California floor-coatings package pricing.'}
                </p>
              </div>
            </div>

            <div className="bg-muted/30 p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-muted-foreground">
                    {isEs ? 'Plan recomendado' : 'Recommended plan'}
                  </span>
                  <span className="text-[13.5px] font-semibold text-primary">
                    {calc.best.tier.name}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[48px] sm:text-[52px] font-bold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                      ${calc.best.subMonthly.toLocaleString()}
                    </span>
                    <span className="text-[14.5px] text-muted-foreground">
                      {pricing.perMonth}
                    </span>
                  </div>
                  {calc.monthlySavings > 0 && (
                    <span className="text-[13.5px] text-muted-foreground line-through tabular-nums">
                      ${calc.cashMonthly.toLocaleString()}{' '}
                      {isEs ? 'equivalente en efectivo' : 'cash equivalent'}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-col gap-1 text-[13.5px]" aria-live="polite">
                  <p className="text-muted-foreground tabular-nums">
                    {calc.best.extraNeeded > 0
                      ? isEs
                        ? `Base $${calc.best.tier.termTotal.toLocaleString()} por 3 meses + créditos extra`
                        : `Base $${calc.best.tier.termTotal.toLocaleString()} per 3-month term + extra credits`
                      : isEs
                        ? `Facturado $${calc.best.tier.termTotal.toLocaleString()} por plazo de 3 meses`
                        : `Billed as $${calc.best.tier.termTotal.toLocaleString()} per 3-month term`}
                  </p>
                  {calc.isSmallParity ? (
                    <p className="font-medium text-foreground">
                      {isEs
                        ? 'Iguala efectivo en proyectos pequeños y descuenta medianos/grandes.'
                        : 'Matches Small cash while discounting Medium & Large jobs.'}
                    </p>
                  ) : (
                    <p className="font-semibold text-primary tabular-nums">
                      {isEs
                        ? `Ahorras $${calc.monthlySavings.toLocaleString()}/mes ($${calc.termSavings.toLocaleString()} por plazo de 3 meses)`
                        : `Save $${calc.monthlySavings.toLocaleString()}/mo ($${calc.termSavings.toLocaleString()} per 3-month term)`}
                    </p>
                  )}
                </div>

                <dl className="mt-6 border-t border-border/80 text-[13.5px]">
                  <div className="flex items-center justify-between gap-3 py-3.5 border-b border-dashed border-border/80">
                    <dt className="text-muted-foreground">
                      {isEs
                        ? `Pago en efectivo (${jobsPerMonth} ${jobsPerMonth === 1 ? 'oferta' : 'ofertas'} × $${calc.cashUnit})`
                        : `Pay-per-project cash (${jobsPerMonth} ${jobsPerMonth === 1 ? 'bid' : 'bids'} × $${calc.cashUnit})`}
                    </dt>
                    <dd className="font-semibold text-foreground tabular-nums shrink-0">
                      ${calc.cashMonthly.toLocaleString()} {pricing.perMonth}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3.5 border-b border-dashed border-border/80">
                    <dt className="text-muted-foreground">
                      {isEs ? 'Créditos incluidos' : 'Plan credits included'}
                    </dt>
                    <dd className="font-semibold text-foreground tabular-nums text-right shrink-0">
                      {calc.best.extraNeeded > 0
                        ? `${calc.best.tier.creditsPerMonth} + ${calc.best.extraNeeded} extra ($${calc.best.tier.extraCreditPrice})`
                        : isEs
                          ? `${calc.best.tier.creditsPerMonth} créditos / mes`
                          : `${calc.best.tier.creditsPerMonth} credits / mo`}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-3.5">
                    <dt className="text-muted-foreground">
                      <span className="block">
                        {isEs ? 'Costo efectivo por proyecto' : 'Effective cost per job'}
                      </span>
                      {calc.savePerJob > 0 && (
                        <span className="block text-[12px] text-muted-foreground/85 tabular-nums mt-0.5">
                          {isEs
                            ? `Ahorras $${calc.savePerJob}/proyecto vs. efectivo`
                            : `Save $${calc.savePerJob}/job vs. cash`}
                        </span>
                      )}
                    </dt>
                    <dd className="font-semibold text-foreground tabular-nums shrink-0">
                      ${calc.effectivePerJob} / {isEs ? 'proyecto' : 'job'}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-3 flex flex-col gap-1.5 text-[12.5px] text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true">•</span>
                    <span>
                      {isEs
                        ? 'Transferencia del primer mes en registros de los últimos 10 días (hasta 3 créditos)'
                        : 'First-month rollover for last-10-days sign-ups (up to 3 credits)'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span aria-hidden="true">•</span>
                    <span>
                      {isEs
                        ? 'Incluye paquetes completos medidos de recubrimientos de pisos'
                        : 'Includes complete measured floor-coating takeoff packages'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedTier(calc.best.tier)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[14.5px] font-semibold text-primary-foreground hover:opacity-92 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <span>
                    {isEs ? `Elegir plan ${calc.best.tier.name}` : `Select ${calc.best.tier.name} Plan`}
                  </span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
                <div className="flex items-center justify-center gap-3 pt-1 text-[13px] font-medium text-muted-foreground">
                  <button
                    type="button"
                    onClick={onBrowseProjects}
                    className="min-h-11 px-2 hover:text-foreground transition-colors cursor-pointer"
                  >
                    {isEs ? 'Explorar tienda CA' : 'Browse CA store'}
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onStartSearch}
                    className="min-h-11 px-2 hover:text-foreground transition-colors cursor-pointer"
                  >
                    {isEs ? 'Guardar búsqueda gratis' : 'Save free search'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="cash-tiers-heading"
          className="grid grid-cols-1 gap-8 border-t border-border pt-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-3">
            <p className="text-[13px] font-semibold text-primary">
              {isEs ? 'Sin suscripción' : 'Pay-per-project cash'}
            </p>
            <h2
              id="cash-tiers-heading"
              className="text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.035em] text-foreground"
            >
              {isEs ? 'Tarifas publicadas por tamaño' : 'Posted rates by project size'}
            </h2>
            <p className="text-[14.5px] leading-relaxed text-muted-foreground">
              {isEs
                ? `Si un proyecto cumple solo una condición de un nivel, cae automáticamente al nivel inferior. Confirmado por ${BRAND.name} antes de publicar.`
                : `A project meeting only one condition of a tier falls into the tier below. Confirmed by ${BRAND.name} before publishing.`}
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-card">
            <ul className="divide-y divide-border">
              {cashTiers.map((item) => {
                const isSelected = typicalSize === item.key;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => handleSelectCashRate(item.key)}
                      className={`flex min-h-[76px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors ${
                        isSelected ? 'bg-primary/[0.06]' : 'hover:bg-muted/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[17px] font-semibold text-foreground">{item.tier}</p>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">{item.criteria}</p>
                      </div>
                      <span className="text-[28px] font-semibold tracking-[-0.03em] text-foreground tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>

      <PlanAgreementModal
        tier={selectedTier}
        perMonth={pricing.perMonth}
        creditsLabel={pricing.creditsLabel}
        perProjectLabel={pricing.perProjectLabel}
        termLabel={pricing.termLabel}
        billingTitle={pricing.billingTitle}
        billingItems={pricing.billingItems}
        creditsTitle={pricing.creditsTitle}
        creditsItems={pricing.creditsItems}
        title={pricing.agreementTitle}
        subtitle={pricing.agreementSubtitle}
        checkboxLabel={pricing.agreementCheckbox}
        confirmLabel={pricing.agreementConfirm}
        cancelLabel={pricing.agreementCancel}
        closeLabel={pricing.agreementClose}
        onClose={() => setSelectedTier(null)}
        onConfirm={() => {
          setSelectedTier(null);
          onSignIn();
        }}
      />
    </div>
  );
}
