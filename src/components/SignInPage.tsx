import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface SignInPageProps {
  onBrowseProjects: () => void;
  onViewPricing: () => void;
  onBackHome: () => void;
}

export function SignInPage({
  onBrowseProjects,
  onViewPricing,
  onBackHome,
}: SignInPageProps) {
  const { lang, ui } = useLanguage();
  const isEs = lang === 'es';

  return (
    <section
      aria-labelledby="signin-heading"
      className="bg-background py-10 lg:py-16 min-h-[78vh]"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          <span>{ui.backHome}</span>
        </button>

        {/* Phase 2 Live Accounts Banner */}
        <div className="mb-8 rounded-xl border border-primary/30 bg-accent/50 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm text-foreground">
            <span className="px-2 py-0.5 rounded-sm bg-[#FEF08A] text-[#07101A] font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
              {isEs ? 'FASE 2 PRÓXIMAMENTE' : 'PHASE 2 LAUNCHING SOON'}
            </span>
            <span className="font-medium">
              {isEs
                ? 'Las cuentas en vivo, el saldo de créditos y el pago con Stripe se activan en la Fase 2.'
                : 'Live accounts, credit balances, and Stripe checkout launch in Phase 2.'}
            </span>
          </div>
          <a
            href={BRAND.phoneHref}
            className="font-mono text-xs font-semibold text-primary hover:underline tabular-nums"
          >
            {BRAND.phoneDisplay}
          </a>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left: Account Stub Card */}
          <div className="col-span-12 lg:col-span-6 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sheet flex flex-col gap-5">
            <div>
              <span className="eyebrow text-primary block mb-1.5">
                {BRAND.name} {isEs ? 'CUENTA' : 'ACCOUNT'}
              </span>
              <h1 id="signin-heading" className="display text-4xl sm:text-5xl text-foreground">
                {isEs ? 'INICIA SESIÓN O CREA TU CUENTA GRATIS.' : 'SIGN IN OR CREATE A FREE ACCOUNT.'}
              </h1>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {isEs
                  ? 'Mientras activamos el inicio de sesión en la Fase 2, puedes explorar la tienda de muestra de California y comparar planes de créditos.'
                  : 'While live authentication launches in Phase 2, you can browse the California preview store and compare subscription and cash pricing.'}
              </p>
            </div>

            <div className="flex flex-col gap-3 opacity-65 pointer-events-none select-none" aria-hidden="true">
              <div className="h-11 rounded-md border border-border bg-background px-3.5 flex items-center text-sm text-muted-foreground">
                estimator@yourcompany.com
              </div>
              <div className="h-11 rounded-md border border-border bg-background px-3.5 flex items-center text-sm text-muted-foreground">
                ••••••••••••
              </div>
              <div className="h-11 rounded-md bg-primary/70 text-primary-foreground text-sm font-semibold flex items-center justify-center">
                {isEs ? 'Inicio de sesión disponible en Fase 2' : 'Sign in activates in Phase 2'}
              </div>
            </div>

            <div className="pt-2 border-t border-border flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBrowseProjects}
                className="flex-1 h-11 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isEs ? 'Explorar proyectos' : 'Browse projects'}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onViewPricing}
                className="h-11 px-4 rounded-md border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                {isEs ? 'Ver precios' : 'View pricing'}
              </button>
            </div>
          </div>

          {/* Right: Free Account vs Subscriber Benefits */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-muted-foreground">
                {isEs ? 'CUENTA GRATUITA' : 'FREE ACCOUNT'}
              </span>
              <ul className="flex flex-col gap-2 text-sm text-foreground/90">
                {(isEs
                  ? [
                      'Explora leads de recubrimientos de pisos en todo California gratis',
                      'Guarda búsquedas (mín. 75 millas) para alertas los lunes 7 AM PT',
                      'Desbloquea cualquier proyecto elegible pagando tarifa en efectivo ($150 / $200 / $275)',
                      'Acceso permanente en Mis Proyectos con adendas y postores gratis',
                    ]
                  : [
                      'Browse California floor-coatings leads statewide for free',
                      'Save searches (min 75-mile radius) for Monday 7 AM Pacific email digests',
                      'Unlock eligible projects anytime at posted cash tiers ($150 / $200 / $275)',
                      'Permanent My Projects access with free addenda & bidder updates',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/35 bg-accent/30 p-6 flex flex-col gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-primary">
                {isEs ? 'SUSCRIPTOR (NIVELES 1–3)' : 'SUBSCRIBER (LEVELS 1–3)'}
              </span>
              <ul className="flex flex-col gap-2 text-sm text-foreground">
                {(isEs
                  ? [
                      '1 crédito desbloquea cualquier proyecto elegible ($100–$150 efectivo)',
                      'Compra créditos extra a $100–$130 según tu nivel',
                      'Acceso exclusivo a Procesar mi proyecto y Plano y propuesta de visita',
                      'Hasta 2 rondas de corrección en 7 días para servicios a pedido',
                    ]
                  : [
                      '1 credit unlocks any eligible project regardless of size ($100–$150 effective)',
                      'Purchase extra credits at $100–$130 depending on your level',
                      'Exclusive access to Process my project & Job-walk plan and proposal',
                      'Up to 2 correction rounds within 7 days on client-requested services',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
