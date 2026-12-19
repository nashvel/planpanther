import {
  ClipboardList,
  FileText,
  LifeBuoy,
  Ruler,
  Search,
  Users,
} from 'lucide-react';
import { FLOOR_FINISH_CHIPS, SERVICES, type ServiceItem } from '../data/planpantherData';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Search> = {
  Search,
  FileText,
  Ruler,
  Users,
  ClipboardList,
  LifeBuoy,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-card border-b border-border py-16 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">Services · Division 09</p>
          <h2 id="services-heading" className="mt-4 display text-5xl sm:text-6xl text-foreground">
            Everything before the unit price.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Built around how commercial flooring estimators qualify, measure, and bid
            work under tight deadlines.
          </p>
        </div>

        {/* 6-tile grid: 1px gaps form crisp hairlines */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg border border-border overflow-hidden">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.index}
                className="bg-card p-7 hover:bg-accent transition-colors flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="size-7 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {service.index}
                  </span>
                </div>

                <div>
                  <h3 className="display text-2xl text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Finishes chips */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="eyebrow text-muted-foreground">Finishes we measure</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {FLOOR_FINISH_CHIPS.map((finish) => (
              <li
                key={finish}
                className="rounded-sm border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
              >
                {finish}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
