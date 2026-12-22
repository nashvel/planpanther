import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import ClickSpark from './components/ClickSpark';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndFinishes } from './components/ProcessAndFinishes';
import { DeliverablePreview } from './components/DeliverablePreview';
import { CoverageAndPartner } from './components/CoverageAndPartner';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaFooter, SiteFooter } from './components/FinalCtaFooter';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { initScrollDepthTracking, trackPageView } from './lib/analytics';
import {
  PortalTransitionOverlay,
  type PortalRect,
  type PortalTransitionState,
} from './components/PortalTransitionOverlay';
import { isValidVrZoneCode, type VrZoneCode } from './vr/vrZonesConfig';
import { VrLiquidGlassDefs } from './vr/VrLiquidGlass';

const ProjectSearchPage = lazy(() =>
  import('./components/ProjectSearchPage').then((m) => ({ default: m.ProjectSearchPage }))
);
const ProjectIntakePage = lazy(() =>
  import('./components/ProjectIntakePage').then((m) => ({ default: m.ProjectIntakePage }))
);
const TakeoffVrPage = lazy(() =>
  import('./components/TakeoffVrPage').then((m) => ({ default: m.TakeoffVrPage }))
);
const LegalPages = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPages }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

function RouteSeoManager({ pathname }: { pathname: RouteState['pathname'] }) {
  const { lang } = useLanguage();
  useEffect(() => {
    const seoMap: Record<
      RouteState['pathname'],
      Record<'en' | 'es', { title: string; description: string }>
    > = {
      '/': {
        en: {
          title: 'PlanPanther — Commercial Flooring Estimating & Division 09 Quantity Takeoffs',
          description:
            'Commercial flooring estimating, Division 09 quantity takeoffs, specification cutsheets, and verified GC bidder lists for flooring contractors. 24–48 hr turnaround.',
        },
        es: {
          title: 'PlanPanther — Estimación de Pisos Comerciales y Cuantificaciones División 09',
          description:
            'Estimación de pisos comerciales, cuantificaciones División 09 a color, hojas técnicas y listas verificadas de contratistas generales. Entrega en 24–48 horas.',
        },
      },
      '/projects': {
        en: {
          title: 'Active Commercial Flooring Projects | PlanPanther',
          description:
            'Browse active Northern & Central California commercial flooring bids with Division 09 finish codes, estimated square footage, and verified GC plan holders.',
        },
        es: {
          title: 'Proyectos Comerciales Activos de Pisos | PlanPanther',
          description:
            'Explora licitaciones comerciales activas de pisos en California con códigos División 09, áreas estimadas y contratistas generales verificados.',
        },
      },
      '/start': {
        en: {
          title: 'Start a Division 09 Project | PlanPanther',
          description:
            'Upload architectural plans for a fast 24–48 hr Division 09 flooring takeoff or tell us your territory so we can source qualified commercial bids.',
        },
        es: {
          title: 'Iniciar un Proyecto División 09 | PlanPanther',
          description:
            'Sube planos arquitectónicos para una cuantificación División 09 en 24–48 horas o indícanos tu territorio para buscar licitaciones comerciales calificadas.',
        },
      },
      '/takeoff-vr': {
        en: {
          title: '3D VR Division 09 Flooring Walkthrough | PlanPanther',
          description:
            'Step inside Sheet A-101 in interactive 3D VR to inspect commercial carpet tile, LVT, porcelain, flash-cove sheet vinyl, rubber, and epoxy finishes with live CAD overlays.',
        },
        es: {
          title: 'Recorrido 3D VR de Pisos División 09 | PlanPanther',
          description:
            'Explora la Hoja A-101 en 3D VR interactivo para inspeccionar alfombra modular, LVT, porcelanato, vinílico sanitario, caucho y epóxico con capas CAD en vivo.',
        },
      },
      '/privacy': {
        en: {
          title: 'Privacy Policy | PlanPanther',
          description:
            'How PlanPanther handles project intake details, architectural plan confidentiality, and optional cookie preferences.',
        },
        es: {
          title: 'Política de Privacidad | PlanPanther',
          description:
            'Cómo PlanPanther protege tus datos de ingreso de proyectos, confidencialidad de planos y preferencias de cookies.',
        },
      },
      '/terms': {
        en: {
          title: 'Terms & Conditions | PlanPanther',
          description:
            'Terms governing PlanPanther commercial flooring estimating, Division 09 quantity takeoffs, and plan confidentiality.',
        },
        es: {
          title: 'Términos y Condiciones | PlanPanther',
          description:
            'Términos que rigen los servicios de estimación comercial de pisos División 09 y confidencialidad de planos de PlanPanther.',
        },
      },
      '/cookies': {
        en: {
          title: 'Cookie Policy | PlanPanther',
          description:
            'Details on strictly necessary browser storage and optional analytics/marketing consent controls on planpanther.pro.',
        },
        es: {
          title: 'Política de Cookies | PlanPanther',
          description:
            'Detalles sobre el almacenamiento estrictamente necesario y controles de consentimiento opcional en planpanther.pro.',
        },
      },
      '/404': {
        en: {
          title: 'Page Not Found (404) | PlanPanther',
          description: 'The requested PlanPanther page could not be found.',
        },
        es: {
          title: 'Página No Encontrada (404) | PlanPanther',
          description: 'No se encontró la página solicitada en PlanPanther.',
        },
      },
    };

    const meta = seoMap[pathname][lang];
    const basePath = pathname === '/' || pathname === '/404' ? '/' : pathname;
    const canonicalUrl = `https://planpanther.pro${basePath}${lang === 'es' ? '?lang=es' : ''}`;

    document.title = meta.title;
    setMetaContent(
      'meta[name="robots"]',
      pathname === '/404'
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:locale"]', lang === 'es' ? 'es_US' : 'en_US');
    setMetaContent('meta[property="og:locale:alternate"]', lang === 'es' ? 'en_US' : 'es_US');
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const enAlt = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="en"]');
    const esAlt = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="es"]');
    const xDef = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');
    if (enAlt) enAlt.setAttribute('href', `https://planpanther.pro${basePath}?lang=en`);
    if (esAlt) esAlt.setAttribute('href', `https://planpanther.pro${basePath}?lang=es`);
    if (xDef) xDef.setAttribute('href', `https://planpanther.pro${basePath}`);

    // Dynamic per-route BreadcrumbList JSON-LD for search & AI answer engines
    const crumbLabels: Record<RouteState['pathname'], Record<'en' | 'es', string>> = {
      '/': { en: 'Home', es: 'Inicio' },
      '/projects': { en: 'Projects', es: 'Proyectos' },
      '/start': { en: 'Start a Project', es: 'Iniciar Proyecto' },
      '/takeoff-vr': { en: '3D VR Takeoff Walkthrough', es: 'Recorrido 3D VR' },
      '/privacy': { en: 'Privacy Policy', es: 'Política de Privacidad' },
      '/terms': { en: 'Terms & Conditions', es: 'Términos y Condiciones' },
      '/cookies': { en: 'Cookie Policy', es: 'Política de Cookies' },
      '/404': { en: 'Not Found', es: 'No Encontrada' },
    };
    const itemListElement = [
      {
        '@type': 'ListItem',
        position: 1,
        name: crumbLabels['/'][lang],
        item: `https://planpanther.pro/${lang === 'es' ? '?lang=es' : ''}`,
      },
      ...(pathname !== '/' && pathname !== '/404'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: crumbLabels[pathname][lang],
              item: canonicalUrl,
            },
          ]
        : []),
    ];

    let crumbScript = document.getElementById('route-breadcrumb-jsonld') as HTMLScriptElement | null;
    if (!crumbScript) {
      crumbScript = document.createElement('script');
      crumbScript.id = 'route-breadcrumb-jsonld';
      crumbScript.type = 'application/ld+json';
      document.head.appendChild(crumbScript);
    }
    crumbScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement,
    });

    trackPageView(pathname, meta.title);
    return initScrollDepthTracking(pathname);
  }, [pathname, lang]);
  return null;
}

