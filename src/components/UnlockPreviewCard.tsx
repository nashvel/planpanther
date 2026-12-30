import { ArrowRightIcon, LockIcon, MapPinIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import type { CommercialProjectItem, FinishChipItem } from '../data/planpantherData';

interface UnlockPreviewCardProps {
  onOpenProject: (code: string) => void;
  onBrowseProjects: () => void;
}

export function UnlockPreviewCard({ onOpenProject, onBrowseProjects }: UnlockPreviewCardProps) {
  const { lang, data } = useLanguage();
  const preview = data.hero.unlockPreview;
  const project = data.projectSearchPage.projects[0] as CommercialProjectItem;
  const finishes = data.servicesSection.supportedFinishes as FinishChipItem[];
  const lockedItems = data.deliverablesSection.cards.map((card) => card.title);

  const scopeLabels = project.finishes.map((code) => {
    const match = finishes.find((finish) => finish.code === code);
    return match?.label ?? code;
  });

  const wageLabels: Record<CommercialProjectItem['wageType'], string> =
    lang === 'es'
      ? {
          Private: 'Privado',
          'Prevailing wage': 'Salario prevaleciente',
          'Davis-Bacon': 'Davis-Bacon',
          Union: 'Sindical',
        }
      : {
          Private: 'Private',
          'Prevailing wage': 'Prevailing wage',
          'Davis-Bacon': 'Davis-Bacon',
          Union: 'Union',
        };

  return (
    <article className="w-full max-w-[460px] bg-card border border-border rounded-[22px] shadow-sheet overflow-hidden">
      <div className="px-5 pt-5 pb-4 border-b border-border">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="eyebrow text-primary">{preview.sampleEyebrow}</span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
            {project.id}
          </span>
        </div>
        <h2 className="display text-[28px] leading-[1.02] text-foreground mb-2">{project.title}</h2>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPinIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
          <span>
            {project.city}, {project.county}
          </span>
        </p>
      </div>

      <div className="px-5 py-4 bg-background/70">
        <span className="eyebrow text-muted-foreground block mb-3">{preview.freeLabel}</span>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {preview.scopesLabel}
            </dt>
            <dd className="mt-1 font-medium text-foreground">{scopeLabels.join(' · ')}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {preview.dueLabel}
            </dt>
            <dd className="mt-1 font-medium text-foreground tabular-nums">{project.bidDue}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {preview.wageLabel}
            </dt>
            <dd className="mt-1 font-medium text-foreground">{wageLabels[project.wageType]}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {preview.gcCountLabel}
            </dt>
            <dd className="mt-1 font-medium text-foreground tabular-nums">{project.gcCount}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">{preview.noAddress}</p>
      </div>

      <div className="px-5 py-4 bg-ink text-ink-foreground">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="eyebrow text-primary-bright">{preview.lockedLabel}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            <LockIcon className="size-3.5" aria-hidden="true" />
            {project.processed ? preview.statusReady : preview.statusLater}
          </span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
          {lockedItems.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-ink-foreground/90">
              <LockIcon className="size-3.5 text-primary-bright shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-ink-muted mb-4">{preview.lockedNote}</p>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => onOpenProject(project.id)}
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
          >
            <span>
              {preview.unlockCta} · {preview.creditLabel} {preview.orCash} ${project.cashPrice}
            </span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onBrowseProjects}
            className="inline-flex items-center justify-center h-11 px-4 rounded-md border border-ink-border text-sm font-semibold text-ink-foreground hover:border-primary-bright hover:text-primary-bright transition-colors cursor-pointer"
          >
            {preview.browseCta}
          </button>
        </div>
      </div>
    </article>
  );
}
