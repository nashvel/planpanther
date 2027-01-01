import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SectionTitleProps {
  index?: string;
  label: string;
  sectionId?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  index,
  label,
  sectionId,
  align = 'left',
  className = '',
}: SectionTitleProps) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const ref = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleInteract = () => {
    if (!sectionId) return;
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${sectionId}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${window.location.search}#${sectionId}`
    );
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1600);
  };

  const innerContent = (
    <>
      {index && (
        <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-foreground px-2 font-mono text-[14px] font-bold tracking-[0.04em] text-background transition-transform duration-200 group-hover/section:-translate-y-0.5 tabular-nums">
          {index}
        </span>
      )}

      <span className="relative inline-block px-2 py-0.5 font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-foreground leading-tight">
        <span
          aria-hidden="true"
          className={`section-title-highlight pointer-events-none absolute inset-x-0 bottom-0.5 h-[62%] rounded-[6px] origin-left transition-transform duration-500 ease-out ${
            revealed ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
        <span className="relative z-10">
          {copied ? (isEs ? 'Enlace copiado' : 'Section link copied') : label}
        </span>
      </span>

      {sectionId && (
        <span
          aria-hidden="true"
          className={`font-mono text-[17px] font-bold transition-all duration-150 ${
            copied
              ? 'opacity-100 text-primary translate-x-0'
              : 'opacity-0 -translate-x-1 text-primary group-hover/section:opacity-100 group-hover/section:translate-x-0 group-focus-visible/section:opacity-100 group-focus-visible/section:translate-x-0'
          }`}
        >
          {copied ? '✓' : '#'}
        </span>
      )}
    </>
  );

  return (
    <div
      ref={ref}
      className={`${align === 'center' ? 'flex justify-center' : 'flex justify-start'} ${className}`}
    >
      {sectionId ? (
        <button
          type="button"
          onClick={handleInteract}
          aria-label={
            isEs ? `Copiar enlace a ${label}` : `Copy link to ${label} section`
          }
          className="group/section inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
        >
          {innerContent}
        </button>
      ) : (
        <div className="group/section inline-flex items-center gap-3">
          {innerContent}
        </div>
      )}
    </div>
  );
}
