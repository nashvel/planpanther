import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { CloseIcon, FileTextIcon, SearchIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import type { CoatingScopeCode, CommercialProjectItem } from '../data/planpantherData';

interface ProjectSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const SCOPE_LABELS: Record<CoatingScopeCode, { en: string; es: string }> = {
  EPX: { en: 'Epoxy', es: 'Epóxico' },
  UC: { en: 'Urethane Cement', es: 'Cemento Uretano' },
  PC: { en: 'Polished Concrete', es: 'Concreto Pulido' },
  SC: { en: 'Sealed Concrete', es: 'Concreto Sellado' },
};

function projectHaystack(project: CommercialProjectItem, lang: 'en' | 'es') {
  const scopes = project.finishes
    .map((code) => `${code} ${SCOPE_LABELS[code][lang]}`)
    .join(' ');
  return [
    project.id,
    project.title,
    project.city,
    project.county,
    project.region,
    project.zip,
    project.sector,
    project.projectType,
    scopes,
  ]
    .join(' ')
    .toLowerCase();
}

export function ProjectSearchModal({ open, onClose, onNavigate }: ProjectSearchModalProps) {
  const { lang, data } = useLanguage();
  const copy = data.site.search;
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useBodyScrollLock(open);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return projects.filter((project) => projectHaystack(project, lang).includes(q));
  }, [projects, query, lang]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!open) return null;

  const openProject = (id: string) => {
    onClose();
    onNavigate(`/projects/${id}`);
  };

  const openAllResults = () => {
    const q = query.trim();
    onClose();
    onNavigate(q ? `/projects?q=${encodeURIComponent(q)}` : '/projects');
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!results.length) return;
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const selected = results[activeIndex];
      if (selected) openProject(selected.id);
      else if (query.trim()) openAllResults();
    }
  };

  const showEmpty = query.trim().length > 0 && results.length === 0;
  const showIdle = query.trim().length === 0;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]">
      <button
        type="button"
        aria-label={copy.closeHint}
        className="absolute inset-0 bg-black/30 backdrop-blur-[3px] cursor-pointer"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogLabel}
        className="glass-popover-surface relative z-10 w-full max-w-[640px] overflow-hidden rounded-[28px]"
      >
        <div className="p-3 sm:p-4">
          <label className="glass-control-pill flex items-center gap-3 rounded-2xl px-3.5 py-3 focus-within:ring-2 focus-within:ring-primary/65">
            <SearchIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-base sm:text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={copy.clearLabel}
                className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            )}
          </label>
        </div>

        <div ref={listRef} className="max-h-[min(52vh,420px)] overflow-y-auto px-3 pb-3 sm:px-4">
          {showIdle && (
            <div className="px-2 py-6 text-center">
              <p className="text-sm text-muted-foreground">{copy.emptyHint}</p>
              <p className="mt-4 text-sm text-muted-foreground">{copy.trySearching}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="glass-control-pill rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showEmpty && (
            <div className="px-2 py-10 text-center">
              <SearchIcon className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
              <p className="mt-4 text-base text-foreground">
                {copy.noResults} "{query.trim()}"
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{copy.trySearching}</p>
              <div className="mt-3 flex flex-col items-center gap-1.5">
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="text-sm font-semibold text-foreground hover:text-primary cursor-pointer"
                  >
                    » {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length > 0 && (
            <div>
              <p className="px-2 pb-2 text-sm font-medium text-muted-foreground">{copy.resultsLabel}</p>
              <ul className="flex flex-col gap-1.5">
                {results.map((project, index) => {
                  const active = index === activeIndex;
                  const scopes = project.finishes
                    .map((code) => SCOPE_LABELS[code][lang])
                    .join(' · ');
                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        data-active={active ? 'true' : undefined}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => openProject(project.id)}
                        className={`flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-foreground text-background'
                            : 'bg-muted/70 text-foreground hover:bg-muted'
                        }`}
                      >
                        <FileTextIcon
                          className={`mt-0.5 size-5 shrink-0 ${
                            active ? 'text-background' : 'text-muted-foreground'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-semibold">
                            {project.title}
                          </span>
                          <span
                            className={`mt-0.5 block truncate text-sm ${
                              active ? 'text-background/75' : 'text-muted-foreground'
                            }`}
                          >
                            {project.id} · {project.city}, {project.county} · {scopes}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={openAllResults}
                className="mt-2 w-full rounded-2xl px-3 py-2.5 text-left text-sm font-medium text-primary hover:bg-muted cursor-pointer"
              >
                {copy.seeAll}
              </button>
            </div>
          )}
        </div>

        <div className="glass-divider flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              <kbd className="glass-control-pill rounded-md px-1.5 py-0.5 font-mono">↵</kbd>{' '}
              {copy.selectHint}
            </span>
            <span>
              <kbd className="glass-control-pill rounded-md px-1.5 py-0.5 font-mono">↑</kbd>{' '}
              <kbd className="glass-control-pill rounded-md px-1.5 py-0.5 font-mono">↓</kbd>{' '}
              {copy.navigateHint}
            </span>
            <span>
              <kbd className="glass-control-pill rounded-md px-1.5 py-0.5 font-mono">esc</kbd>{' '}
              {copy.closeHint}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
