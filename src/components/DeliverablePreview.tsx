import { useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BrowserSidePanelIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  DownloadIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  LayersIcon,
  LockIcon,
  MapIcon,
  PlusIcon,
  RefreshIcon,
  RotateCcwIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import { useLanguage } from '../context/LanguageContext';
import type { CommercialProjectItem } from '../data/planpantherData';

interface DeliverablePreviewProps {
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
  onViewPricing?: () => void;
  onOpenProject?: (code: string) => void;
  onBrowseProjects?: () => void;
}

const UNLOCKED_CODES = ['260001', '260002', '260005'];

export function DeliverablePreview({
  onStartProject,
  onViewPricing,
  onOpenProject,
  onBrowseProjects,
}: DeliverablePreviewProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const allProjects = data.projectSearchPage.projects as CommercialProjectItem[];

  const samplePackages = UNLOCKED_CODES.map((code) =>
    allProjects.find((p) => p.id === code)
  ).filter((p): p is CommercialProjectItem => Boolean(p));

  const [activeCode, setActiveCode] = useState<string>(
    samplePackages[0]?.id ?? '260001'
  );
  const [highlightedGroup, setHighlightedGroup] = useState<'plans' | 'specs' | 'custom'>('plans');

  const project =
    samplePackages.find((p) => p.id === activeCode) ?? samplePackages[0];

  const handleCyclePackage = () => {
    const currentIdx = samplePackages.findIndex((p) => p.id === project.id);
    const nextIdx = (currentIdx + 1) % samplePackages.length;
    setActiveCode(samplePackages[nextIdx].id);
  };

  const checklistItems = isEs
    ? [
        {
          label: `Planos medidos (${project.deliverableSummary.measuredRooms} áreas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo)`,
          group: 'plans' as const,
        },
        {
          label: `Reporte de recubrimientos PDF (${project.deliverableSummary.jointFillLf.toLocaleString()} LF juntas + desperdicio)`,
          group: 'plans' as const,
        },
        {
          label: `Resumen técnico (${project.deliverableSummary.specPagesReviewed} páginas · ${project.wageType})`,
          group: 'specs' as const,
        },
        {
          label: `Lista de postores (${project.gcCount} GCs confirmados)`,
          group: 'specs' as const,
        },
        {
          label: 'Detalles completos (dirección, propietario y recorrido)',
          group: 'custom' as const,
        },
        {
          label: `Documentos fuente (1 PDF combinado + ${project.deliverableSummary.documentCount} archivos)`,
          group: 'custom' as const,
        },
      ]
    : [
        {
          label: `Measured plans (${project.deliverableSummary.measuredRooms} areas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF cove)`,
          group: 'plans' as const,
        },
        {
          label: `Coatings report PDF (${project.deliverableSummary.jointFillLf.toLocaleString()} LF joints + waste)`,
          group: 'plans' as const,
        },
        {
          label: `Spec summary (${project.deliverableSummary.specPagesReviewed} pages · ${project.wageType})`,
          group: 'specs' as const,
        },
        {
          label: `Bidder list (${project.gcCount} confirmed GCs)`,
          group: 'specs' as const,
        },
        {
          label: 'Project details (full street address, owner & walkthrough)',
          group: 'custom' as const,
        },
        {
          label: `Project documents (1 combined PDF + ${project.deliverableSummary.documentCount} originals)`,
          group: 'custom' as const,
        },
      ];

  const featureLinks = isEs
    ? [
        {
          id: 'plans' as const,
          icon: MapIcon,
          label: 'Planos medidos y reporte de recubrimientos PDF',
          onClick: () => setHighlightedGroup('plans'),
        },
        {
          id: 'specs' as const,
          icon: FileTextIcon,
          label: 'Resumen de especificaciones y postores confirmados',
          onClick: () => setHighlightedGroup('specs'),
        },
        {
          id: 'custom' as const,
          icon: LayersIcon,
          label: 'Procesar mi proyecto y plano de visita (suscriptores)',
          onClick: () => {
            setHighlightedGroup('custom');
            onStartProject?.('project');
          },
        },
      ]
    : [
        {
          id: 'plans' as const,
          icon: MapIcon,
          label: 'Measured plans & coatings report PDF',
          onClick: () => setHighlightedGroup('plans'),
        },
        {
          id: 'specs' as const,
          icon: FileTextIcon,
          label: 'Distilled specs & confirmed GC bidders',
          onClick: () => setHighlightedGroup('specs'),
        },
        {
          id: 'custom' as const,
          icon: LayersIcon,
          label: 'Subscriber custom takeoffs & job-walk plans',
          onClick: () => {
            setHighlightedGroup('custom');
            onStartProject?.('project');
          },
        },
      ];

  const shortTitle = (title: string) => title.split(':')[0];

  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clean Interactive Browser Window ("My Projects") */}
          <AnimatedContent
            distance={40}
            duration={0.75}
            threshold={0.12}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-[24px] border border-border bg-card shadow-xs overflow-hidden">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/65 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-foreground/20" />
                    <span className="size-2.5 rounded-full bg-foreground/20" />
                    <span className="size-2.5 rounded-full bg-foreground/20" />
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-muted-foreground">
                    <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
                    <ArrowRightIcon className="size-3.5 opacity-45" aria-hidden="true" />
                    <RefreshIcon className="size-3.5" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex-1 max-w-[260px] mx-auto flex items-center justify-center gap-1.5 rounded-lg border border-border/80 bg-card px-3 py-1 text-[11.5px] text-muted-foreground">
                  <LockIcon className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="truncate">planpanther.pro/my-projects</span>
                </div>

                <div className="w-10 hidden sm:block" aria-hidden="true" />
              </div>

              {/* Split Workspace Body */}
              <div className="grid grid-cols-1 md:grid-cols-[214px_minmax(0,1fr)] min-h-[455px]">
                {/* Left Sidebar inside Browser */}
                <aside className="border-b md:border-b-0 md:border-r border-border bg-muted/35 p-3.5 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <span className="font-mono text-[12px] font-bold tracking-[0.06em] text-foreground">
                        PLAN PANTHER
                      </span>
                      <BrowserSidePanelIcon
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex items-center justify-between px-1 pt-1">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        {isEs ? 'MIS PROYECTOS' : 'MY PROJECTS'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onStartProject?.('project')}
                        aria-label={isEs ? 'Procesar mi proyecto' : 'Process my project'}
                        className="inline-flex size-6 items-center justify-center rounded-md border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        <PlusIcon className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div
                      className="flex flex-col gap-1"
                      role="tablist"
                      aria-label={isEs ? 'Paquetes desbloqueados' : 'Unlocked packages'}
                    >
                      {samplePackages.map((item) => {
                        const active = item.id === project.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveCode(item.id)}
                            className={`w-full rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-foreground/[0.08]'
                                : 'hover:bg-foreground/[0.04]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="truncate text-[12.5px] font-semibold text-foreground">
                                {shortTitle(item.title)}
                              </span>
                              <span className="shrink-0 text-[10px] text-muted-foreground tabular-nums">
                                #{item.id}
                              </span>
                            </div>
                            <div className="mt-1 inline-flex items-center rounded border border-border/80 bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                              {item.city} · {item.finishes.slice(0, 2).join('+')}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 border-t border-border/70 pt-3 text-[12px] text-muted-foreground">
                    <button
                      type="button"
                      onClick={() => onBrowseProjects?.()}
                      className="flex min-h-8 items-center gap-2 rounded-lg px-2 text-left hover:bg-card hover:text-foreground transition-colors cursor-pointer"
                    >
                      <CalendarIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEs ? 'Tienda CA' : 'CA Bid Store'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartProject?.('project')}
                      className="flex min-h-8 items-center gap-2 rounded-lg px-2 text-left hover:bg-card hover:text-foreground transition-colors cursor-pointer"
                    >
                      <LayersIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEs ? 'Procesar mi proyecto' : 'Process my project'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewPricing?.()}
                      className="flex min-h-8 items-center gap-2 rounded-lg px-2 text-left hover:bg-card hover:text-foreground transition-colors cursor-pointer"
                    >
                      <FileTextIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEs ? 'Créditos y planes' : 'Credits & plans'}</span>
                    </button>

                    <div className="mt-2 flex items-center gap-2 border-t border-border/70 pt-2.5 px-1">
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary/15 font-mono text-[11px] font-semibold text-primary shrink-0">
                        P
                      </span>
                      <span className="truncate text-[11.5px] text-foreground/85">
                        estimator@company.com
                      </span>
                    </div>
                  </div>
                </aside>

                {/* Right Active Package Detail Area */}
                <div className="bg-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
                  <div className="flex flex-col gap-3.5">
                    {/* Package Header Row */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-[15px] font-semibold text-foreground">
                        {shortTitle(project.title)}
                      </h3>
                      <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                        <button
                          type="button"
                          onClick={handleCyclePackage}
                          aria-label={isEs ? 'Cambiar proyecto' : 'Switch sample package'}
                          className="inline-flex size-7 items-center justify-center rounded-md hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                        >
                          <RefreshIcon className="size-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProject?.(project.id)}
                          aria-label={isEs ? `Abrir paquete ${project.id}` : `Open package ${project.id}`}
                          className="inline-flex size-7 items-center justify-center rounded-md hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                        >
                          <DownloadIcon className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Top Meta Log Line */}
                    <button
                      type="button"
                      onClick={() => onOpenProject?.(project.id)}
                      className="flex items-center gap-2 text-left text-[12px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      <FileSpreadsheetIcon className="size-3.5 text-success shrink-0" aria-hidden="true" />
                      <span className="font-medium text-foreground">
                        {isEs ? 'Paquete desbloqueado' : 'Unlocked package'}
                      </span>
                      <span className="font-mono text-[11px] truncate">
                        #{project.id} · {project.city}, CA
                      </span>
                      <ChevronRightIcon className="size-3 shrink-0" aria-hidden="true" />
                    </button>

                    {/* 6/6 Progress Card (Mirrors Reference Task Progress Box in Brand Blue) */}
                    <div className="rounded-xl border border-border bg-card p-3.5">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[12px] font-semibold text-foreground">
                          {isEs ? 'Entregables incluidos' : 'Included deliverables'}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
                          6/6
                        </span>
                      </div>

                      <div className="h-1.5 w-full rounded-full bg-primary/20 overflow-hidden mb-3">
                        <div className="h-full w-full rounded-full bg-primary" />
                      </div>

                      <ul className="flex flex-col gap-1.5 text-[12px]">
                        {checklistItems.map((item) => {
                          const isEmphasized = item.group === highlightedGroup;
                          return (
                            <li
                              key={item.label}
                              className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 transition-colors ${
                                isEmphasized
                                  ? 'bg-primary/[0.08] text-foreground font-medium'
                                  : 'text-muted-foreground'
                              }`}
                            >
                              <CheckCircleIcon
                                className="mt-0.5 size-3.5 shrink-0 text-success"
                                aria-hidden="true"
                              />
                              <span className="leading-snug">{item.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Sync Status + Summary */}
                    <div className="flex flex-col gap-1.5 text-[12.5px]" aria-live="polite">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircleIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span className="font-medium text-foreground">
                          {isEs ? 'Actualizaciones gratis activas' : 'Free updates active'}
                        </span>
                        <span className="font-mono text-[11px] truncate">
                          {isEs ? 'Adendas + nuevos postores' : 'Addenda + new GCs'}
                        </span>
                      </div>
                      <p className="text-[13px] text-foreground leading-snug pt-0.5">
                        <strong className="font-semibold">
                          {isEs
                            ? `Paquete #${project.id} listo para cotizar.`
                            : `Package #${project.id} is ready to price.`}
                        </strong>{' '}
                        <span className="text-muted-foreground">
                          {isEs
                            ? 'Acceso permanente en Mis Proyectos.'
                            : 'Permanent access in My Projects.'}
                        </span>
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                        {isEs
                          ? `Costo: 1 crédito o $${project.cashPrice}   Área: ~${project.estimatedSf.toLocaleString()} SF`
                          : `Unlock: 1 credit or $${project.cashPrice}   Scope: ~${project.estimatedSf.toLocaleString()} SF`}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Package Download / Open Bar */}
                  <div className="rounded-xl border border-border bg-card p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] text-muted-foreground truncate">
                        {isEs
                          ? `Abrir paquete completo #${project.id} (1 PDF + originales)...`
                          : `Open full package #${project.id} (1 PDF + original files)...`}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenProject?.(project.id)}
                        aria-label={isEs ? `Abrir paquete ${project.id}` : `Open package ${project.id}`}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-muted/55 px-2 py-0.5 font-mono text-[10.5px] text-foreground">
                        #{project.id} · {project.city}
                      </span>
                      <span>{isEs ? 'Acceso permanente' : 'Permanent access'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Bottom-Right Cycle Button (mirrors reference) */}
            <button
              type="button"
              onClick={handleCyclePackage}
              aria-label={isEs ? 'Siguiente paquete desbloqueado' : 'Cycle unlocked sample package'}
              title={isEs ? 'Ver otro paquete' : 'Switch sample package'}
              className="absolute -bottom-3 -right-2 sm:-right-3 inline-flex size-10 items-center justify-center rounded-full border border-primary/25 bg-card text-primary shadow-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              <RotateCcwIcon className="size-4" aria-hidden="true" />
            </button>
          </AnimatedContent>

          {/* Right Editorial Column (mirrors reference right column) */}
          <AnimatedContent
            distance={36}
            duration={0.7}
            stagger={0.06}
            threshold={0.12}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-muted-foreground mb-3">
              {isEs ? 'Lo que desbloqueas' : 'What you unlock'}
            </span>
            <h2
              id="deliverables-heading"
              className="text-[32px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground text-balance"
            >
              {isEs
                ? 'Seis entregables. Acceso permanente.'
                : 'Six deliverables. Permanent access.'}
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground max-w-[440px] text-pretty">
              <span className="text-foreground underline underline-offset-4 decoration-foreground/35">
                {isEs ? 'Mis Proyectos' : 'My Projects'}
              </span>{' '}
              {isEs
                ? 'guarda permanentemente cada paquete desbloqueado como 1 PDF combinado más archivos originales, con adendas, cambios de fecha y nuevos postores sin costo.'
                : 'keeps every unlocked California package permanently downloadable as 1 combined PDF plus original files, with free addenda, due-date changes, and new bidder updates.'}
            </p>

            <ul className="mt-6 flex flex-col gap-2.5 items-start">
              {featureLinks.map((item) => {
                const Icon = item.icon;
                const active = highlightedGroup === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={item.onClick}
                      className="group inline-flex min-h-10 items-center gap-3 text-left text-[15px] transition-colors cursor-pointer"
                    >
                      <Icon
                        className={`size-[18px] shrink-0 transition-colors ${
                          active ? 'text-primary' : 'text-primary/75 group-hover:text-primary'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`underline underline-offset-4 transition-colors ${
                          active
                            ? 'font-semibold text-foreground decoration-primary decoration-2'
                            : 'text-foreground/85 decoration-foreground/30 group-hover:text-foreground group-hover:decoration-primary'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => (onViewPricing ? onViewPricing() : onStartProject?.('project'))}
              className="mt-7 inline-flex min-h-11 items-center gap-1 text-[14.5px] font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <span>
                {isEs ? 'Explorar planes de suscripción' : 'Explore subscriber plans'}
              </span>
              <ChevronRightIcon className="size-4" aria-hidden="true" />
            </button>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
