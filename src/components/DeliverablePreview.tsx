import { ArrowRight } from 'lucide-react';
import { DELIVERABLE_CARDS } from '../data/planpantherData';

interface DeliverablePreviewProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

export function DeliverablePreview({ onSelectProjectMode }: DeliverablePreviewProps) {
  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="bg-ink bg-grid-ink text-ink-foreground border-b border-ink-border py-16 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary-bright">What you get</p>
          <h2 id="deliverables-heading" className="mt-4 display text-5xl sm:text-6xl text-ink-foreground">
            One package. <span className="text-primary-bright">Ready to price.</span>
          </h2>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed">
            Every qualified commercial project arrives in your inbox with the three files
            your estimating team needs to turn a number fast.
          </p>
        </div>

        {/* 3 Deliverable Cards on Ink */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DELIVERABLE_CARDS.map((card) => (
            <article
              key={card.eyebrow}
              className="rounded-lg border border-ink-border bg-ink p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="eyebrow text-primary-bright">{card.eyebrow}</p>
                <h3 className="mt-4 display text-3xl text-ink-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
              <p className="pt-4 border-t border-ink-border font-mono text-xs text-ink-muted">
                {card.meta}
              </p>
            </article>
          ))}
        </div>

        {/* Blue Overflow-Partner Callout Band */}
        <div className="mt-10 rounded-lg bg-primary text-primary-foreground p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-foreground/85">Overflow estimating partner</p>
            <h3 className="mt-3 display text-4xl sm:text-5xl text-primary-foreground">
              Already have an estimating team?
            </h3>
            <p className="mt-3 text-base text-primary-foreground/90 leading-relaxed">
              Send us the drawings your estimators don&apos;t have hours for during peak
              bid weeks. We turn around clean SF/LF takeoffs and spec cutsheets without
              adding headcount.
            </p>
          </div>

          <a
            href="#start"
            onClick={() => onSelectProjectMode?.('project')}
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-secondary text-secondary-foreground text-base font-semibold hover:bg-card transition-colors whitespace-nowrap shrink-0"
          >
            Send an overflow project
            <ArrowRight className="size-4 text-primary" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
