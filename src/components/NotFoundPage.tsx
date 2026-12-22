import { ArrowRightIcon, SearchIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

interface NotFoundPageProps {
  onBackHome: () => void;
  onBrowseProjects: () => void;
  onStartProject: () => void;
}

export function NotFoundPage({
  onBackHome,
  onBrowseProjects,
  onStartProject,
}: NotFoundPageProps) {
  const { lang, ui } = useLanguage();
  const isEs = lang === 'es';

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto w-full max-w-2xl px-5 sm:px-8 text-center">
        <span className="eyebrow text-primary block mb-3">404 · {isEs ? 'PÁGINA NO ENCONTRADA' : 'PAGE NOT FOUND'}</span>
        <h1 className="display text-5xl sm:text-6xl text-foreground mb-4">
          {isEs ? 'ESTA HOJA NO ESTÁ EN EL PLANO.' : 'THIS SHEET IS NOT IN THE SET.'}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
          {isEs
            ? 'La URL que buscaste no existe o fue movida. Vuelve al inicio, explora proyectos activos o solicita una cuantificación División 09.'
            : 'The URL you requested does not exist or has moved. Return home, browse active commercial bids, or open a Division 09 project intake sheet.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <span>{ui.backHome}</span>
          </button>
          <button
            type="button"
            onClick={onBrowseProjects}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md border border-border bg-card text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
            <span>{ui.browseActiveProjects}</span>
          </button>
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md border border-border bg-card text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <span>{ui.openIntakeSheet}</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
