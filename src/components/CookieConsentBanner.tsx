import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import {
  getStoredConsent,
  onOpenCookieSettings,
  saveConsent,
  type ConsentPreferences,
} from '../lib/consent';
import { applyConsentToTrackers } from '../lib/analytics';

interface CookieConsentBannerProps {
  onNavigate: (path: string) => void;
}

export function CookieConsentBanner({ onNavigate }: CookieConsentBannerProps) {
  const { lang } = useLanguage();
  const [stored, setStored] = useState<ConsentPreferences | null>(() => getStoredConsent());
  const [modalOpen, setModalOpen] = useState(false);
  const [analytics, setAnalytics] = useState<boolean>(() => stored?.analytics ?? false);
  const [marketing, setMarketing] = useState<boolean>(() => stored?.marketing ?? false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    applyConsentToTrackers(stored);
  }, [stored]);

  useEffect(() => {
    return onOpenCookieSettings(() => {
      const current = getStoredConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setModalOpen(true);
    });
  }, []);

  useEffect(() => {
    if (!modalOpen) {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setModalOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const handleAcceptAll = () => {
    const next = saveConsent({ analytics: true, marketing: true });
    setStored(next);
    setAnalytics(true);
    setMarketing(true);
    setModalOpen(false);
  };

  const handleRejectOptional = () => {
    const next = saveConsent({ analytics: false, marketing: false });
    setStored(next);
    setAnalytics(false);
    setMarketing(false);
    setModalOpen(false);
  };

  const handleSaveCustom = () => {
    const next = saveConsent({ analytics, marketing });
    setStored(next);
    setModalOpen(false);
  };

  const copy =
    lang === 'es'
      ? {
          title: 'Preferencias de privacidad',
          body: 'Usamos cookies esenciales para el idioma y el funcionamiento del sitio. Las cookies opcionales de analítica o marketing solo se activan si las aceptas.',
          acceptAll: 'Aceptar todas',
          reject: 'Solo esenciales',
          customize: 'Personalizar',
          save: 'Guardar preferencias',
          policyLink: 'Política de Cookies',
          necessaryTitle: 'Estrictamente necesarias',
          necessaryDesc: 'Idioma seleccionado, seguridad y funcionamiento básico del sitio.',
          alwaysOn: 'Siempre activas',
          analyticsTitle: 'Analítica y rendimiento',
          analyticsDesc: 'Nos ayuda a medir visitas, clics y rendimiento de páginas (GA4 / Clarity cuando están configurados).',
          marketingTitle: 'Marketing',
          marketingDesc: 'Medición de campañas publicitarias (Meta / LinkedIn cuando están configurados).',
        }
      : {
          title: 'Privacy & Cookie Preferences',
          body: 'We use strictly necessary storage for language and core functionality. Optional analytics or marketing scripts only load if you consent.',
          acceptAll: 'Accept all',
          reject: 'Reject optional',
          customize: 'Customize',
          save: 'Save preferences',
          policyLink: 'Cookie Policy',
          necessaryTitle: 'Strictly necessary',
          necessaryDesc: 'Language preference, core navigation, and security.',
          alwaysOn: 'Always on',
          analyticsTitle: 'Analytics & performance',
          analyticsDesc: 'Helps measure page visits, scroll depth, and CTA performance (GA4 / Clarity when configured).',
          marketingTitle: 'Marketing',
          marketingDesc: 'Campaign attribution tags (Meta Pixel / LinkedIn Insight when configured).',
        };

  return (
    <>
      {!stored && !modalOpen && (
        <aside
          aria-label={copy.title}
          style={{ position: 'fixed', right: '12px', bottom: '12px', zIndex: 55 }}
          className="w-[calc(100vw-24px)] max-w-md rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-4 sm:p-5 shadow-[0_18px_42px_-12px_rgba(7,16,26,0.28)]"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <h2 className="text-sm font-bold text-foreground">{copy.title}</h2>
            <button
              type="button"
              onClick={() => onNavigate('/cookies')}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer shrink-0"
            >
              {copy.policyLink}
            </button>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">{copy.body}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="min-h-10 px-4 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-92 transition-opacity cursor-pointer"
            >
              {copy.acceptAll}
            </button>
            <button
              type="button"
              onClick={handleRejectOptional}
              className="glass-button min-h-10 px-4 rounded-full text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              {copy.reject}
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="min-h-10 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {copy.customize}
            </button>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 60 }}
          className="flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close cookie preferences"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm cursor-pointer"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card text-foreground p-6 shadow-sheet"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
              <h2 id="cookie-prefs-title" className="text-base font-bold text-foreground">
                {copy.title}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie preferences"
                className="size-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
              >
                <CloseIcon className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-border my-2">
              <div className="py-3.5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-foreground">{copy.necessaryTitle}</div>
                  <p className="text-xs text-muted-foreground mt-0.5">{copy.necessaryDesc}</p>
                </div>
                <span className="text-xs font-semibold text-primary shrink-0">{copy.alwaysOn}</span>
              </div>

              <label className="py-3.5 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-foreground">{copy.analyticsTitle}</div>
                  <p className="text-xs text-muted-foreground mt-0.5">{copy.analyticsDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 size-4 accent-primary cursor-pointer shrink-0"
                />
              </label>

              <label className="py-3.5 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-foreground">{copy.marketingTitle}</div>
                  <p className="text-xs text-muted-foreground mt-0.5">{copy.marketingDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 size-4 accent-primary cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleRejectOptional}
                className="glass-button min-h-10 px-4 rounded-full text-foreground text-xs font-semibold cursor-pointer"
              >
                {copy.reject}
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-10 px-5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-92 transition-opacity cursor-pointer"
              >
                {copy.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
