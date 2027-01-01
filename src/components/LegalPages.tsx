import { ArrowLeftIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { openCookieSettings } from '../lib/consent';
import { BRAND } from '../config/brand';

export type LegalPageType = 'privacy' | 'terms' | 'cookies';

interface LegalPagesProps {
  page: LegalPageType;
  onBackHome: () => void;
  onNavigate: (path: string) => void;
}

export function LegalPages({ page, onBackHome, onNavigate }: LegalPagesProps) {
  const { lang, ui } = useLanguage();
  const isEs = lang === 'es';

  const content = {
    privacy: {
      eyebrow: isEs ? 'LEGAL · PRIVACIDAD' : 'LEGAL · PRIVACY',
      title: isEs ? 'POLÍTICA DE PRIVACIDAD' : 'PRIVACY POLICY',
      updated: isEs ? 'Última actualización: 28 de diciembre de 2026' : 'Last updated: December 28, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Información que recopilamos',
              body: `Cuando guardas una búsqueda o utilizas ${BRAND.name} (${BRAND.domain}), recopilamos tu correo electrónico, preferencias de territorio (código postal/ciudad y radio mínimo de 75 millas), alcances de recubrimientos seleccionados y, en servicios de suscriptor, los planos o fotos que adjuntes. No vendemos datos personales.`,
            },
            {
              heading: '2. Cómo usamos la información',
              body: 'Utilizamos tus datos para entregar resúmenes semanales de leads en California (lunes 7 AM PT), procesar desbloqueos de paquetes, gestionar tu biblioteca permanente Mis Proyectos y brindar soporte de estimación.',
            },
            {
              heading: '3. [BORRADOR: PENDIENTE DE REVISIÓN LEGAL] Política de Datos y Compartición de Documentos',
              body: `Los documentos de proyecto (planos arquitectónicos, especificaciones y adendas) solo se incluyen para descarga cuando ${BRAND.name} tiene derecho a compartirlos. Esta sección es un borrador pendiente de revisión legal formal para definir derechos de distribución, licencias de terceros y procedimientos de retiro de documentos.`,
            },
            {
              heading: '4. Cookies y analítica opcional',
              body: 'El sitio utiliza almacenamiento local estrictamente necesario (planpanther_lang y planpanther_cookie_consent_v1). Las herramientas opcionales de analítica o marketing solo se cargan si otorgas consentimiento explícito.',
            },
            {
              heading: '5. Tus derechos de privacidad',
              body: `Respetamos los derechos de acceso, rectificación, eliminación y retiro de consentimiento conforme a la Ley de Privacidad del Consumidor de California (CCPA/CPRA), la Ley de Privacidad de Datos de Filipinas (RA 10173) y el RGPD. Puedes retirar el consentimiento de cookies abajo o llamar al ${BRAND.phoneDisplay}.`,
            },
          ]
        : [
            {
              heading: '1. Information We Collect',
              body: `When you save a search or use ${BRAND.name} (${BRAND.domain}), we collect your email address, territory preferences (California ZIP/city and minimum 75-mile radius), selected floor-coating scopes, and (for subscriber services) any plans, specs, or job-walk photos you upload. We do not sell personal information.`,
            },
            {
              heading: '2. How We Use Information',
              body: 'We use submitted information strictly to deliver Monday 7 AM Pacific weekly lead suggestions, fulfill unlocked floor-coatings packages, maintain permanent My Projects access, and support your estimating team.',
            },
            {
              heading: '3. [DRAFT: PENDING LEGAL REVIEW] Document Sharing & Data Policy',
              body: `Original project documents (architectural plans, specifications, and addenda) are included for download only where ${BRAND.name} has the right to share them. This placeholder section is pending formal legal counsel review to lock plan/spec sharing rights, third-party copyright terms, and takedown procedures before Phase 2 launch.`,
            },
            {
              heading: '4. Cookies & Optional Analytics',
              body: 'We use strictly necessary browser storage (planpanther_lang and planpanther_cookie_consent_v1) for core site functionality. Optional analytics or marketing scripts are never loaded unless you explicitly opt in.',
            },
            {
              heading: '5. Your Privacy Rights',
              body: `We honor rights to access, correct, delete, or withdraw consent for your personal data in accordance with the California Consumer Privacy Act (CCPA/CPRA), the Philippine Data Privacy Act (Republic Act No. 10173), and GDPR principles. You can update or withdraw cookie consent anytime below or call our desk at ${BRAND.phoneDisplay}.`,
            },
          ],
    },
    terms: {
      eyebrow: isEs ? 'LEGAL · TÉRMINOS' : 'LEGAL · TERMS',
      title: isEs ? 'TÉRMINOS Y CONDICIONES' : 'TERMS & CONDITIONS',
      updated: isEs ? 'Última actualización: 28 de diciembre de 2026' : 'Last updated: December 28, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Alcance del Marketplace',
              body: `${BRAND.name} opera una tienda de licitaciones de recubrimientos de pisos en California (epóxico, cemento uretano, concreto pulido y concreto sellado), ofreciendo listados básicos gratuitos, paquetes de alcance medidos y servicios exclusivos para suscriptores.`,
            },
            {
              heading: '2. [BORRADOR: PENDIENTE DE REVISIÓN LEGAL] Suscripciones de 3 Meses, Facturación y Créditos',
              body: 'Las suscripciones (Nivel 1: $300/mes · 2 créditos; Nivel 2: $500/mes · 4 créditos; Nivel 3: $800/mes · 8 créditos) tienen plazos de 3 meses no cancelables una vez iniciados. El primer mes completo se cobra al registrarse (sin prorrateo) y los siguientes meses el día 1 de cada mes. La renovación puede cancelarse hasta 30 días antes de la fecha de renovación. Los créditos mensuales vencen a las 11:59 PM hora del Pacífico al final del mes; si te registras en los últimos 10 días del mes, hasta 3 créditos sin usar pasan al mes 2. Los créditos extra ($130/$115/$100) son solo para suscriptores, vencen 1 mes después de la compra y siempre se consume primero el crédito más próximo a vencer.',
            },
            {
              heading: '3. [BORRADOR: PENDIENTE DE REVISIÓN LEGAL] Tiempos de Entrega, Corte de 2 Días y Compartición de Documentos',
              body: `Los paquetes procesados se descargan de inmediato. Los proyectos sin procesar se entregan en un plazo de 48 horas y nunca después de 2 días antes de la fecha límite (los proyectos sin procesar dentro de 2 días del cierre aparecen como No disponibles). Los documentos originales se comparten únicamente donde ${BRAND.name} tiene derecho a hacerlo (sujeto a nuestra Política de Datos y Compartición de Documentos en revisión legal).`,
            },
            {
              heading: '4. Verificación en campo y precios finales',
              body: 'Las cuantificaciones se basan en los planos y adendas suministrados. El contratista sigue siendo responsable de verificar medidas en obra, precios unitarios, desperdicios y condiciones contractuales finales.',
            },
            {
              heading: '5. Contacto',
              body: `Para consultas sobre estos términos, comunícate al ${BRAND.phoneDisplay} (lunes a viernes, 7:00 AM – 5:30 PM PT).`,
            },
          ]
        : [
            {
              heading: '1. Marketplace Scope',
              body: `${BRAND.name} operates a California floor-coatings bid marketplace (epoxy, urethane cement, polished concrete, and sealed concrete), providing free basic project listings, paid measured scope packages, and subscriber-only custom services.`,
            },
            {
              heading: '2. [DRAFT: PENDING LEGAL REVIEW] 3-Month Subscription Terms, Billing & Credit Rules',
              body: 'Subscriptions (Level 1: $300/mo · 2 credits; Level 2: $500/mo · 4 credits; Level 3: $800/mo · 8 credits) run in 3-month non-cancellable terms once started. Your first full month is charged at sign-up (non-prorated), then billed automatically on the 1st of each month. Renewals may be cancelled up to 30 days before the renewal date. Monthly credits expire at 11:59 PM Pacific at month end, except mid-month sign-ups in the last 10 days of the month roll over up to 3 unused credits into month 2. Extra credits ($130/$115/$100) are subscribers-only, expire 1 month after purchase, and the closest-to-expiring credit is always consumed first.',
            },
            {
              heading: '3. [DRAFT: PENDING LEGAL REVIEW] Turnaround, 2-Day Bid Cutoff & Document Sharing Rights',
              body: `Processed packages download immediately. Unprocessed projects are delivered within 48 hours and never later than 2 days before bid due (unprocessed projects inside 2 days of bid due are marked Unavailable). Original project plans, specs, and addenda are included only where ${BRAND.name} has the right to share them, governed by our Document Sharing & Data Policy pending final legal review.`,
            },
            {
              heading: '4. Field Verification & Final Pricing',
              body: 'Quantity takeoffs reflect the drawings and addenda available at processing time. Contractors remain responsible for field verification, waste factors, unit pricing, labor rates, and final bid submission terms.',
            },
            {
              heading: '5. Contact',
              body: `Questions regarding these terms can be directed to our support desk at ${BRAND.phoneDisplay} (Mon–Fri, 7:00 AM – 5:30 PM PT).`,
            },
          ],
    },
    cookies: {
      eyebrow: isEs ? 'LEGAL · COOKIES' : 'LEGAL · COOKIES',
      title: isEs ? 'POLÍTICA DE COOKIES' : 'COOKIE POLICY',
      updated: isEs ? 'Última actualización: 28 de diciembre de 2026' : 'Last updated: December 28, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Cookies y almacenamiento estrictamente necesario',
              body: `En ${BRAND.domain}, guardamos planpanther_lang (idioma elegido) y planpanther_cookie_consent_v1 (tu decisión de consentimiento) localmente en tu navegador para que el sitio funcione correctamente.`,
            },
            {
              heading: '2. [BORRADOR: PENDIENTE DE REVISIÓN LEGAL] Sesiones de cuenta y pagos (Fase 2)',
              body: 'Al activarse las cuentas en vivo y los pagos con Stripe en la Fase 2, se utilizarán cookies seguras HttpOnly estrictamente necesarias para autenticación, saldo de créditos y prevención de fraude.',
            },
            {
              heading: '3. Cookies opcionales de analítica y marketing',
              body: 'Si aceptas las categorías opcionales y los IDs están configurados, podemos cargar Google Analytics 4, Microsoft Clarity, Meta Pixel o LinkedIn Insight Tag para medir rendimiento y conversiones.',
            },
            {
              heading: '4. Cómo cambiar o retirar tu consentimiento',
              body: 'Puedes modificar tus preferencias o rechazar cookies opcionales en cualquier momento usando el botón "Gestionar preferencias de cookies" abajo o desde el pie de página.',
            },
          ]
        : [
            {
              heading: '1. Strictly Necessary Storage',
              body: `On ${BRAND.domain}, we store planpanther_lang (your EN/ES language choice) and planpanther_cookie_consent_v1 (your privacy preference) in local browser storage so core site behavior works reliably.`,
            },
            {
              heading: '2. [DRAFT: PENDING LEGAL REVIEW] Account Session & Payment Cookies (Phase 2)',
              body: 'When live accounts and Stripe checkout launch in Phase 2, strictly necessary HttpOnly session cookies and payment-processor fraud-prevention cookies will be documented here following legal review.',
            },
            {
              heading: '3. Optional Analytics & Marketing Cookies',
              body: 'Only when you explicitly opt in, and only if configured in our production environment, optional scripts such as Google Analytics 4, Microsoft Clarity, Meta Pixel, or LinkedIn Insight Tag may be loaded to measure site performance and conversion flows.',
            },
            {
              heading: '4. Managing or Withdrawing Consent',
              body: 'You can change or withdraw your cookie preferences at any time using the "Manage Cookie Preferences" button below or the Cookie Settings link in the site footer.',
            },
          ],
    },
  }[page];

  return (
    <section className="bg-background py-10 lg:py-16">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary mb-5 cursor-pointer"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          <span>{ui.backHome}</span>
        </button>

        <span className="eyebrow text-primary block mb-2">{content.eyebrow}</span>
        <h1 className="display text-4xl sm:text-5xl text-foreground mb-2">{content.title}</h1>
        <p className="text-sm text-muted-foreground mb-8">{content.updated}</p>

        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sheet flex flex-col gap-6">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-lg font-bold text-foreground mb-1.5">{section.heading}</h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={openCookieSettings}
              className="min-h-11 px-5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
            >
              {isEs ? 'Gestionar preferencias de cookies' : 'Manage Cookie Preferences'}
            </button>
            <div className="flex items-center gap-4 text-xs font-semibold text-primary">
              <button type="button" onClick={() => onNavigate('/privacy')} className="min-h-11 px-1 hover:underline cursor-pointer">
                {isEs ? 'Privacidad' : 'Privacy'}
              </button>
              <button type="button" onClick={() => onNavigate('/terms')} className="min-h-11 px-1 hover:underline cursor-pointer">
                {isEs ? 'Términos' : 'Terms'}
              </button>
              <button type="button" onClick={() => onNavigate('/cookies')} className="min-h-11 px-1 hover:underline cursor-pointer">
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
