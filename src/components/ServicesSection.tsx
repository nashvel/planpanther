import {
  Calculator,
  FileText,
  Layers,
  Radar,
  Ruler,
  Users,
} from 'lucide-react';
import {
  SERVICES,
  SUPPORTED_FINISH_CHIPS,
  type ServiceItem,
} from '../data/planpantherData';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Radar> = {
  Radar,
  FileText,
  Ruler,
  Users,
  Layers,
  Calculator,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="eyebrow text-primary block mb-2">SERVICES</span>
          <h2
            id="services-heading"
            className="display text-4xl sm:text-5xl md:text-[52px] text-foreground"
          >
            EVERYTHING BEFORE THE UNIT PRICE.
          </h2>
        </div>

        {/* 3x2 Hairline Tile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.index}
                className="p-8 border-r border-b border-border flex flex-col justify-between gap-6 bg-card hover:bg-background transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="size-10 rounded-md bg-accent/50 border border-primary/20 flex items-center justify-center text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="eyebrow text-muted-foreground tabular-nums">
                    {service.index}
                  </span>
                </div>

                <div>
                  <h3 className="display text-[28px] leading-[1.05] text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <span className="eyebrow text-primary pt-3 border-t border-border">
                  {service.footer}
                </span>
              </article>
            );
          })}
        </div>

        {/* Supported Division 09 Finishes Square 2px Chips */}
        <div className="mt-8 pt-8 border-t border-border">
          <span className="eyebrow text-muted-foreground block mb-4">
            SUPPORTED DIVISION 09 FINISHES
          </span>
          <ul className="flex flex-wrap gap-2">
            {SUPPORTED_FINISH_CHIPS.map((chip) => (
              <li
                key={chip.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-border bg-card font-mono text-[13px] text-foreground"
              >
                {chip.colorVar && (
                  <span
                    className="size-2 rounded-sm shrink-0"
                    style={{ backgroundColor: chip.colorVar }}
                    aria-hidden="true"
                  />
                )}
                <span>{chip.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
