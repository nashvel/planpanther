import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import ClickSpark from './components/ClickSpark';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndFinishes } from './components/ProcessAndFinishes';
import { DeliverablePreview } from './components/DeliverablePreview';
import { CoverageAndPartner } from './components/CoverageAndPartner';
import { FinalCtaFooter, SiteFooter } from './components/FinalCtaFooter';
import { ScrollToTopButton } from './components/ScrollToTopButton';

const ProjectSearchPage = lazy(() =>
  import('./components/ProjectSearchPage').then((m) => ({ default: m.ProjectSearchPage }))
);
const ProjectIntakePage = lazy(() =>
  import('./components/ProjectIntakePage').then((m) => ({ default: m.ProjectIntakePage }))
);

function RouteDocumentTitle({ pathname }: { pathname: RouteState['pathname'] }) {
  const { lang } = useLanguage();
  useEffect(() => {
    const titles: Record<RouteState['pathname'], Record<'en' | 'es', string>> = {
      '/': {
        en: 'PlanPanther — Commercial Flooring Estimating & Division 09 Quantity Takeoffs',
        es: 'PlanPanther — Estimación de Pisos Comerciales y Cuantificaciones División 09',
      },
      '/projects': {
        en: 'Active Commercial Flooring Projects | PlanPanther',
        es: 'Proyectos Comerciales Activos de Pisos | PlanPanther',
      },
      '/start': {
        en: 'Start a Division 09 Project | PlanPanther',
        es: 'Iniciar un Proyecto División 09 | PlanPanther',
      },
    };
    document.title = titles[pathname][lang];
  }, [pathname, lang]);
  return null;
}

interface RouteState {
  pathname: '/' | '/projects' | '/start';
  query: string;
  location: string;
  mode: 'sourcing' | 'project';
  projectTitle: string;
}

function parseRouteFromWindow(): RouteState {
  const rawPath = window.location.pathname;
  const pathname: RouteState['pathname'] =
    rawPath === '/projects' || rawPath === '/start' ? rawPath : '/';
  const params = new URLSearchParams(window.location.search);
  const rawMode = params.get('mode');
  return {
    pathname,
    query: params.get('q') ?? '',
    location: params.get('location') ?? '',
    mode: rawMode === 'project' ? 'project' : 'sourcing',
    projectTitle: params.get('project') ?? '',
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseRouteFromWindow);

  useEffect(() => {
    const handlePopState = () => setRoute(parseRouteFromWindow());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((href: string) => {
    const currentLang = new URLSearchParams(window.location.search).get('lang');
    const withLang = (target: string) => {
      if (!currentLang) return target;
      const url = new URL(target, window.location.origin);
      if (!url.searchParams.has('lang')) {
        url.searchParams.set('lang', currentLang);
      }
      return `${url.pathname}${url.search}${url.hash}`;
    };

    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', withLang(`/${href}`));
        setRoute(parseRouteFromWindow());
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', withLang(href));
    setRoute(parseRouteFromWindow());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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

  return (
    <LanguageProvider>
      <RouteDocumentTitle pathname={route.pathname} />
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
            ) : (
              <>
                <Hero
                  onSearchProjects={handleSearchProjects}
                  onStartProject={(mode) => handleStartProject(mode ?? 'project')}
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
                <FinalCtaFooter
                  onBrowseProjects={() => navigate('/projects')}
                  onStartProject={(mode) => handleStartProject(mode ?? 'project')}
                />
                <ScrollToTopButton />
              </>
            )}
          </main>

          <SiteFooter onNavigate={navigate} />
        </div>
      </ClickSpark>
    </LanguageProvider>
  );
}
