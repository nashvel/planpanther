import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRightIcon, CheckIcon, CloseIcon } from './Icons';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';

export interface SubscriptionTierSummary {
  id: string;
  name: string;
  creditsPerMonth: number;
  monthlyPrice: number;
  termTotal: number;
  perProject: number;
  extraCreditPrice: number;
}

interface PlanAgreementModalProps {
  tier: SubscriptionTierSummary | null;
  perMonth: string;
  creditsLabel: string;
  perProjectLabel: string;
  termLabel: string;
  billingTitle: string;
  billingItems: readonly string[];
  creditsTitle: string;
  creditsItems: readonly string[];
  title: string;
  subtitle: string;
  checkboxLabel: string;
  confirmLabel: string;
  cancelLabel: string;
  closeLabel: string;
  onClose: () => void;
  onConfirm: (tier: SubscriptionTierSummary) => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PlanAgreementModal({
  tier,
  perMonth,
  creditsLabel,
  perProjectLabel,
  termLabel,
  billingTitle,
  billingItems,
  creditsTitle,
  creditsItems,
  title,
  subtitle,
  checkboxLabel,
  confirmLabel,
  cancelLabel,
  closeLabel,
  onClose,
  onConfirm,
}: PlanAgreementModalProps) {
  const open = tier !== null;
  const titleId = useId();
  const checkboxId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [agreed, setAgreed] = useState(false);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      setAgreed(false);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const frame = window.requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const firstFocusable = dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (firstFocusable ?? dialog).focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!tier) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label={closeLabel}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-black/35 backdrop-blur-[4px]"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="glass-popover-surface relative z-10 flex max-h-[calc(100dvh-2rem)] w-full max-w-[600px] flex-col overflow-hidden rounded-[24px] focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4 border-b glass-divider px-6 py-5 sm:px-7">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-[22px] font-semibold tracking-[-0.03em] text-foreground"
            >
              {title}
            </h2>
            <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="glass-button inline-flex size-11 shrink-0 items-center justify-center rounded-full text-foreground active:scale-95"
          >
            <CloseIcon className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 sm:px-7 flex flex-col gap-5">
          <div className="glass-control-pill flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5">
            <div>
              <p className="text-[16px] font-semibold text-foreground">{tier.name}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground tabular-nums">
                {tier.creditsPerMonth} {creditsLabel} · ${tier.perProject} {perProjectLabel}
              </p>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-[24px] font-semibold leading-none tracking-[-0.03em] text-foreground">
                ${tier.monthlyPrice}
                <span className="ml-1 text-[13px] font-normal text-muted-foreground">
                  {perMonth}
                </span>
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                ${tier.termTotal.toLocaleString()} {termLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[13px] font-semibold text-foreground">
              {billingTitle}
            </h3>
            <ul className="flex flex-col gap-2 text-[13.5px] leading-relaxed text-foreground/90">
              {billingItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t glass-divider pt-4 flex flex-col gap-2">
            <h3 className="text-[13px] font-semibold text-foreground">
              {creditsTitle}
            </h3>
            <ul className="flex flex-col gap-2 text-[13.5px] leading-relaxed text-foreground/90">
              {creditsItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t glass-divider px-6 py-4 sm:px-7 flex flex-col gap-4">
          <label
            htmlFor={checkboxId}
            className="flex min-h-11 items-start gap-3 py-1 text-[13.5px] leading-snug text-foreground select-none"
          >
            <input
              id={checkboxId}
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-0.5 size-4 shrink-0 rounded accent-[#0071B6]"
            />
            <span>{checkboxLabel}</span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="glass-button inline-flex h-11 items-center justify-center rounded-full px-5 text-[14px] font-semibold text-foreground active:scale-[0.98]"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              disabled={!agreed}
              onClick={() => onConfirm(tier)}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold transition-all ${
                agreed
                  ? 'bg-primary text-primary-foreground hover:opacity-92 active:scale-[0.98]'
                  : 'bg-muted text-muted-foreground opacity-65'
              }`}
            >
              <span>{confirmLabel}</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
