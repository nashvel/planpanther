import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import ClickSpark from './components/ClickSpark';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { BookmarksProvider } from './context/BookmarksContext';
import { Navbar } from './components/Navbar';
import { StoreHeader } from './components/StoreHeader';
import { useBodyScrollLock } from './hooks/use-body-scroll-lock';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndFinishes } from './components/ProcessAndFinishes';
import { DeliverablePreview } from './components/DeliverablePreview';
import { CoverageAndPartner } from './components/CoverageAndPartner';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaFooter, SiteFooter } from './components/FinalCtaFooter';
import { LandingSectionRail } from './components/LandingSectionRail';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { BRAND } from './config/brand';
import { initScrollDepthTracking, trackPageView } from './lib/analytics';

const ProjectSearchPage = lazy(() =>
  import('./components/ProjectSearchPage').then((m) => ({ default: m.ProjectSearchPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./components/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const PricingPage = lazy(() =>
  import('./components/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const SignInModal = lazy(() =>
  import('./components/SignInModal').then((m) => ({ default: m.SignInModal }))
);
const ProjectIntakePage = lazy(() =>
  import('./components/ProjectIntakePage').then((m) => ({ default: m.ProjectIntakePage }))
);
const LegalPages = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPages }))
);
const FaqPage = lazy(() =>
  import('./components/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

function RouteSeoManager({
  pathname,
  projectCode,
}: {
  pathname: RouteState['pathname'];
  projectCode?: string;
}) {
  const { lang } = useLanguage();
  useEffect(() => {
    const seoMap: Record<
      RouteState['pathname'],
      Record<'en' | 'es', { title: string; description: string }>
    > = {
      '/': {
        en: {
          title: `${BRAND.name} · California Floor-Coatings Bid Marketplace & Measured Packages`,
          description:
            'Browse free California epoxy, urethane cement, polished concrete, and sealed concrete bid leads. Unlock measured scope packages with 1 credit or posted cash tiers.',
        },
        es: {
          title: `${BRAND.name} · Mercado de Licitaciones de Recubrimientos en California`,
          description:
            'Explora gratis leads de epóxico, cemento uretano, concreto pulido y sellado en California. Desbloquea paquetes medidos con 1 crédito o tarifa en efectivo.',
        },
      },
      '/faq': {
        en: {
          title: `Common Questions (FAQ) | ${BRAND.name}`,
          description:
            'Answers on Plan Panther, California floor-coatings availability, subscription credits, cash pricing tiers, 48-hour turnaround, and privacy.',
        },
        es: {
          title: `Preguntas Frecuentes (FAQ) | ${BRAND.name}`,
          description:
            'Respuestas sobre Plan Panther, disponibilidad en California, créditos de suscripción, precios en efectivo, entrega en 48 horas y privacidad.',
        },
      },
      '/pricing': {
        en: {
          title: `Pricing & Credit Plans | ${BRAND.name}`,
          description:
            'Compare 3-month subscription credit plans ($100–$150/project) vs. pay-per-project cash tiers ($150 Small, $200 Medium, $275 Large) for California floor coatings.',
        },
        es: {
          title: `Precios y Planes de Créditos | ${BRAND.name}`,
          description:
            'Compara planes de suscripción de 3 meses ($100–$150/proyecto) frente a tarifas en efectivo ($150, $200, $275) para recubrimientos en California.',
        },
      },
      '/projects': {
        en: {
          title: `California Floor-Coatings Store | ${BRAND.name}`,
          description:
            'Browse active California floor-coatings bids across NorCal, Central Valley, and SoCal with scopes, due dates, wage types, and confirmed GC counts.',
        },
        es: {
          title: `Tienda de Proyectos de Recubrimientos CA | ${BRAND.name}`,
          description:
            'Explora licitaciones de recubrimientos de pisos en California con alcances, fechas de cierre, salarios y GCs confirmados.',
        },
      },
      '/projects/:code': {
        en: {
          title: `Project ${projectCode ?? ''} Package | ${BRAND.name}`,
          description: `Inspect free basic details and locked 6-part floor-coatings package deliverables for California project ${projectCode ?? ''} on ${BRAND.name}.`,
        },
        es: {
          title: `Paquete de Proyecto ${projectCode ?? ''} | ${BRAND.name}`,
          description: `Revisa los detalles básicos gratuitos y los 6 entregables del paquete de recubrimientos para el proyecto ${projectCode ?? ''} en ${BRAND.name}.`,
        },
      },
      '/start': {
        en: {
          title: `Saved Searches & Subscriber Services | ${BRAND.name}`,
          description:
            'Save a free California floor-coatings search (min 75-mile radius) for Monday 7 AM Pacific alerts or preview subscriber-only custom takeoff and job-walk services.',
        },
        es: {
          title: `Búsquedas Guardadas y Servicios de Suscriptor | ${BRAND.name}`,
          description:
            'Guarda una búsqueda gratuita en California (mín. 75 millas) para alertas los lunes 7 AM PT o explora servicios exclusivos para suscriptores.',
        },
      },
      '/signin': {
        en: {
          title: `Sign In / Create Free Account | ${BRAND.name}`,
          description: `Sign in or create a free ${BRAND.name} account to save searches, manage credits, and unlock California floor-coatings packages.`,
        },
        es: {
          title: `Iniciar Sesión / Crear Cuenta Gratis | ${BRAND.name}`,
          description: `Inicia sesión o crea una cuenta gratuita en ${BRAND.name} para guardar búsquedas y desbloquear paquetes en California.`,
        },
      },
      '/privacy': {
        en: {
          title: `Privacy Policy | ${BRAND.name}`,
          description: `How ${BRAND.name} handles saved searches, document sharing rights, and optional cookie preferences.`,
        },
        es: {
          title: `Política de Privacidad | ${BRAND.name}`,
          description: `Cómo ${BRAND.name} protege tus datos, derechos de compartición de documentos y preferencias de cookies.`,
        },
      },
      '/terms': {
        en: {
          title: `Terms & Conditions | ${BRAND.name}`,
          description: `Terms governing ${BRAND.name} subscriptions, credits, 48-hour turnaround, 2-day bid cutoff, and document sharing.`,
        },
        es: {
          title: `Términos y Condiciones | ${BRAND.name}`,
          description: `Términos que rigen suscripciones, créditos, entregas en 48 h y compartición de documentos en ${BRAND.name}.`,
        },
      },
      '/cookies': {
        en: {
          title: `Cookie Policy | ${BRAND.name}`,
          description: `Details on strictly necessary browser storage and optional analytics/marketing consent controls on ${BRAND.domain}.`,
        },
        es: {
          title: `Política de Cookies | ${BRAND.name}`,
          description: `Detalles sobre almacenamiento estrictamente necesario y controles de consentimiento en ${BRAND.domain}.`,
        },
      },
      '/404': {
        en: {
          title: `Page Not Found (404) | ${BRAND.name}`,
          description: `The requested ${BRAND.name} page could not be found.`,
        },
        es: {
          title: `Página No Encontrada (404) | ${BRAND.name}`,
          description: `No se encontró la página solicitada en ${BRAND.name}.`,
        },
      },
    };

    const meta = seoMap[pathname][lang];
    const resolvedPath =
      pathname === '/projects/:code' && projectCode
        ? `/projects/${projectCode}`
        : pathname === '/' || pathname === '/404'
          ? '/'
          : pathname;
    const canonicalUrl = `${BRAND.url}${resolvedPath}${lang === 'es' ? '?lang=es' : ''}`;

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
    if (enAlt) enAlt.setAttribute('href', `${BRAND.url}${resolvedPath}?lang=en`);
    if (esAlt) esAlt.setAttribute('href', `${BRAND.url}${resolvedPath}?lang=es`);
    if (xDef) xDef.setAttribute('href', `${BRAND.url}${resolvedPath}`);

    const crumbLabels: Record<RouteState['pathname'], Record<'en' | 'es', string>> = {
      '/': { en: 'Home', es: 'Inicio' },
      '/faq': { en: 'Common Questions', es: 'Preguntas Frecuentes' },
      '/pricing': { en: 'Pricing', es: 'Precios' },
      '/projects': { en: 'Projects', es: 'Proyectos' },
      '/projects/:code': { en: `Project ${projectCode ?? ''}`, es: `Proyecto ${projectCode ?? ''}` },
      '/start': { en: 'Saved Searches & Services', es: 'Búsquedas y Servicios' },
      '/signin': { en: 'Sign In', es: 'Iniciar Sesión' },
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
        item: `${BRAND.url}/${lang === 'es' ? '?lang=es' : ''}`,
      },
      ...(pathname === '/projects/:code'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: crumbLabels['/projects'][lang],
              item: `${BRAND.url}/projects${lang === 'es' ? '?lang=es' : ''}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: crumbLabels['/projects/:code'][lang],
              item: canonicalUrl,
            },
          ]
        : pathname !== '/' && pathname !== '/404'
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

    trackPageView(resolvedPath, meta.title);
    return initScrollDepthTracking(resolvedPath);
  }, [pathname, projectCode, lang]);
  return null;
}

interface RouteState {
  pathname:
    | '/'
    | '/faq'
    | '/pricing'
    | '/projects'
    | '/projects/:code'
    | '/start'
    | '/signin'
    | '/privacy'
    | '/terms'
    | '/cookies'
    | '/404';
  rawPath: string;
  projectCode?: string;
  query: string;
  location: string;
  scope: string;
  tab: string;
  mode: 'sourcing' | 'project' | 'saved-search' | 'services';
  projectTitle: string;
}

const KNOWN_ROUTES = new Set<RouteState['pathname']>([
  '/',
  '/faq',
  '/pricing',
  '/projects',
  '/start',
  '/signin',
  '/privacy',
  '/terms',
  '/cookies',
]);

function parseRouteFromWindow(): RouteState {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const projectDetailMatch = rawPath.match(/^\/(?:projects|store)\/(\d{6})$/);
  let pathname: RouteState['pathname'] = '/404';
  let projectCode: string | undefined;

  if (projectDetailMatch) {
    pathname = '/projects/:code';
    projectCode = projectDetailMatch[1];
  } else if (rawPath === '/store') {
    pathname = '/projects';
  } else if (KNOWN_ROUTES.has(rawPath as RouteState['pathname'])) {
    pathname = rawPath as RouteState['pathname'];
  }

  const params = new URLSearchParams(window.location.search);
  const rawMode = params.get('mode');
  const mode: RouteState['mode'] =
    rawMode === 'project' || rawMode === 'services' || rawMode === 'saved-search'
      ? rawMode
      : 'saved-search';

  return {
    pathname,
    rawPath,
    projectCode,
    query: params.get('q') ?? '',
    location: params.get('location') ?? '',
    scope: params.get('scope') ?? '',
    tab: params.get('tab') ?? '',
    mode,
    projectTitle: params.get('project') ?? '',
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseRouteFromWindow);
  const [storeSearchQuery, setStoreSearchQuery] = useState(() => parseRouteFromWindow().query);
  const [signInOpen, setSignInOpen] = useState(() => parseRouteFromWindow().pathname === '/signin');
  const [detailClosing, setDetailClosing] = useState(false);
  const [modalSourceRect, setModalSourceRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const detailScrollRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastSourceRectRef = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  const isStoreRoute = route.pathname === '/projects' || route.pathname === '/projects/:code';
  const isStoreDetailRoute = route.pathname === '/projects/:code' && Boolean(route.projectCode);
  const isLandingPage = route.pathname === '/' || route.pathname === '/signin';

  useBodyScrollLock(isStoreDetailRoute);

  // Capture exact clicked card thumbnail rect so ONLY the left preview stage enlarges from it
  useEffect(() => {
    const captureOrigin = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const cardEl =
        target?.closest('article') ??
        target?.closest('tr') ??
        target?.closest('button');
      const thumbEl = cardEl?.querySelector('img') ?? cardEl;
      const rect = thumbEl?.getBoundingClientRect();
      if (!rect || rect.width < 20 || rect.height < 20) return;
      lastSourceRectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    };
    window.addEventListener('pointerdown', captureOrigin, { passive: true });
    return () => window.removeEventListener('pointerdown', captureOrigin);
  }, []);

  useEffect(() => {
    const isLandingPage = route.pathname === '/' || route.pathname === '/signin';
    document.documentElement.classList.toggle('hide-page-scrollbar', !isLandingPage);
    return () => {
      document.documentElement.classList.remove('hide-page-scrollbar');
    };
  }, [route.pathname]);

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
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setDetailClosing(false);
      const nextRoute = parseRouteFromWindow();
      setRoute(nextRoute);
      setStoreSearchQuery(nextRoute.query);
      setSignInOpen(nextRoute.pathname === '/signin');
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setDetailClosing(false);

      if (href.startsWith('#')) {
        setSignInOpen(false);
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

      if (href === '/signin' || href.startsWith('/signin?')) {
        setSignInOpen(true);
        return;
      }

      const prevRoute = parseRouteFromWindow();
      const isOpeningDetail = href.startsWith('/store/') || href.startsWith('/projects/');
      if (prevRoute.pathname !== '/projects/:code' && isOpeningDetail) {
        setModalSourceRect(lastSourceRectRef.current);
      } else if (prevRoute.pathname === '/projects/:code' && isOpeningDetail) {
        setModalSourceRect(null);
      }
      setSignInOpen(false);
      window.history.pushState({}, '', appendLangParam(href));
      const nextRoute = parseRouteFromWindow();
      setRoute(nextRoute);
      setStoreSearchQuery(nextRoute.query);

      const isStoreTransition =
        (prevRoute.pathname === '/projects' && nextRoute.pathname === '/projects/:code') ||
        (prevRoute.pathname === '/projects/:code' && nextRoute.pathname === '/projects');

      if (nextRoute.pathname === '/projects/:code') {
        detailScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!isStoreTransition) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [appendLangParam]
  );

  const handleCloseStoreDetail = useCallback(() => {
    if (detailClosing) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      navigate('/store');
      return;
    }
    setDetailClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setDetailClosing(false);
      setModalSourceRect(null);
      navigate('/store');
    }, 215);
  }, [detailClosing, navigate]);

  useEffect(() => {
    if (!isStoreDetailRoute || signInOpen || detailClosing) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseStoreDetail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isStoreDetailRoute, signInOpen, detailClosing, handleCloseStoreDetail]);

  const handleSearchProjects = useCallback(
    (query: string, location: string) => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (location) params.set('location', location);
      const qs = params.toString();
      navigate(qs ? `/store?${qs}` : '/store');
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

  return (
    <ThemeProvider>
    <LanguageProvider>
    <BookmarksProvider>
      <RouteSeoManager pathname={route.pathname} projectCode={route.projectCode} />
      <ClickSpark
        sparkColor={['#0071B6', '#4BAEED', '#F4C430']}
        shape="line"
        sparkCount={8}
        sparkSize={12}
        sparkRadius={28}
        duration={460}
      >
        <div
          className={`min-h-screen bg-background text-foreground flex flex-col ${
            isStoreRoute ? 'lg:h-screen lg:overflow-hidden' : ''
          }`}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            Skip to main content
          </a>

          {/* Single Persistent StoreHeader on Store routes (transforms cleanly with "x" when modal is open) */}
          {isStoreRoute ? (
            <StoreHeader
              currentPath={route.rawPath}
              isDetailView={isStoreDetailRoute && !detailClosing}
              shortcutActive={true}
              searchValue={storeSearchQuery}
              onSearchChange={setStoreSearchQuery}
              onSearchSubmit={(val) => handleSearchProjects(val, route.location)}
              onNavigate={navigate}
              onCloseDetail={handleCloseStoreDetail}
            />
          ) : (
            <Navbar currentPath={route.rawPath} onNavigate={navigate} />
          )}

          <main
            id="main-content"
            tabIndex={-1}
            aria-hidden={isStoreDetailRoute || undefined}
            className={`focus:outline-none flex-1 ${
              isStoreRoute
                ? 'lg:min-h-0 lg:overflow-hidden'
                : isLandingPage
                  ? 'relative z-10 bg-background'
                  : ''
            }`}
          >
            {route.pathname === '/pricing' ? (
              <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                <PricingPage
                  onBrowseProjects={() => navigate('/projects')}
                  onStartSearch={() => navigate('/start?mode=saved-search')}
                  onSignIn={() => navigate('/signin')}
                  onBackHome={() => navigate('/')}
                />
              </Suspense>
            ) : isStoreRoute ? (
              <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                <ProjectSearchPage
                  query={storeSearchQuery}
                  location={route.location}
                  scope={route.scope}
                  tab={route.tab}
                  onQueryChange={setStoreSearchQuery}
                  onSearch={handleSearchProjects}
                  onBackHome={() => navigate('/')}
                  onRequestProject={(projectTitle, mode) =>
                    handleStartProject(mode ?? 'project', projectTitle)
                  }
                  onOpenProject={(code) => navigate(`/store/${code}`)}
                  onSaveSearch={() => navigate('/start?mode=saved-search')}
                  onViewPricing={() => navigate('/pricing')}
                  onSignIn={() => navigate('/signin')}
                />
              </Suspense>
            ) : route.pathname === '/start' ? (
              <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                <ProjectIntakePage
                  initialMode={route.mode}
                  selectedProjectTitle={route.projectTitle || undefined}
                  onBackHome={() => navigate('/')}
                  onBrowseProjects={() => navigate('/projects')}
                  onViewPricing={() => navigate('/pricing')}
                />
              </Suspense>
            ) : route.pathname === '/faq' ? (
              <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
                <FaqPage onBackHome={() => navigate('/')} />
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
                  onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                  onViewPricing={() => navigate('/pricing')}
                  onOpenProject={(code) => navigate(`/projects/${code}`)}
                  onBrowseProjects={() => navigate('/projects')}
                  onNavigate={navigate}
                />
                <DeliverablePreview
                  onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                  onViewPricing={() => navigate('/pricing')}
                  onOpenProject={(code) => navigate(`/projects/${code}`)}
                  onBrowseProjects={() => navigate('/projects')}
                />
                <ProcessAndFinishes
                  onBrowseProjects={() => navigate('/projects')}
                  onStartProject={(mode) => handleStartProject(mode ?? 'sourcing')}
                  onViewPricing={() => navigate('/pricing')}
                />
                <ServicesSection
                  onBrowseProjects={() => navigate('/projects')}
                  onBrowseScope={(scopeCode) => navigate(`/projects?scope=${scopeCode}`)}
                  onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                />
                <CoverageAndPartner onBrowseAllFaqs={() => navigate('/faq')} />
                <TestimonialsSection />
                <FinalCtaFooter
                  onBrowseProjects={() => navigate('/projects')}
                  onOpenFreeBid={() => navigate('/store/260000')}
                  onSaveSearch={() => navigate('/start?mode=saved-search')}
                  onViewPricing={() => navigate('/pricing')}
                />
                <LandingSectionRail />
                <ScrollToTopButton />
              </>
            )}
          </main>

          {isLandingPage && <SiteFooter onNavigate={navigate} revealBehind />}
          <CookieConsentBanner onNavigate={navigate} />

          {/* Card-Origin Enlarging Product Preview Modal (sits cleanly below the transformed StoreHeader) */}
          {isStoreDetailRoute && route.projectCode && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Project ${route.projectCode}`}
              className="fixed inset-x-0 top-14 bottom-0 z-[60] flex flex-col"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-ink/45 backdrop-blur-xs ${
                  detailClosing ? 'store-modal-backdrop-closing' : 'store-modal-backdrop'
                }`}
              />
              <div
                ref={detailScrollRef}
                className={`no-scrollbar relative z-10 flex-1 overflow-y-auto bg-background shadow-2xl ${
                  detailClosing ? 'store-modal-sheet-closing' : 'store-modal-sheet'
                }`}
              >
                <Suspense fallback={<div className="min-h-[85vh] bg-background" />}>
                  <ProjectDetailPage
                    code={route.projectCode}
                    sourceRect={modalSourceRect}
                    isClosing={detailClosing}
                    onBackToProjects={handleCloseStoreDetail}
                    onOpenProject={(nextCode) => navigate(`/store/${nextCode}`)}
                    onViewPricing={() => navigate('/pricing')}
                    onSignIn={() => navigate('/signin')}
                    onSaveSearch={() => navigate('/start?mode=saved-search')}
                  />
                </Suspense>
              </div>
            </div>
          )}

          <Suspense fallback={null}>
            <SignInModal
              open={signInOpen || route.pathname === '/signin'}
              onClose={() => {
                setSignInOpen(false);
                if (route.pathname === '/signin') navigate('/');
              }}
              onNavigate={navigate}
            />
          </Suspense>
        </div>
      </ClickSpark>
    </BookmarksProvider>
    </LanguageProvider>
    </ThemeProvider>
  );
}
