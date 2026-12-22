import { ArrowLeftIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { openCookieSettings } from '../lib/consent';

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
      updated: isEs ? 'Última actualización: 22 de diciembre de 2026' : 'Last updated: December 22, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Información que recopilamos',
              body: 'Cuando envías una hoja de ingreso de proyecto, recopilamos tu nombre, empresa, correo laboral, teléfono, alcances de División 09 seleccionados y los archivos de planos que decidas adjuntar. No vendemos datos personales.',
            },
            {
              heading: '2. Cómo usamos la información',
              body: 'Utilizamos tus datos únicamente para preparar cuantificaciones comerciales de División 09, verificar alcances de licitación, responder a tu solicitud y coordinar entregas con tu equipo de estimación.',
            },
            {
              heading: '3. Cookies y analítica opcional',
              body: 'El sitio utiliza almacenamiento local estrictamente necesario para guardar tu idioma (EN/ES) y tus preferencias de privacidad. Las herramientas opcionales de analítica o marketing solo se cargan si otorgas consentimiento explícito.',
            },
            {
              heading: '4. Tus derechos de privacidad',
              body: 'Respetamos los derechos de acceso, rectificación, eliminación y retiro de consentimiento conforme a la Ley de Privacidad del Consumidor de California (CCPA/CPRA), la Ley de Privacidad de Datos de Filipinas (RA 10173) y el RGPD. Puedes retirar el consentimiento de cookies en cualquier momento o llamar al (916) 249-7668.',
            },
          ]
        : [
            {
              heading: '1. Information We Collect',
              body: 'When you submit a project intake sheet, we collect your full name, company name, work email, phone number, selected Division 09 finish scopes, and any architectural plan files you choose to attach. We do not sell personal information.',
            },
            {
              heading: '2. How We Use Information',
              body: 'We use submitted information strictly to review commercial flooring bid scopes, prepare Division 09 quantity takeoffs and specification cutsheets, confirm turnaround times, and communicate with your estimating team.',
            },
            {
              heading: '3. Cookies & Optional Analytics',
              body: 'We use strictly necessary browser storage to remember your language preference (EN/ES) and cookie consent choice. Optional analytics or marketing scripts are never loaded unless you explicitly opt in.',
            },
            {
              heading: '4. Your Privacy Rights',
              body: 'We honor rights to access, correct, delete, or withdraw consent for your personal data in accordance with the California Consumer Privacy Act (CCPA/CPRA), the Philippine Data Privacy Act (Republic Act No. 10173), and GDPR principles. You can update or withdraw cookie consent anytime below or call our desk at (916) 249-7668.',
            },
          ],
    },
    terms: {
      eyebrow: isEs ? 'LEGAL · TÉRMINOS' : 'LEGAL · TERMS',
      title: isEs ? 'TÉRMINOS Y CONDICIONES' : 'TERMS & CONDITIONS',
      updated: isEs ? 'Última actualización: 22 de diciembre de 2026' : 'Last updated: December 22, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Alcance del servicio',
              body: 'PlanPanther ofrece soporte de estimación de pisos comerciales, búsqueda de proyectos, hojas técnicas de División 09, cuantificaciones a color y listas de contratistas generales para contratistas comerciales.',
            },
            {
              heading: '2. Verificación en campo y precios finales',
              body: 'Las cuantificaciones se basan en los planos y adendas suministrados al momento de la solicitud. El contratista es responsable de verificar dimensiones en obra, precios unitarios, desperdicios y condiciones contractuales finales.',
            },
            {
              heading: '3. Confidencialidad de planos',
              body: 'Los planos arquitectónicos y documentos de licitación enviados se tratan de forma confidencial y se utilizan únicamente para preparar tu paquete de estimación.',
            },
            {
              heading: '4. Contacto',
              body: 'Para consultas sobre estos términos o solicitudes de proyectos, comunícate con nuestra mesa de estimación al (916) 249-7668 (lunes a viernes, 7:00 AM – 5:30 PM PT).',
            },
          ]
        : [
            {
              heading: '1. Scope of Services',
              body: 'PlanPanther provides commercial flooring project sourcing, CSI Division 09 specification cutsheets, color-coded quantity takeoffs, and verified general contractor bidder lists for commercial flooring contractors.',
            },
            {
              heading: '2. Field Verification & Final Pricing',
              body: 'Quantity takeoffs reflect the architectural drawings and addenda provided at the time of intake. Contractors remain responsible for field dimension verification, waste factors, unit pricing, labor rates, and final bid submission terms.',
            },
            {
              heading: '3. Plan Confidentiality',
              body: 'Architectural plans, finish schedules, and project invitations shared with PlanPanther are handled confidentially and used solely to prepare your requested Division 09 bid package.',
            },
            {
              heading: '4. Contact',
              body: 'Questions regarding these terms can be directed to our estimating desk at (916) 249-7668 (Mon–Fri, 7:00 AM – 5:30 PM PT).',
            },
          ],
    },
    cookies: {
      eyebrow: isEs ? 'LEGAL · COOKIES' : 'LEGAL · COOKIES',
      title: isEs ? 'POLÍTICA DE COOKIES' : 'COOKIE POLICY',
      updated: isEs ? 'Última actualización: 22 de diciembre de 2026' : 'Last updated: December 22, 2026',
      sections: isEs
        ? [
            {
              heading: '1. Cookies y almacenamiento estrictamente necesario',
              body: 'Guardamos planpanther_lang (idioma elegido) y planpanther_cookie_consent_v1 (tu decisión de consentimiento) localmente en tu navegador para que el sitio funcione correctamente.',
            },
            {
              heading: '2. Cookies opcionales de analítica y marketing',
              body: 'Si aceptas las categorías opcionales y los IDs están configurados, podemos cargar herramientas como Google Analytics 4, Microsoft Clarity, Meta Pixel o LinkedIn Insight Tag para medir rendimiento y conversiones.',
            },
            {
              heading: '3. Cómo cambiar o retirar tu consentimiento',
              body: 'Puedes modificar tus preferencias o rechazar cookies opcionales en cualquier momento usando el botón "Gestionar preferencias de cookies" abajo o desde el pie de página.',
            },
          ]
        : [
            {
              heading: '1. Strictly Necessary Storage',
              body: 'We store planpanther_lang (your EN/ES language choice) and planpanther_cookie_consent_v1 (your privacy preference) in local browser storage so core site behavior works reliably.',
            },
            {
              heading: '2. Optional Analytics & Marketing Cookies',
              body: 'Only when you explicitly opt in—and only if configured in our production environment—optional scripts such as Google Analytics 4, Microsoft Clarity, Meta Pixel, or LinkedIn Insight Tag may be loaded to measure site performance and conversion flows.',
            },
            {
              heading: '3. Managing or Withdrawing Consent',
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary mb-6 cursor-pointer"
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
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
            >
              {isEs ? 'Gestionar preferencias de cookies' : 'Manage Cookie Preferences'}
            </button>
            <div className="flex items-center gap-4 text-xs font-semibold text-primary">
              <button type="button" onClick={() => onNavigate('/privacy')} className="hover:underline cursor-pointer">
                {isEs ? 'Privacidad' : 'Privacy'}
              </button>
              <button type="button" onClick={() => onNavigate('/terms')} className="hover:underline cursor-pointer">
                {isEs ? 'Términos' : 'Terms'}
              </button>
              <button type="button" onClick={() => onNavigate('/cookies')} className="hover:underline cursor-pointer">
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
