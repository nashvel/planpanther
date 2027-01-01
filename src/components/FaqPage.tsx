import { useState } from 'react';
import { ArrowLeftIcon, PlusIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface FaqPageProps {
  onBackHome: () => void;
}

interface FaqTopic {
  id: string;
  title: string;
  items: { question: string; answer: string }[];
}

export function FaqPage({ onBackHome }: FaqPageProps) {
  const { lang, ui } = useLanguage();
  const isEs = lang === 'es';
  const [openKey, setOpenKey] = useState<string | null>(null);

  const topics: FaqTopic[] = isEs
    ? [
        {
          id: 'plan-panther',
          title: 'Plan Panther',
          items: [
            {
              question: '¿Qué es Plan Panther?',
              answer:
                'Plan Panther es un mercado de licitaciones y cuantificaciones de recubrimientos de pisos comerciales en California. Publicamos información básica gratuita de proyectos y te permitimos desbloquear paquetes medidos listos para cotizar solo en los trabajos que decides licitar.',
            },
            {
              question: '¿Qué alcances de recubrimientos de pisos se cubren?',
              answer:
                'El lanzamiento V1 se enfoca en cuatro alcances principales de recubrimientos comerciales en California: Epóxico (EPX, CSI 09 67 23), Cemento Uretano (UC, CSI 09 67 23), Concreto Pulido (PC, CSI 03 35 43) y Concreto Sellado (SC, CSI 03 35 00), incluyendo zócalo sanitario y relleno de juntas en pies lineales.',
            },
            {
              question: '¿Qué incluye cada paquete desbloqueado?',
              answer:
                'Cada paquete desbloqueado incluye 6 entregables con acceso permanente en Mis Proyectos: planos medidos a color, reporte PDF de recubrimientos con desperdicio y relleno de juntas, resumen de especificaciones, lista de contratistas generales confirmados, detalles completos del proyecto y documentos originales donde tengamos derecho a compartirlos.',
            },
            {
              question: '¿Qué son Procesar mi proyecto y Plano y propuesta de visita?',
              answer:
                'Son servicios exclusivos para suscriptores por 1 crédito estándar (2 créditos si el proyecto es extremadamente grande: más de 100,000 pies², múltiples edificios, muchas salas separadas y múltiples alcances), con hasta 2 rondas de corrección en 7 días.',
            },
          ],
        },
        {
          id: 'pricing-plans',
          title: 'Precios y Planes',
          items: [
            {
              question: '¿Cómo funcionan los niveles de suscripción y el plazo de 3 meses?',
              answer:
                'Ofrecemos Nivel 0 ($0 para explorar leads gratis) y tres niveles con créditos en plazos no cancelables de 3 meses: Nivel 1 ($300/mes, 2 créditos), Nivel 2 ($500/mes, 4 créditos) y Nivel 3 ($800/mes, 8 créditos). El primer mes completo se cobra al registrarse y luego el día 1 de cada mes. Puedes cancelar la renovación hasta 30 días antes de la fecha de renovación.',
            },
            {
              question: '¿Puedo desbloquear un proyecto sin suscribirme?',
              answer:
                'Sí. Sin suscripción puedes comprar cualquier proyecto elegible según la tarifa publicada: Pequeño ($150, hasta 20,000 SF), Mediano ($200, más de 20,000 SF y múltiples alcances) y Grande ($275, más de 100,000 SF y múltiples alcances). Si un proyecto cumple solo una condición de un nivel, pasa al nivel inferior.',
            },
            {
              question: '¿Cómo funcionan el vencimiento, la transferencia y los créditos extra?',
              answer:
                'Los créditos mensuales vencen a las 11:59 PM hora del Pacífico al final del mes. Si te registras en los últimos 10 días del mes, hasta 3 créditos sin usar se transfieren al mes 2. Los suscriptores pueden comprar créditos extra ($130 / $115 / $100 según nivel), que vencen 1 mes después de la compra y siempre se consume primero el crédito más próximo a vencer.',
            },
          ],
        },
        {
          id: 'availability',
          title: 'Disponibilidad',
          items: [
            {
              question: '¿Qué regiones de California cubre Plan Panther?',
              answer:
                'Cubrimos todo California: Norte de California (Área de la Bahía, Sacramento, Tri-Valley, South Bay), Valle Central (Stockton, Fresno, Modesto) y Sur de California (Los Ángeles, Condado de Orange, Inland Empire y San Diego).',
            },
            {
              question: '¿Cómo funcionan la entrega en 48 horas y el corte de 2 días?',
              answer:
                'Los paquetes ya procesados se descargan al instante, incluso a menos de 2 días del cierre. Los proyectos sin procesar se entregan en un máximo de 48 horas y nunca después de 2 días antes de la fecha límite, por lo que los proyectos sin procesar dentro de esa ventana aparecen como No disponibles. Si un pedido no puede entregarse (obra cancelada o documentos no disponibles), tu crédito o pago se reembolsa automáticamente en tu historial.',
            },
            {
              question: '¿Cómo funcionan las alertas semanales de búsquedas guardadas?',
              answer:
                'Puedes crear búsquedas guardadas gratuitas filtrando por alcance, código postal o ciudad en California (con un radio mínimo de 75 millas), tipo de salario y fecha límite para recibir un resumen cada lunes a las 7:00 AM hora del Pacífico. En el portal también recibes recordatorios 3 días antes del cierre de proyectos desbloqueados y avisos 7 días y 1 día antes del vencimiento de créditos.',
            },
            {
              question: '¿Recibo actualizaciones si salen adendas o nuevos postores?',
              answer:
                'Sí. Todo proyecto desbloqueado permanece permanentemente en Mis Proyectos, con actualizaciones gratuitas de adendas, cambios en la fecha límite y nuevos contratistas generales confirmados.',
            },
          ],
        },
        {
          id: 'privacy',
          title: 'Privacidad',
          items: [
            {
              question: '¿Qué datos recopila Plan Panther?',
              answer:
                'Recopilamos únicamente tu correo electrónico, preferencias de búsqueda (ciudad o código postal en California, radio mínimo de 75 millas y alcances) y, si usas servicios de suscriptor, los planos o fotos que decidas subir. No vendemos datos personales.',
            },
            {
              question: '¿Cómo se manejan los documentos de proyecto y derechos de compartición?',
              answer:
                'Los planos arquitectónicos originales, especificaciones y adendas se incluyen para descarga únicamente cuando Plan Panther tiene el derecho legal de compartirlos, de acuerdo con nuestra Política de Privacidad y Términos.',
            },
            {
              question: '¿Cómo funcionan las cookies y la analítica opcional?',
              answer: `En ${BRAND.domain} solo guardamos almacenamiento local estrictamente necesario (idioma y preferencias de consentimiento). Cualquier script opcional de analítica o marketing se carga únicamente si otorgas tu consentimiento explícito, y puedes cambiarlo en cualquier momento desde el pie de página.`,
            },
          ],
        },
      ]
    : [
        {
          id: 'plan-panther',
          title: 'Plan Panther',
          items: [
            {
              question: 'What is Plan Panther?',
              answer:
                'Plan Panther is a California commercial floor-coatings bid marketplace and takeoff platform. We publish free basic project info up front so contractors can screen opportunities first and unlock measured bid packages only on the jobs they decide to pursue.',
            },
            {
              question: 'Which floor-coating scopes are supported?',
              answer:
                'V1 focuses on four commercial floor-coating trades across California: Epoxy (EPX, CSI 09 67 23), Urethane Cement (UC, CSI 09 67 23), Polished Concrete (PC, CSI 03 35 43), and Sealed Concrete (SC, CSI 03 35 00), including linear-foot cove base and saw-cut joint fill.',
            },
            {
              question: 'What is included in an unlocked package?',
              answer:
                'Every unlocked package includes 6 deliverables stored permanently in My Projects: color-coded measured floorplans, a coatings report PDF with waste factor and joint-fill estimate, a spec summary, a confirmed GC bidder list, full project details, and source documents where Plan Panther has the right to share them.',
            },
            {
              question: 'What are Process my project and Job-walk plan & proposal?',
              answer:
                'Both are subscriber-only services priced at 1 credit standard (2 credits if extremely large: over 100,000 sq ft, multiple buildings, many separate rooms, and multiple scopes), including up to 2 correction rounds within 7 days of delivery.',
            },
          ],
        },
        {
          id: 'pricing-plans',
          title: 'Pricing & Plans',
          items: [
            {
              question: 'How do subscription levels and 3-month terms work?',
              answer:
                'We offer Level 0 ($0 browsing only) plus three subscription tiers in 3-month non-cancellable terms: Level 1 ($300/mo, 2 credits), Level 2 ($500/mo, 4 credits), and Level 3 ($800/mo, 8 credits). Your full first month is billed at sign-up, then automatically on the 1st of each month. Renewals can be cancelled up to 30 days before the renewal date.',
            },
            {
              question: 'Can I unlock a single project without subscribing?',
              answer:
                'Yes. Non-subscribers can unlock eligible California projects at posted cash tiers: Small ($150, up to 20,000 sq ft), Medium ($200, over 20,000 sq ft and multiple scopes), and Large ($275, over 100,000 sq ft and multiple scopes). Projects meeting only one condition of a tier drop to the tier below.',
            },
            {
              question: 'How do credit expiration, rollover, and extra credits work?',
              answer:
                'Monthly credits expire at 11:59 PM Pacific at month end. If you sign up in the last 10 days of the month, up to 3 unused credits roll over into month 2. Subscribers can buy extra credits ($130 / $115 / $100 by level), which expire 1 month after purchase, and the closest-to-expiring credit is always used first.',
            },
          ],
        },
        {
          id: 'availability',
          title: 'Availability',
          items: [
            {
              question: 'Where is Plan Panther available?',
              answer:
                'Plan Panther covers commercial floor-coatings bids statewide across California, including Northern California (Bay Area, Sacramento, Tri-Valley, South Bay), the Central Valley (Stockton, Fresno, Modesto), and Southern California (Los Angeles, Orange County, Inland Empire, and San Diego).',
            },
            {
              question: 'How do the 48-hour turnaround and 2-day bid cutoff work?',
              answer:
                'Processed-ahead packages download instantly, even inside 2 days of bid due. Unprocessed projects are completed within 48 hours and never delivered later than 2 days before bid due, so unprocessed projects within 2 days show as Unavailable to protect bid quality. If an order cannot be delivered (project cancelled or documents unavailable), your credit or payment refunds automatically and is recorded in your credit ledger.',
            },
            {
              question: 'How do Monday 7 AM Pacific saved-search alerts work?',
              answer:
                'Save a free California search by coating scope, ZIP code or city (minimum 75-mile radius), wage type, and project type to receive weekly matching bid suggestions every Monday at 7:00 AM Pacific. Portal buyers and subscribers also receive 3-day bid-due reminders on unlocked projects and 7-day / 1-day alerts before unused credits expire.',
            },
            {
              question: 'Do unlocked packages include free addenda and bidder updates?',
              answer:
                'Yes. Every unlocked project stays permanently in My Projects, downloadable as 1 combined PDF plus original-format files, with free updates whenever addenda, bid-date shifts, or new confirmed GCs are posted.',
            },
          ],
        },
        {
          id: 'privacy',
          title: 'Privacy',
          items: [
            {
              question: 'What information does Plan Panther collect?',
              answer:
                'We collect your email address, saved-search preferences (California ZIP or city, minimum 75-mile radius, and selected coating scopes), and any plans, specs, or walkthrough photos you upload for subscriber services. We do not sell personal information.',
            },
            {
              question: 'How are source project documents and sharing rights handled?',
              answer:
                'Original architectural plans, specifications, and issued addenda are included for download only where Plan Panther has the right to share them, governed by our Privacy Policy and Terms & Conditions.',
            },
            {
              question: 'How does Plan Panther handle cookies and optional analytics?',
              answer: `On ${BRAND.domain}, we store only strictly necessary browser preferences (language choice and privacy consent). Optional analytics or marketing scripts never load unless you explicitly opt in, and you can withdraw consent at any time from Cookie Settings in the footer.`,
            },
          ],
        },
      ];

  return (
    <section
      aria-labelledby="faq-page-heading"
      className="bg-background min-h-[82vh] pt-6 pb-20 lg:pt-10 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-[740px] px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          <span>{ui.backHome}</span>
        </button>

        <h1
          id="faq-page-heading"
          className="text-center text-[38px] sm:text-[50px] font-normal leading-[1.1] tracking-[-0.03em] text-foreground mb-14 sm:mb-16"
        >
          {isEs ? 'Preguntas frecuentes' : 'Common questions'}
        </h1>

        <div className="flex flex-col gap-16 sm:gap-20">
          {topics.map((topic) => (
            <section key={topic.id} aria-labelledby={`faq-topic-${topic.id}`}>
              <h2
                id={`faq-topic-${topic.id}`}
                className="text-center text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-foreground mb-7"
              >
                {topic.title}
              </h2>

              <div className="divide-y divide-border border-b border-border">
                {topic.items.map((item, idx) => {
                  const itemKey = `${topic.id}-${idx}`;
                  const isOpen = openKey === itemKey;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? null : itemKey)}
                        className="min-h-[64px] w-full py-5 text-left flex items-center justify-between gap-6 text-[15.5px] sm:text-[16.5px] font-normal text-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <PlusIcon
                          className={`size-[18px] shrink-0 text-foreground/75 transition-transform duration-150 ${
                            isOpen ? 'rotate-45 text-primary' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-6 pr-8 text-[15px] leading-relaxed text-muted-foreground">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
