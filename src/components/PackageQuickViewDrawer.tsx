import { useEffect, useId, useRef } from 'react';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  CloseIcon,
  LockIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import { STORE_SCOPE_META } from './StorePackageCard';
import type { CommercialProjectItem } from '../data/planpantherData';

interface PackageQuickViewDrawerProps {
  project: CommercialProjectItem | null;
  lang: 'en' | 'es';
  onClose: () => void;
  onUnlock: () => void;
  onOpenFullPage: (code: string) => void;
  onViewPricing: () => void;
}

export function PackageQuickViewDrawer({
  project,
  lang,
  onClose,
  onUnlock,
  onOpenFullPage,
  onViewPricing,
}: PackageQuickViewDrawerProps) {
  const isEs = lang === 'es';
  const open = Boolean(project);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!project) return null;

  const isUnavailable = !project.processed && project.daysUntilDue <= 2;

  const deliverables = isEs
    ? [
        {
          title: 'Planos medidos',
          detail: `${project.deliverableSummary.measuredRooms} áreas medidas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF juntas`,
        },
        {
          title: 'Reporte de recubrimientos (PDF)',
          detail: 'Cantidades por alcance con desperdicio, notas de material y estimado de juntas',
        },
        {
          title: 'Resumen de especificaciones',
          detail: `${project.deliverableSummary.specPagesReviewed} páginas revisadas · leyenda de acabados, exclusiones y salario`,
        },
        {
          title: 'Lista de postores confirmados',
          detail: `${project.gcCount} contratistas generales confirmados (empresa y contacto disponible)`,
        },
        {
          title: 'Detalles del proyecto',
          detail: 'Dirección exacta de obra, propietario, arquitecto, visita e instrucciones de oferta',
        },
        {
          title: 'Documentos del proyecto',
          detail: `${project.deliverableSummary.documentCount} planos, especificaciones y adendas donde tengamos derecho a compartirlos`,
        },
      ]
    : [
        {
          title: 'Measured plans',
          detail: `${project.deliverableSummary.measuredRooms} measured areas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF cove base · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF joints`,
        },
        {
          title: 'Coatings report (PDF)',
          detail: 'Quantities per scope with waste factor, material notes, and joint-fill estimate',
        },
        {
          title: 'Spec summary',
          detail: `${project.deliverableSummary.specPagesReviewed} spec pages reviewed · finish legend, exclusions, and prevailing wage status`,
        },
        {
          title: 'Bidder list',
          detail: `${project.gcCount} confirmed bidding GCs with company and contact info as available`,
        },
        {
          title: 'Project details',
          detail: 'Full street address, owner & architect, walkthrough details, and bid instructions',
        },
        {
          title: 'Project documents',
          detail: `${project.deliverableSummary.documentCount} plans, specs, and addenda files where Plan Panther has the right to share them`,
        },
      ];

  return (
    <div className="fixed inset-0 z-[75] flex justify-end">
      <button
        type="button"
        aria-label={isEs ? 'Cerrar vista rápida' : 'Close quick view'}
        onClick={onClose}
        className="absolute inset-0 bg-ink/45 backdrop-blur-xs cursor-pointer"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-full w-full max-w-[540px] flex-col bg-card text-foreground shadow-sheet border-l border-border"
      >
        {/* Top Drawer Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-mono text-xs font-bold text-foreground">#{project.id}</span>
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                isUnavailable
                  ? 'bg-destructive/12 text-destructive'
                  : project.processed
                    ? 'bg-success-surface text-success'
                    : 'bg-primary/12 text-primary'
              }`}
            >
              {isUnavailable
                ? isEs
                  ? 'No disponible (≤ 2 días)'
                  : 'Unavailable (≤ 2 days)'
                : project.processed
                  ? isEs
                    ? 'Listo ahora'
                    : 'Ready now'
                  : isEs
                    ? 'Entrega en 48 h'
                    : '48-hr turnaround'}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              ~{project.estimatedSf.toLocaleString()} SF · {project.cashTier}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={isEs ? 'Cerrar vista rápida' : 'Close quick view'}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground hover:border-primary cursor-pointer"
          >
            <CloseIcon className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {project.sector} · {project.projectType}
            </p>
            <h2
              id={titleId}
              className="mt-1.5 text-[23px] sm:text-[26px] font-bold leading-tight tracking-[-0.025em] text-foreground"
            >
              {project.title}
            </h2>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-border bg-muted/35 p-4 text-[13px]">
              <div className="flex items-start gap-2">
                <MapPinIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] text-muted-foreground">
                    {isEs ? 'Ubicación' : 'Location'}
                  </dt>
                  <dd className="font-semibold text-foreground">
                    {project.city}, {project.county}, {project.state}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CalendarIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] text-muted-foreground">
                    {isEs ? 'Cierre / Visita' : 'Bid due / Walkthrough'}
                  </dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    {project.bidDue}
                  </dd>
                  <dd className="text-[11.5px] text-muted-foreground">
                    {project.walkthroughDate}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <UsersIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] text-muted-foreground">
                    {isEs ? 'GCs confirmados' : 'Confirmed GCs'}
                  </dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    {project.gcCount} {isEs ? 'confirmados' : 'confirmed'}
                  </dd>
                  <dd className="text-[11px] text-muted-foreground">
                    {isEs
                      ? 'Otros GCs también pueden licitar.'
                      : 'Other GCs may also be bidding.'}
                  </dd>
                </div>
              </div>

              <div>
                <dt className="text-[11px] text-muted-foreground">
                  {isEs ? 'Tipo de salario' : 'Wage type'}
                </dt>
                <dd className="font-semibold text-foreground">{project.wageType}</dd>
                <dd className="mt-1.5 flex flex-wrap gap-1">
                  {project.finishes.map((code) => (
                    <span
                      key={code}
                      className="inline-flex items-center gap-1 rounded border border-border/80 bg-card px-1.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{
                          backgroundColor: STORE_SCOPE_META[code]?.dotColor ?? 'var(--primary)',
                        }}
                        aria-hidden="true"
                      />
                      {STORE_SCOPE_META[code]
                        ? isEs
                          ? STORE_SCOPE_META[code].es
                          : STORE_SCOPE_META[code].en
                        : code}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <p className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground">
              <LockIcon className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isEs
                  ? 'La dirección exacta, propietario, arquitecto y nombres de GCs se muestran al desbloquear.'
                  : 'Street address, owner, architect, and GC contact names stay locked until unlock.'}
              </span>
            </p>
          </div>

          {/* 6-Part Locked Package Checklist */}
          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">
                {isEs ? 'Paquete de 6 entregables' : 'Locked 6-part package'}
              </h3>
              <span className="text-[12px] font-semibold text-primary">
                {isEs ? 'Acceso permanente' : 'Permanent My Projects'}
              </span>
            </div>

            <ul className="divide-y divide-dashed divide-border/80 border-t border-border/80">
              {deliverables.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5 py-3 text-[13px]">
                  <CheckCircleIcon
                    className="size-4 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-foreground">{item.title}</div>
                    <div className="text-[12px] text-muted-foreground leading-snug mt-0.5">
                      {item.detail}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-3 rounded-xl bg-muted/45 px-3.5 py-2.5 text-[12px] text-muted-foreground leading-relaxed">
              {isEs
                ? 'Descarga 1 PDF combinado + archivos originales. Adendas, cambios de fecha límite y nuevos postores se agregan sin costo.'
                : 'Downloads as 1 combined PDF plus original-format files. Addenda, due-date changes, and new bidders are added at no extra cost.'}
            </p>
          </div>
        </div>

        {/* Sticky Unlock Footer */}
        <div className="border-t border-border bg-muted/30 px-6 py-4 flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-[20px] font-bold text-foreground">
                {isEs ? '1 crédito' : '1 credit'}
              </span>
              <span className="text-[13px] text-muted-foreground">
                {isEs ? `o $${project.cashPrice} efectivo` : `or $${project.cashPrice} cash`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewPricing();
              }}
              className="text-[12px] font-semibold text-primary hover:underline cursor-pointer"
            >
              {isEs ? 'Comparar planes ($100–$150)' : 'Compare plans ($100–$150)'}
            </button>
          </div>

          {isUnavailable ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="min-h-12 w-full rounded-full border border-border bg-muted text-muted-foreground text-sm font-semibold cursor-not-allowed px-5"
            >
              {isEs
                ? 'No disponible (sin procesar dentro de 2 días)'
                : 'Unavailable (unprocessed within 2 days)'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onUnlock();
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity cursor-pointer px-5"
            >
              <span>
                {isEs
                  ? `Desbloquear · 1 crédito o $${project.cashPrice}`
                  : `Unlock package · 1 credit or $${project.cashPrice}`}
              </span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullPage(project.id);
            }}
            className="min-h-10 w-full rounded-full border border-border bg-card text-[13px] font-semibold text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {isEs ? 'Abrir página completa del proyecto' : 'Open full project page'}
          </button>
        </div>
      </div>
    </div>
  );
}
