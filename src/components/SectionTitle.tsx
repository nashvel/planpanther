import { useEffect, useRef, useState } from 'react';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

interface SectionTitleProps {
  index?: string;
  label: string;
  sectionId?: string;
  headingId?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  label,
  sectionId,
  headingId,
  align = 'left',
  className = '',
}: SectionTitleProps) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const timerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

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
      <span>
        {copied ? (
          isEs ? 'Enlace copiado' : 'Section link copied'
        ) : (
          <RisingInk text={label} maxLift={7} radius={120} />
        )}
      </span>

      {sectionId && (
        <span
          aria-hidden="true"
          className={`font-mono text-[20px] sm:text-[24px] font-bold transition-all duration-150 ${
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
      className={`${align === 'center' ? 'flex justify-center' : 'flex justify-start'} ${className}`}
    >
      <h2
        id={headingId}
        className={`font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground text-balance ${
          align === 'center' ? 'text-center' : 'text-left'
        }`}
      >
        {sectionId ? (
          <button
            type="button"
            onClick={handleInteract}
            aria-label={
              isEs ? `Copiar enlace a ${label}` : `Copy link to ${label} section`
            }
            className={`group/section inline-flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg ${
              align === 'center' ? 'justify-center text-center' : 'text-left'
            }`}
          >
            {innerContent}
          </button>
        ) : (
          <span className="group/section inline-flex items-center gap-2.5">
            {innerContent}
          </span>
        )}
      </h2>
    </div>
  );
}
