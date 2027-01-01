import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CloseIcon, GoogleIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const COLLAGE = [
  { src: '/assets/services/service_takeoffs.webp', className: 'col-span-2 row-span-2' },
  { src: '/assets/finishes/finish_epoxy.jpg', className: 'col-span-2 row-span-2' },
  { src: '/assets/services/service_specs.webp', className: 'col-span-2 row-span-2' },
  { src: '/assets/services/service_gc_contacts.webp', className: 'col-span-3 row-span-3' },
  { src: '/assets/services/service_sourcing.webp', className: 'col-span-3 row-span-3' },
  { src: '/assets/finishes/finish_porcelain.jpg', className: 'col-span-2 row-span-2' },
  { src: '/assets/services/service_cutsheets.webp', className: 'col-span-4 row-span-2' },
];

export function SignInModal({ open, onClose, onNavigate }: SignInModalProps) {
  const { data } = useLanguage();
  const copy = data.site.signInModal;
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [phaseNote, setPhaseNote] = useState(false);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      setEmail('');
      setError('');
      setPhaseNote(false);
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => emailRef.current?.focus(), 40);
    const onKey = (event: KeyboardEvent) => {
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
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const showPhaseNote = () => {
    setError('');
    setPhaseNote(true);
  };

  const handleEmail = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setPhaseNote(false);
      setError(copy.invalidEmail);
      return;
    }
    showPhaseNote();
  };

  const goLegal = (path: string) => {
    onClose();
    onNavigate(path);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <button
        type="button"
        aria-label={copy.close}
        className="signin-modal-backdrop absolute inset-0 bg-foreground/25 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="signin-modal-surface relative z-10 grid max-h-[calc(100dvh-2rem)] w-full max-w-[980px] overflow-hidden rounded-[32px] bg-card shadow-[0_30px_80px_rgba(7,16,26,0.28)] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="signin-modal-control absolute right-3 top-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-card text-foreground shadow-sm hover:bg-muted transition-colors cursor-pointer"
        >
          <CloseIcon className="size-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center justify-center px-6 py-12 sm:px-10 md:py-14">
          <BrandLogo size="footer" />
          <h2 id={titleId} className="mt-5 text-center text-[28px] font-semibold tracking-[-0.03em] text-foreground sm:text-[32px]">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-[320px] text-center text-[15px] leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>

          <button
            type="button"
            onClick={showPhaseNote}
            className="signin-modal-control mt-7 inline-flex h-12 w-full max-w-[340px] items-center justify-center gap-2.5 rounded-full bg-muted text-[15px] font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            <GoogleIcon className="size-5" />
            <span>{copy.google}</span>
          </button>

          <div className="mt-5 flex w-full max-w-[340px] items-center gap-3 text-[13px] text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span>{copy.or}</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <form noValidate onSubmit={handleEmail} className="signin-modal-control mt-5 flex h-12 w-full max-w-[340px] items-center rounded-full bg-muted p-1 focus-within:ring-2 focus-within:ring-primary/65">
            <input
              ref={emailRef}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.emailPlaceholder}
              aria-label={copy.emailPlaceholder}
              autoComplete="email"
              className="h-full min-w-0 flex-1 bg-transparent px-4 text-base sm:text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-full bg-primary px-4 text-[14px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
            >
              {copy.continue}
            </button>
          </form>

          {error && <p className="mt-2 max-w-[340px] text-center text-sm text-destructive">{error}</p>}
          {phaseNote && (
            <p className="mt-3 max-w-[340px] text-center text-sm leading-relaxed text-muted-foreground">
              {copy.phaseNote}
            </p>
          )}

          <button
            type="button"
            onClick={showPhaseNote}
            className="mt-4 text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {copy.github}
          </button>

          <p className="mt-6 max-w-[340px] text-center text-[12px] leading-relaxed text-muted-foreground">
            {copy.legalPrefix}{' '}
            <button type="button" onClick={() => goLegal('/terms')} className="underline hover:text-foreground cursor-pointer">
              {copy.terms}
            </button>{' '}
            {copy.and}{' '}
            <button type="button" onClick={() => goLegal('/privacy')} className="underline hover:text-foreground cursor-pointer">
              {copy.privacy}
            </button>
            .
          </p>
        </div>

        <div className="signin-modal-collage relative hidden min-h-[520px] bg-muted/50 p-3 md:block">
          <div className="absolute inset-3 grid grid-cols-6 grid-rows-7 gap-2.5">
            {COLLAGE.map((item) => (
              <img
                key={item.src}
                src={item.src}
                alt=""
                className={`${item.className} h-full min-h-0 w-full rounded-[18px] object-cover`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
