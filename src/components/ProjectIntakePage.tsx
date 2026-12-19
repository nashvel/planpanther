import { ArrowLeftIcon, SearchIcon } from './Icons';
import { BidRequestModal } from './BidRequestModal';
import { useLanguage } from '../context/LanguageContext';

interface ProjectIntakePageProps {
  initialMode: 'sourcing' | 'project';
  selectedProjectTitle?: string;
  onBackHome: () => void;
  onBrowseProjects: () => void;
}

export function ProjectIntakePage({
  initialMode,
  selectedProjectTitle,
  onBackHome,
  onBrowseProjects,
}: ProjectIntakePageProps) {
  const { data, ui } = useLanguage();
  const { startSection, site } = data;

  return (
    <section
      aria-labelledby="start-page-heading"
      className="bg-ink text-ink-foreground py-12 lg:py-20 min-h-[80vh]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-ink-border">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-primary-bright transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <button
            type="button"
            onClick={onBrowseProjects}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary-bright hover:text-ink-foreground transition-colors cursor-pointer"
          >
            <SearchIcon className="size-3.5" aria-hidden="true" />
            <span>{ui.browseActiveProjects}</span>
          </button>
        </div>

        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Copy + Cutout Model (Pose 3) + Phone Card */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="eyebrow text-primary-bright block mb-2">
                {startSection.eyebrow}
              </span>
              <h1
                id="start-page-heading"
                className="display text-4xl sm:text-5xl md:text-[56px] text-ink-foreground mb-4"
              >
                {startSection.headline}
              </h1>
              <p className="text-lg text-ink-muted leading-relaxed text-pretty">
                {startSection.description}
              </p>
            </div>

            <div className="flex justify-center lg:justify-start">
              <img
                src={startSection.spokesperson.src}
                alt={startSection.spokesperson.alt}
                width={startSection.spokesperson.width}
                height={startSection.spokesperson.height}
                loading="eager"
                decoding="async"
                className="w-full max-w-[280px] h-auto block select-none"
              />
            </div>

            <div className="bg-ink-surface border border-ink-border border-t-2 border-t-primary-bright rounded-lg p-8 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ink-muted">
                  {startSection.phoneCard.eyebrow}
                </span>
                <span className="eyebrow text-primary-bright">
                  {startSection.phoneCard.badge}
                </span>
              </div>
              <a
                href={site.phoneHref}
                className="display text-4xl sm:text-5xl md:text-[60px] text-primary-bright hover:text-ink-foreground transition-colors tabular-nums"
              >
                {site.phoneDisplay}
              </a>
              <p className="text-sm text-ink-muted">{site.deskHours}</p>
            </div>
          </div>

          {/* Right Column: Lifted White Project Intake Sheet */}
          <div className="col-span-12 lg:col-span-7">
            <BidRequestModal
              initialMode={initialMode}
              selectedProjectTitle={selectedProjectTitle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
