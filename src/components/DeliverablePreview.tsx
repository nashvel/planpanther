import { ArrowUpRight, Building2, FileSpreadsheet, Map } from 'lucide-react';
import { DELIVERABLE_CARDS, type DeliverableCard } from '../data/planpantherData';

interface DeliverablePreviewProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

const DELIVERABLE_ICONS: Record<DeliverableCard['iconName'], typeof FileSpreadsheet> = {
  FileSpreadsheet,
  Map,
  Building2,
};

export function DeliverablePreview({ onSelectProjectMode }: DeliverablePreviewProps) {
  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="bg-ink py-16 lg:py-24 border-b border-ink-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="eyebrow text-primary-bright block mb-2">WHAT YOU GET</span>
          <h2
            id="deliverables-heading"
            className="display text-4xl sm:text-5xl md:text-[52px] text-ink-foreground"
          >
            ONE PACKAGE. READY TO PRICE.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {DELIVERABLE_CARDS.map((card) => {
            const Icon = DELIVERABLE_ICONS[card.iconName];
            return (
              <article
                key={card.eyebrow}
                className="bg-ink-surface border border-ink-border border-t-2 border-t-primary-bright rounded-lg p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="eyebrow text-primary-bright">{card.eyebrow}</span>
                    <div className="size-9 rounded-md bg-primary/20 border border-primary-bright/30 flex items-center justify-center text-primary-bright">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="display text-[28px] leading-[1.05] text-ink-foreground mb-2">
                    {card.title}
                  </h3>
                  <p className="text-base text-ink-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-ink-border flex items-center justify-between gap-2">
                  <span className="eyebrow text-ink-muted">{card.format}</span>
                  <span className="eyebrow text-primary-bright">{card.badge}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-Width Blue Overflow-Partner Callout Band */}
        <div className="bg-primary border border-primary-bright/40 rounded-lg p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="eyebrow text-primary-foreground block mb-1">
              OVERFLOW ESTIMATING PARTNER
            </span>
            <h3 className="display text-[28px] leading-[1.05] text-primary-foreground mb-1">
              ALREADY HAVE AN ESTIMATING TEAM?
            </h3>
            <p className="text-base text-primary-foreground/95 leading-relaxed">
              Use PlanPanther strictly as your on-demand overflow bench during peak bid
              weeks. No retainers, no long-term contracts.
            </p>
          </div>
          <a
            href="#start"
            onClick={() => onSelectProjectMode?.('project')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-card text-foreground border border-border text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Send an overflow project</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