interface RouteState {
  pathname: '/' | '/projects' | '/start' | '/takeoff-vr' | '/privacy' | '/terms' | '/cookies' | '/404';
  query: string;
  location: string;
  mode: 'sourcing' | 'project';
  projectTitle: string;
  vrZone: VrZoneCode;
}

const KNOWN_ROUTES = new Set<RouteState['pathname']>([
  '/',
  '/projects',
  '/start',
  '/takeoff-vr',
  '/privacy',
  '/terms',
  '/cookies',
]);

function parseRouteFromWindow(): RouteState {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathname: RouteState['pathname'] = KNOWN_ROUTES.has(rawPath as RouteState['pathname'])
    ? (rawPath as RouteState['pathname'])
    : '/404';
  const params = new URLSearchParams(window.location.search);
  const rawMode = params.get('mode');
  const rawZone = params.get('zone');
  const vrZone: VrZoneCode = isValidVrZoneCode(rawZone) ? rawZone : 'CPT-1';
  return {
    pathname,
    query: params.get('q') ?? '',
    location: params.get('location') ?? '',
    mode: rawMode === 'project' ? 'project' : 'sourcing',
    projectTitle: params.get('project') ?? '',
    vrZone,
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseRouteFromWindow);
  const [portalTransition, setPortalTransition] = useState<PortalTransitionState | null>(null);
  const [isVrExiting, setIsVrExiting] = useState(false);
  const [returnedVrZone, setReturnedVrZone] = useState<VrZoneCode | null>(null);

  const savedScrollYRef = useRef<number | null>(null);
  const lastOriginRectRef = useRef<PortalRect | null>(null);
  const transitionIdRef = useRef(0);

  const appendLangParam = useCallback((target: string) => {
    const currentLang = new URLSearchParams(window.location.search).get('lang');
    if (!currentLang) return target;
    const url = new URL(target, window.location.origin);
    if (!url.searchParams.has('lang')) {
      url.searchParams.set('lang', currentLang);
    }
    return `${url.pathname}${url.search}${url.hash}`;
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromWindow();
      setRoute(next);
      setIsVrExiting(false);
      if (next.pathname === '/' && savedScrollYRef.current !== null) {
        const restoreY = savedScrollYRef.current;
        savedScrollYRef.current = null;
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: restoreY, behavior: 'auto' });
        });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (href.startsWith('#')) {
        const targetId = href.slice(1);
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', appendLangParam(`/${href}`));
          setRoute(parseRouteFromWindow());
          window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        } else {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      window.history.pushState({}, '', appendLangParam(href));
      setRoute(parseRouteFromWindow());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [appendLangParam]
  );

  const handleSearchProjects = useCallback(
    (query: string, location: string) => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (location) params.set('location', location);
      const qs = params.toString();
      navigate(qs ? `/projects?${qs}` : '/projects');
    },
    [navigate]
  );

  const handleStartProject = useCallback(
    (mode: 'sourcing' | 'project' = 'project', projectTitle?: string) => {
      const params = new URLSearchParams();
      params.set('mode', mode);
      if (projectTitle) params.set('project', projectTitle);
      navigate(`/start?${params.toString()}`);
    },
    [navigate]
  );

  const handleEnterVr = useCallback((zoneCode: VrZoneCode, originRect: PortalRect | null) => {
    if (portalTransition) return;
    savedScrollYRef.current = window.scrollY;
    lastOriginRectRef.current = originRect;
    setIsVrExiting(false);
    transitionIdRef.current += 1;
    setPortalTransition({
      id: transitionIdRef.current,
      direction: 'in',
      zoneCode,
      originRect,
    });
  }, [portalTransition]);

  const handleChangeVrZone = useCallback(
    (nextZone: VrZoneCode) => {
      const target = appendLangParam(`/takeoff-vr?zone=${encodeURIComponent(nextZone)}`);
      window.history.replaceState({}, '', target);
      setRoute((prev) => ({ ...prev, vrZone: nextZone }));
    },
    [appendLangParam]
  );

  const handleExitVr = useCallback(
    (lastZone: VrZoneCode) => {
      if (portalTransition) return;
      setIsVrExiting(true);
      transitionIdRef.current += 1;
      setPortalTransition({
        id: transitionIdRef.current,
        direction: 'out',
        zoneCode: lastZone,
        originRect: lastOriginRectRef.current,
      });
    },
    [portalTransition]
  );

  const handlePortalMidpoint = useCallback(
    (activeTransition: PortalTransitionState) => {
      if (activeTransition.direction === 'in') {
        const target = appendLangParam(
          `/takeoff-vr?zone=${encodeURIComponent(activeTransition.zoneCode)}`
        );
        window.history.pushState({}, '', target);
        setRoute(parseRouteFromWindow());
      } else {
        setReturnedVrZone(activeTransition.zoneCode);
        const target = appendLangParam('/');
        window.history.pushState({}, '', target);
        setRoute(parseRouteFromWindow());
        setIsVrExiting(false);

        const restoreY = savedScrollYRef.current;
        if (restoreY !== null) {
          savedScrollYRef.current = null;
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: restoreY, behavior: 'auto' });
          });
        }
      }
    },
    [appendLangParam]
  );

  const handlePortalComplete = useCallback(() => {
    setPortalTransition(null);
  }, []);

  const isVrRoute = route.pathname === '/takeoff-vr';

  return (
    <LanguageProvider>
      <RouteSeoManager pathname={route.pathname} />
      <VrLiquidGlassDefs />
      <PortalTransitionOverlay
        transition={portalTransition}
        onMidpoint={handlePortalMidpoint}
        onComplete={handlePortalComplete}
      />

      {isVrRoute ? (
        <Suspense
          fallback={
            <div className="fixed inset-0 bg-[#07101A] text-[#F2F6F9] flex items-center justify-center font-mono text-xs tracking-wider">
              LOADING 3D VR SPACE...
            </div>
          }
        >
          <TakeoffVrPage
            zoneCode={route.vrZone}
            exiting={isVrExiting}
            onChangeZone={handleChangeVrZone}
            onExitVr={handleExitVr}
          />
        </Suspense>
      ) : (
        <ClickSpark
          sparkColor={['#0071B6', '#4BAEED', '#F4C430']}
          shape="line"
          sparkCount={8}
          sparkSize={12}
          sparkRadius={28}
          duration={460}
        >
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
            >
              Skip to main content
            </a>

            {/* Sticky Header across all pages */}
            <Navbar currentPath={route.pathname} onNavigate={navigate} />

            <main id="main-content" tabIndex={-1} className="focus:outline-none flex-1">
              {route.pathname === '/projects' ? (
                <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                  <ProjectSearchPage
                    query={route.query}
                    location={route.location}
                    onSearch={handleSearchProjects}
                    onBackHome={() => navigate('/')}
                    onRequestProject={(projectTitle, mode) =>
                      handleStartProject(mode ?? 'project', projectTitle)
                    }
                  />
                </Suspense>
              ) : route.pathname === '/start' ? (
                <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                  <ProjectIntakePage
                    initialMode={route.mode}
                    selectedProjectTitle={route.projectTitle || undefined}
                    onBackHome={() => navigate('/')}
                    onBrowseProjects={() => navigate('/projects')}
                  />
                </Suspense>
              ) : route.pathname === '/privacy' ||
                route.pathname === '/terms' ||
                route.pathname === '/cookies' ? (
                <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                  <LegalPages
                    page={route.pathname.slice(1) as 'privacy' | 'terms' | 'cookies'}
                    onBackHome={() => navigate('/')}
                    onNavigate={navigate}
                  />
                </Suspense>
              ) : route.pathname === '/404' ? (
                <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                  <NotFoundPage
                    onBackHome={() => navigate('/')}
                    onBrowseProjects={() => navigate('/projects')}
                    onStartProject={() => handleStartProject('project')}
                  />
                </Suspense>
              ) : (
                <>
                  <Hero
                    onSearchProjects={handleSearchProjects}
                    onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                    initialLockedZone={returnedVrZone}
                    onEnterVr={handleEnterVr}
                  />
                  <ServicesSection
                    onBrowseProjects={() => navigate('/projects')}
                    onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                  />
                  <ProcessAndFinishes
                    onStartProject={(mode) => handleStartProject(mode ?? 'sourcing')}
                  />
                  <DeliverablePreview
                    onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                  />
                  <CoverageAndPartner />
                  <TestimonialsSection />
                  <FinalCtaFooter
                    onBrowseProjects={() => navigate('/projects')}
                    onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                  />
                  <ScrollToTopButton />
                </>
              )}
            </main>

            <SiteFooter onNavigate={navigate} />
            <CookieConsentBanner onNavigate={navigate} />
          </div>
        </ClickSpark>
      )}
    </LanguageProvider>
  );
}
