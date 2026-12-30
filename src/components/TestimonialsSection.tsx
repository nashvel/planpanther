import { StarIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import BlurHighlight from './BlurHighlight';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import { LAUNCH_FLAGS } from '../config/brand';
import type { TestimonialItem } from '../data/planpantherData';

export function TestimonialsSection() {
  const { lang, data } = useLanguage();
  if (!LAUNCH_FLAGS.showTestimonials) return null;
  const { testimonialsSection } = data;
  const items = testimonialsSection.items as TestimonialItem[];

  const highlights =
    lang === 'es'
      ? ['cotizar más obras', 'sin aumentar nómina']
      : ['turn around more bids', 'without adding headcount'];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Editorial 12-Col Section Header (matches Bottleneck & Deliverables cadence) */}
        <AnimatedContent
          distance={50}
          duration={0.75}
          stagger={0.08}
          threshold={0.12}
          className="grid grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="col-span-12 lg:col-span-6">
            <span className="eyebrow text-primary block mb-2">
              {testimonialsSection.eyebrow}
            </span>
            <h2
              id="testimonials-heading"
              className="display text-4xl sm:text-5xl md:text-[52px] text-foreground text-balance"
            >
              <RisingInk text={testimonialsSection.headline} maxLift={10} radius={130} />
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <BlurHighlight
              text={testimonialsSection.description}
              highlights={highlights}
              className="text-lg text-muted-foreground leading-relaxed text-pretty"
            />
          </div>
        </AnimatedContent>

        {/* 3-Column Lifted Sheet Testimonial Cards */}
        <AnimatedContent
          distance={55}
          duration={0.8}
          stagger={0.09}
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {items.map((item) => (
            <figure
              key={item.name}
              className="bg-card border border-border rounded-[24px] p-7 sm:p-8 shadow-sheet flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/45"
            >
              <div className="flex flex-col gap-5">
                {/* Top Row: Scope Finish Tag + 5 Bare Stars */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                    <span
                      className="size-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.colorVar }}
                      aria-hidden="true"
                    />
                    <span>{item.scopeTag}</span>
                  </span>
                  <div
                    className="inline-flex items-center gap-0.5 text-[#F4C430]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <StarIcon key={starIdx} className="size-3.5" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                {/* Quote Body */}
                <blockquote className="text-[16px] text-foreground leading-relaxed text-pretty">
                  “{item.quote}”
                </blockquote>
              </div>

              {/* Bottom Attribution + Project Scope Pill */}
              <figcaption className="pt-5 border-t border-border flex flex-col gap-3.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-10 rounded-full bg-accent text-primary text-sm font-bold flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="text-sm font-bold text-foreground truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate mt-0.5">
                      {item.role} · {item.company}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                  <span>{item.location}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-background border border-border text-primary font-semibold tabular-nums">
                    {item.projectMetric}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
