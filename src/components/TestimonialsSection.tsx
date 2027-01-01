import { useState } from 'react';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import { LAUNCH_FLAGS } from '../config/brand';

interface PlaceholderTestimonialSlot {
  id: string;
  variant: 'company' | 'avatar';
  companyMark?: string;
  avatarSrc?: string;
  quote: string;
  authorLabel: string;
  roleLabel: string;
}

export function TestimonialsSection() {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const [showAll, setShowAll] = useState(false);

  if (!LAUNCH_FLAGS.showTestimonials) return null;

  // TODO: Replace each placeholder slot with verified pilot contractor quotes, real names, and approved company marks before public launch.
  const slots: PlaceholderTestimonialSlot[] = isEs
    ? [
        {
          id: 'slot-1',
          variant: 'company',
          companyMark: '[LOGO CONTRATISTA 01]',
          quote:
            '[Cita verificada de piloto 01: espacio reservado para testimonio real de contratista de recubrimientos en el Norte de California sobre el ahorro de tiempo en cuantificación de planos epóxicos y zócalo sanitario.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Estimador principal · Sacramento, CA',
        },
        {
          id: 'slot-2',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-1.jpg',
          quote:
            '[Cita verificada de piloto 02: espacio reservado para opinión real sobre los paquetes medidos de cemento uretano, resumen de especificaciones División 09 y listas de contratistas generales confirmados.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Director de estimación · Área de la Bahía',
        },
        {
          id: 'slot-3',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-2.jpg',
          quote:
            '[Cita verificada de piloto 03: espacio reservado para testimonio real sobre desbloquear proyectos individuales en efectivo frente a créditos mensuales y cómo esto ayudó a cotizar más licitaciones a tiempo.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Gerente de operaciones · Valle Central',
        },
        {
          id: 'slot-4',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-3.jpg',
          quote:
            '[Cita verificada de piloto 04: espacio reservado para cita corta sobre las alertas gratuitas de lunes a las 7 AM PT dentro de un radio de 75+ millas.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Socio fundador · Sur de California',
        },
        {
          id: 'slot-5',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-4.jpg',
          quote:
            '[Cita verificada de piloto 05: espacio reservado para cita breve sobre encontrar requisitos de humedad ASTM F2170 y juntas en el resumen técnico.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Estimador de obra · San José, CA',
        },
        {
          id: 'slot-6',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-5.jpg',
          quote:
            '[Cita verificada de piloto 06: espacio reservado para opinión real sobre el acceso permanente en Mis Proyectos y las adendas gratuitas.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Líder de licitaciones · Fresno, CA',
        },
        {
          id: 'slot-7',
          variant: 'company',
          companyMark: '[LOGO CONTRATISTA 07]',
          quote:
            '[Cita verificada de piloto 07: espacio reservado para testimonio real sobre enviar invitaciones propias mediante Procesar mi proyecto con entrega en 48 horas y rondas de corrección incluidas.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'VP de operaciones · Condado de Orange',
        },
        {
          id: 'slot-8',
          variant: 'company',
          companyMark: '[LOGO CONTRATISTA 08]',
          quote:
            '[Cita verificada de piloto 08: espacio reservado para experiencia real convirtiendo bocetos de recorrido en planos digitales y propuestas listas con Plano y propuesta de visita.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Gerente de proyecto · San Diego, CA',
        },
        {
          id: 'slot-9',
          variant: 'company',
          companyMark: '[LOGO CONTRATISTA 09]',
          quote:
            '[Cita verificada de piloto 09: espacio reservado para testimonio real sobre la cobertura de concreto pulido y sellado en bodegas comerciales de gran formato en California.]',
          authorLabel: '[Nombre del contratista]',
          roleLabel: 'Director comercial · Inland Empire, CA',
        },
      ]
    : [
        {
          id: 'slot-1',
          variant: 'company',
          companyMark: '[CONTRACTOR LOGO 01]',
          quote:
            '[Verified pilot quote placeholder 01: reserved for a real Northern California floor-coatings contractor quote on cutting takeoff hours on measured epoxy and integral cove base packages.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Chief Estimator · Sacramento, CA',
        },
        {
          id: 'slot-2',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-1.jpg',
          quote:
            '[Verified pilot quote placeholder 02: reserved for real contractor feedback on receiving measured urethane cement plans, distilled Division 09 spec summaries, and confirmed GC bidder lists in one download.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Estimating Director · Bay Area, CA',
        },
        {
          id: 'slot-3',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-2.jpg',
          quote:
            '[Verified pilot quote placeholder 03: reserved for a real quote on unlocking measured California bid packages with 1 credit vs. posted cash tiers and pricing bids faster without adding overhead.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Operations Manager · Central Valley, CA',
        },
        {
          id: 'slot-4',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-3.jpg',
          quote:
            '[Verified pilot quote placeholder 04: reserved for a short contractor note on Monday 7 AM Pacific saved-search alerts across a 75+ mile California territory.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Co-Founder · Southern California',
        },
        {
          id: 'slot-5',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-4.jpg',
          quote:
            '[Verified pilot quote placeholder 05: reserved for a concise quote on catching ASTM F2170 moisture limits and joint-fill details inside the spec summary.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Senior Estimator · San Jose, CA',
        },
        {
          id: 'slot-6',
          variant: 'avatar',
          avatarSrc: '/assets/testimonials/avatar-5.jpg',
          quote:
            '[Verified pilot quote placeholder 06: reserved for real feedback on permanent My Projects access with free addenda and new bidder updates.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Preconstruction Lead · Fresno, CA',
        },
        {
          id: 'slot-7',
          variant: 'company',
          companyMark: '[CONTRACTOR LOGO 07]',
          quote:
            '[Verified pilot quote placeholder 07: reserved for a real subscriber quote on submitting private bid invites through Process my project with 48-hour delivery and included correction rounds.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'VP of Operations · Orange County, CA',
        },
        {
          id: 'slot-8',
          variant: 'company',
          companyMark: '[CONTRACTOR LOGO 08]',
          quote:
            '[Verified pilot quote placeholder 08: reserved for real feedback on turning site walkthrough sketches into clean digital plan drawings and pre-filled proposals.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Project Manager · San Diego, CA',
        },
        {
          id: 'slot-9',
          variant: 'company',
          companyMark: '[CONTRACTOR LOGO 09]',
          quote:
            '[Verified pilot quote placeholder 09: reserved for a real quote on large-format polished and sealed concrete warehouse takeoffs across California.]',
          authorLabel: '[Contractor Name]',
          roleLabel: 'Commercial Director · Inland Empire, CA',
        },
      ];

  const visibleSlots = showAll ? slots : slots.slice(0, 6);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="testimonial-section-bg py-16 lg:py-24 border-b border-border scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <AnimatedContent
          distance={28}
          duration={0.65}
          threshold={0.12}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <SectionTitle
            index="07"
            sectionId="testimonials"
            align="center"
            label={isEs ? 'Comentarios de contratistas' : 'Contractor feedback'}
            className="mb-4"
          />
          <h2
            id="testimonials-heading"
            className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-foreground"
          >
            <RisingInk
              text={
                isEs
                  ? 'Lo que dicen los contratistas en California'
                  : 'What California contractors say'
              }
              maxLift={7}
              radius={120}
            />
          </h2>
          <p className="mt-2 font-mono text-[11.5px] text-muted-foreground">
            {isEs
              ? 'Vista previa de diseño · Reemplazar con citas verificadas de contratistas piloto antes del lanzamiento'
              : 'Layout preview · Replace placeholders with verified pilot contractor quotes before launch'}
          </p>
        </AnimatedContent>

        {/* 3-Column Staggered Masonry Grid (matches reference screenshots) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleSlots.map((slot) => (
            <figure
              key={slot.id}
              className="testimonial-card-surface break-inside-avoid rounded-[20px] p-6 sm:p-7 flex flex-col gap-5"
            >
              {slot.variant === 'company' && slot.companyMark && (
                <div className="font-mono text-[12px] font-bold tracking-[0.04em] text-foreground/85">
                  {slot.companyMark}
                </div>
              )}

              <blockquote className="text-[14.5px] leading-[1.6] text-foreground/90 text-pretty">
                “{slot.quote}”
              </blockquote>

              {slot.variant === 'avatar' && slot.avatarSrc ? (
                <figcaption className="flex items-center gap-3 pt-1">
                  <img
                    src={slot.avatarSrc}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="testimonial-avatar-surface size-9 shrink-0 rounded-full object-cover block"
                  />
                  <div className="min-w-0 leading-snug">
                    <div className="font-mono text-[12.5px] font-medium text-foreground truncate">
                      {slot.authorLabel}
                    </div>
                    <div className="text-[12.5px] text-muted-foreground truncate">
                      {slot.roleLabel}
                    </div>
                  </div>
                </figcaption>
              ) : (
                <figcaption className="pt-1 leading-snug">
                  <div className="font-mono text-[12.5px] font-medium text-foreground">
                    {slot.authorLabel}
                  </div>
                  <div className="text-[12.5px] text-muted-foreground">
                    {slot.roleLabel}
                  </div>
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        {/* Centered Show more / Show less Outlined Toggle */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-foreground/45 bg-transparent px-5 text-[14px] font-medium text-foreground hover:border-foreground hover:bg-foreground/[0.04] transition-colors cursor-pointer"
          >
            {showAll
              ? isEs
                ? 'Mostrar menos'
                : 'Show less'
              : isEs
                ? 'Mostrar más'
                : 'Show more'}
          </button>
        </div>
      </div>
    </section>
  );
}
